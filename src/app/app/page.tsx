import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { getEntitlement } from '@/lib/usage';
import { planById } from '@/lib/site';
import { Card, Empty, PageHead } from '@/components/AppUI';

export default async function Dashboard() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const ent = await getEntitlement(supabase, user!.id);
  const [threads, docs, files] = await Promise.all([
    supabase.from('ts_threads').select('id,title,focus,updated_at').order('updated_at', { ascending: false }).limit(5),
    supabase.from('ts_documents').select('id,title,kind,created_at').order('created_at', { ascending: false }).limit(5),
    supabase.from('ts_files').select('id', { count: 'exact', head: true }),
  ]);
  const first = ((user!.user_metadata?.full_name as string) || '').split(' ')[0];
  const fmt = (d: string) => new Date(d).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  return (
    <div className="fade-in">
      <PageHead title={`Welcome${first ? `, ${first}` : ''}`} sub="Ask a question, run a workflow, or pick up where you left off." action={<Link href="/app/research" className="btn btn-primary">New research</Link>} />
      <div className="grid gap-5 md:grid-cols-3">
        <Card><p className="text-sm text-white/60">Plan</p><p className="mt-1 text-3xl font-extrabold">{planById(ent.plan)?.name ?? 'Free'}</p>
          {!ent.plan && <Link href="/app/billing" className="mt-3 inline-block text-sm font-bold underline">Choose a plan</Link>}</Card>
        <Card><p className="text-sm text-white/60">{ent.period === 'month' ? 'Questions left this month' : 'Free questions left'}</p><p className="mt-1 text-3xl font-extrabold">{ent.remaining}<span className="text-lg text-white/50"> / {ent.limit}</span></p></Card>
        <Card><p className="text-sm text-white/60">Files in library</p><p className="mt-1 text-3xl font-extrabold">{files.count ?? 0}</p></Card>
      </div>
      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <Card><div className="mb-4 flex items-center justify-between"><h2 className="text-xl font-extrabold">Recent research</h2><Link href="/app/research" className="text-sm font-bold underline">Open</Link></div>
          {threads.data?.length ? <ul className="divide-y divide-white/10">{threads.data.map((t) => <li key={t.id}><Link href={`/app/research?thread=${t.id}`} className="flex justify-between gap-4 py-3 hover:text-[#ff7aa0]"><span className="truncate font-semibold">{t.title}</span><span className="shrink-0 text-sm text-white/50">{fmt(t.updated_at)}</span></Link></li>)}</ul> : <Empty>No research yet. Ask your first question.</Empty>}</Card>
        <Card><div className="mb-4 flex items-center justify-between"><h2 className="text-xl font-extrabold">Recent documents</h2><Link href="/app/workflows" className="text-sm font-bold underline">Workflows</Link></div>
          {docs.data?.length ? <ul className="divide-y divide-white/10">{docs.data.map((t) => <li key={t.id}><Link href={`/app/documents/${t.id}`} className="flex justify-between gap-4 py-3 hover:text-[#ff7aa0]"><span className="truncate font-semibold">{t.title}</span><span className="shrink-0 text-sm text-white/50">{fmt(t.created_at)}</span></Link></li>)}</ul> : <Empty>No documents yet. Run a workflow to create one.</Empty>}</Card>
      </div>
    </div>
  );
}
