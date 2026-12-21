import { createClient } from '@/lib/supabase/server';
import { getEntitlement } from '@/lib/usage';
import { PLANS, planById } from '@/lib/site';
import { Card, PageHead } from '@/components/AppUI';
import { Check } from '@/components/ui';

export const metadata = { title: 'Billing' };
export default async function Billing({ searchParams }: { searchParams: Promise<{ plan?: string; paid?: string }> }) {
  const sp = await searchParams;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const ent = await getEntitlement(supabase, user!.id);
  const { data: sub } = await supabase.from('ts_subscriptions').select('plan,status,current_period_end').eq('user_id', user!.id).maybeSingle();
  const withRef = (link: string) => { if (!link) return ''; const u = new URL(link); u.searchParams.set('client_reference_id', user!.id); if (user!.email) u.searchParams.set('prefilled_email', user!.email); return u.toString(); };
  return (
    <div className="fade-in"><PageHead title="Billing & plan" sub="Plans activate when Stripe confirms your payment. Card details are handled entirely by Stripe." />
      {sp.paid && !ent.plan && <div role="status" className="mb-6 rounded-xl border border-sky-400/50 bg-sky-500/15 p-4 text-sm">Thanks! We’re waiting for Stripe to confirm your payment. This usually takes a few seconds. Refresh this page shortly. Your plan unlocks only once the confirmation arrives.</div>}
      <Card className="mb-8"><div className="flex flex-wrap items-center justify-between gap-4"><div><p className="text-sm text-white/60">Current plan</p><p className="text-3xl font-extrabold">{planById(ent.plan)?.name ?? 'Free'}</p>
        {sub && <p className="mt-1 text-sm text-white/60">Status: {sub.status}{sub.current_period_end && ` · renews/ends ${new Date(sub.current_period_end).toLocaleDateString()}`}</p>}</div>
        <div className="text-right"><p className="text-sm text-white/60">{ent.period === 'month' ? 'Used this month' : 'Free questions used'}</p><p className="text-3xl font-extrabold">{ent.used} <span className="text-lg text-white/50">/ {ent.limit}</span></p></div></div></Card>
      <div className="grid gap-6 lg:grid-cols-3">
        {PLANS.map((p) => { const current = ent.plan === p.id; const href = withRef(p.link); return (
          <div key={p.id} className={`glass flex flex-col rounded-[20px] p-7 ${p.popular ? 'border-[#ff5b86]/60' : ''} ${sp.plan === p.id ? 'ring-2 ring-[#ff5b86]' : ''}`}>
            <h2 className="text-2xl font-extrabold">{p.name}</h2><p className="mt-3 text-4xl font-extrabold">${p.price}<span className="text-base font-bold text-white/70"> /month</span></p>
            <ul className="mt-5 flex-1 space-y-3 text-sm">{p.features.map((f) => <li key={f} className="flex gap-2"><Check />{f}</li>)}</ul>
            {current ? <span className="btn mt-6 border border-white/30 text-white/70">Current plan</span>
              : href ? <a href={href} className="btn btn-primary mt-6">{ent.plan ? 'Switch to this plan' : 'Subscribe'}</a>
              : <span className="btn mt-6 border border-white/30 text-sm text-white/60">Payment link not configured</span>}
          </div>); })}
      </div>
      <p className="mt-6 max-w-3xl text-sm text-white/55">Payments are processed by Stripe. After checkout, your plan is activated by Stripe’s signed confirmation, never by the redirect alone. To cancel or change your plan, use the link in your Stripe receipt email or contact us.</p>
    </div>
  );
}
