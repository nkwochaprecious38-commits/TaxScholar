import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { createAdminClient } from '@/lib/supabase/admin';
import { PLANS } from '@/lib/site';

export const runtime = 'nodejs';

/**
 * Plans are activated ONLY here, after Stripe's signature is verified.
 * Payment links must carry client_reference_id=<supabase user id> (the billing page adds it).
 */
export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const key = process.env.STRIPE_SECRET_KEY;
  if (!secret || !key) return NextResponse.json({ error: 'Stripe verification is not configured.' }, { status: 503 });
  const stripe = new Stripe(key);
  const sig = req.headers.get('stripe-signature');
  if (!sig) return NextResponse.json({ error: 'Missing signature' }, { status: 400 });
  let event: Stripe.Event;
  try { event = stripe.webhooks.constructEvent(await req.text(), sig, secret); }
  catch { return NextResponse.json({ error: 'Invalid signature' }, { status: 400 }); }

  const admin = createAdminClient();
  if (event.type === 'checkout.session.completed') {
    const s = event.data.object as Stripe.Checkout.Session;
    if (s.payment_status !== 'paid' && s.payment_status !== 'no_payment_required') return NextResponse.json({ received: true });
    const userId = s.client_reference_id;
    const plan = PLANS.find((p) => p.amountCents === s.amount_total);
    if (!userId || !plan) return NextResponse.json({ received: true, ignored: 'no matching user or plan' });
    let periodEnd = new Date(Date.now() + 31 * 864e5);
    if (s.mode === 'subscription' && typeof s.subscription === 'string') {
      try { const sub = await stripe.subscriptions.retrieve(s.subscription); const cpe = (sub as unknown as { current_period_end?: number }).current_period_end ?? sub.items.data[0]?.current_period_end; if (cpe) periodEnd = new Date(cpe * 1000); } catch { /* fall back to +31d */ }
    }
    await admin.from('ts_subscriptions').upsert({ user_id: userId, plan: plan.id, status: 'active', stripe_customer_id: typeof s.customer === 'string' ? s.customer : null, stripe_session_id: s.id, amount_cents: s.amount_total, current_period_end: periodEnd.toISOString(), updated_at: new Date().toISOString() });
  } else if (event.type === 'customer.subscription.deleted') {
    const sub = event.data.object as Stripe.Subscription;
    await admin.from('ts_subscriptions').update({ status: 'canceled', updated_at: new Date().toISOString() }).eq('stripe_customer_id', String(sub.customer));
  } else if (event.type === 'invoice.paid') {
    const inv = event.data.object as Stripe.Invoice;
    const end = inv.lines?.data?.[0]?.period?.end;
    if (inv.customer && end) await admin.from('ts_subscriptions').update({ status: 'active', current_period_end: new Date(end * 1000).toISOString(), updated_at: new Date().toISOString() }).eq('stripe_customer_id', String(inv.customer));
  }
  return NextResponse.json({ received: true });
}
