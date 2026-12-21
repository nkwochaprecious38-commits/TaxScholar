import { createClient } from '@/lib/supabase/server';
import FileManager from '@/components/FileManager';
import { PageHead } from '@/components/AppUI';

export const metadata = { title: 'Files' };
export default async function Files() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const [{ data: files }, { data: projects }] = await Promise.all([
    supabase.from('ts_files').select('id,name,path,size,mime,created_at,project_id').order('created_at', { ascending: false }),
    supabase.from('ts_projects').select('id,name'),
  ]);
  return <div className="fade-in"><PageHead title="Files" sub="Private client files, stored in your own protected folder. Attach them to research questions." /><FileManager userId={user!.id} files={files ?? []} projects={projects ?? []} /></div>;
}
