import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import AppSidebar from '@/components/AppSidebar';
import { getEntitlement } from '@/lib/usage';
import { planById } from '@/lib/site';

export const metadata = { title: { default: 'Workspace', template: '%s | TaxScholar' }, robots: { index: false } };
export const dynamic = 'force-dynamic';

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');
  const ent = await getEntitlement(supabase, user.id);
  const name = (user.user_metadata?.full_name as string) || user.email || 'Account';
  return (
    <div className="relative min-h-screen lg:flex">
      <div className="glow-wash opacity-70" />
      <AppSidebar name={name} email={user.email ?? ''} plan={planById(ent.plan)?.name ?? 'Free'} used={ent.used} limit={ent.limit} period={ent.period} />
      <main className="relative z-10 min-w-0 flex-1 px-5 py-8 lg:px-10 lg:py-10">
        {!ent.tablesReady && <div role="alert" className="mb-6 rounded-xl border border-amber-400/50 bg-amber-500/15 p-4 text-sm">Database setup required: run <code>supabase/schema.sql</code> in your Supabase SQL editor to enable research history, files and billing.</div>}
        {children}
      </main>
    </div>
  );
}
