import { notFound } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import DocActions from '@/components/DocActions';
import Markdown from '@/components/Markdown';

export default async function Doc({ params }: { params: Promise<{ id: string }> }) {
  const id = (await params).id;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const supabase = await createClient();
  const { data } = await supabase.from('ts_documents').select('id,title,content,created_at').eq('id', id).maybeSingle();
  if (!data) notFound();
  return (
    <div className="fade-in"><Link href="/app/documents" className="no-print text-sm text-white/60 hover:text-white">← All documents</Link>
      <div className="no-print mb-6 mt-3 flex flex-wrap items-center justify-between gap-4"><h1 className="h-display text-2xl md:text-3xl">{data.title}</h1><DocActions id={data.id} title={data.title} content={data.content} /></div>
      <article className="glass max-w-4xl rounded-[20px] p-6 sm:p-10"><Markdown text={data.content} />
        <p className="mt-10 border-t border-white/15 pt-4 text-xs text-white/50">AI-generated draft for professional review. Verify all authority before use.</p></article></div>
  );
}
