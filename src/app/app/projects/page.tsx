import { createClient } from '@/lib/supabase/server';
import ProjectManager from '@/components/ProjectManager';
import { PageHead } from '@/components/AppUI';

export const metadata = { title: 'Projects' };
export default async function Projects() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const [{ data: projects }, threads, docs, files] = await Promise.all([
    supabase.from('ts_projects').select('id,name,client_name,created_at').order('created_at', { ascending: false }),
    supabase.from('ts_threads').select('project_id'), supabase.from('ts_documents').select('project_id'), supabase.from('ts_files').select('project_id'),
  ]);
  const count = (rows: { project_id: string | null }[] | null, id: string) => (rows ?? []).filter((r) => r.project_id === id).length;
  return <div className="fade-in"><PageHead title="Projects" sub="Group research, files and documents by client matter." />
    <ProjectManager userId={user!.id} projects={(projects ?? []).map((p) => ({ ...p, threads: count(threads.data, p.id), docs: count(docs.data, p.id), files: count(files.data, p.id) }))} /></div>;
}
