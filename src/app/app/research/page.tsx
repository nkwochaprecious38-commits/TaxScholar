import { createClient } from '@/lib/supabase/server';
import ResearchChat from '@/components/ResearchChat';
import { PageHead } from '@/components/AppUI';

export const metadata = { title: 'Research' };

export default async function Research({ searchParams }: { searchParams: Promise<{ thread?: string }> }) {
  const { thread } = await searchParams;
  const supabase = await createClient();
  const [msgs, files, projects] = await Promise.all([
    thread ? supabase.from('ts_messages').select('id,role,content,sources').eq('thread_id', thread).order('created_at') : Promise.resolve({ data: [] }),
    supabase.from('ts_files').select('id,name,mime').order('created_at', { ascending: false }).limit(50),
    supabase.from('ts_projects').select('id,name').order('created_at', { ascending: false }),
  ]);
  const { data: threads } = await supabase.from('ts_threads').select('id,title').order('updated_at', { ascending: false }).limit(25);
  return (
    <div className="fade-in">
      <PageHead title="Tax research" sub="Ask in plain language. Answers cite live sources you can open and verify." />
      <ResearchChat key={thread ?? 'new'} threadId={thread} initial={(msgs.data ?? []) as never} files={files.data ?? []} projects={projects.data ?? []} threads={threads ?? []} />
    </div>
  );
}
