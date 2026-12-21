import type { SupabaseClient } from '@supabase/supabase-js';
import { FREE_QUERIES, planById } from './site';

export type Entitlement = { plan: string | null; active: boolean; limit: number; used: number; remaining: number; period: 'month' | 'lifetime'; tablesReady: boolean };

/** Reads the user's plan and usage. Never trusts the client. */
export async function getEntitlement(supabase: SupabaseClient, userId: string): Promise<Entitlement> {
  const sub = await supabase.from('ts_subscriptions').select('plan,status,current_period_end').eq('user_id', userId).maybeSingle();
  const tablesReady = !(sub.error && /relation|does not exist|schema cache/i.test(sub.error.message));
  const notExpired = !sub.data?.current_period_end || new Date(sub.data.current_period_end).getTime() > Date.now() - 3 * 864e5; // 3-day grace for renewal webhooks
  const active = !!sub.data && ['active', 'trialing'].includes(sub.data.status) && notExpired;
  const plan = active ? planById(sub.data!.plan) : undefined;
  const period: 'month' | 'lifetime' = plan ? 'month' : 'lifetime';
  let q = supabase.from('ts_usage_events').select('id', { count: 'exact', head: true }).eq('user_id', userId);
  if (period === 'month') { const d = new Date(); q = q.gte('created_at', new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1)).toISOString()); }
  const { count } = await q;
  const limit = plan ? plan.queries : FREE_QUERIES;
  const used = count ?? 0;
  return { plan: plan?.id ?? null, active, limit, used, remaining: Math.max(0, limit - used), period, tablesReady };
}
