import Link from 'next/link';
import { WORKFLOWS } from '@/lib/workflows';
import { Icon } from '@/components/ui';
import { PageHead } from '@/components/AppUI';
import { createClient } from '@/lib/supabase/server';
import { getEntitlement } from '@/lib/usage';

export const metadata = { title: 'Workflows' };
export default async function Workflows() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const ent = await getEntitlement(supabase, user!.id);
  const pro = ['pro', 'firm'].includes(ent.plan ?? '');
  return (
    <div className="fade-in"><PageHead title="Agentic workflows" sub="Answer a few focused questions and get a review-ready first draft, saved to your documents." />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {WORKFLOWS.map((w) => { const locked = w.minPlan === 'pro' && !pro; return (
          <Link key={w.id} href={locked ? '/app/billing' : `/app/workflows/${w.id}`} className="glass group flex flex-col rounded-[20px] p-6 transition hover:border-white/40">
            <div className="grid h-12 w-12 place-items-center rounded-full border border-white/25 bg-white/5"><Icon name={w.icon} /></div>
            <h2 className="mt-4 text-xl font-extrabold">{w.title}</h2><p className="mt-2 flex-1 text-white/70">{w.desc}</p>
            <span className="mt-5 text-sm font-bold">{locked ? '🔒 Requires Professional or Firm' : 'Start workflow →'}</span></Link>); })}
      </div></div>
  );
}
