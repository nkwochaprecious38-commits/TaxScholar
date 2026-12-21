import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { Empty, PageHead } from '@/components/AppUI';

export const metadata = { title: 'Documents' };
export default async function Documents() {
  const supabase = await createClient();
  const { data } = await supabase.from('ts_documents').select('id,title,kind,created_at').order('created_at', { ascending: false });
  return (
    <div className="fade-in"><PageHead title="Documents" sub="Every deliverable you have generated." action={<Link href="/app/workflows" className="btn btn-primary">New workflow</Link>} />
      {data?.length ? <div className="glass divide-y divide-white/10 rounded-[20px]">{data.map((d) => <Link key={d.id} href={`/app/documents/${d.id}`} className="flex flex-wrap items-center justify-between gap-2 px-6 py-4 hover:bg-white/5"><span className="font-bold">{d.title}</span><span className="text-sm text-white/55">{d.kind.replace('-', ' ')} · {new Date(d.created_at).toLocaleDateString()}</span></Link>)}</div> : <Empty>No documents yet. <Link href="/app/workflows" className="underline">Run a workflow</Link> to create one.</Empty>}</div>
  );
}
