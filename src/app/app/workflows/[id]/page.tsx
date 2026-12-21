import { notFound } from 'next/navigation';
import { workflowById } from '@/lib/workflows';
import WorkflowForm from '@/components/WorkflowForm';
import { PageHead } from '@/components/AppUI';
import { createClient } from '@/lib/supabase/server';

export default async function Wf({ params }: { params: Promise<{ id: string }> }) {
  const wf = workflowById((await params).id);
  if (!wf) notFound();
  const supabase = await createClient();
  const { data: projects } = await supabase.from('ts_projects').select('id,name').order('created_at', { ascending: false });
  return <div className="fade-in"><PageHead title={wf.title} sub={wf.desc} /><WorkflowForm wf={{ id: wf.id, fields: wf.fields }} projects={projects ?? []} /></div>;
}
