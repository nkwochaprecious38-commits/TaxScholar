'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Card, Empty } from './AppUI';

type P = { id: string; name: string; client_name: string | null; threads: number; docs: number; files: number };
export default function ProjectManager({ userId, projects }: { userId: string; projects: P[] }) {
  const router = useRouter(); const [err, setErr] = useState(''); const supabase = createClient();
  async function add(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setErr(''); const form = e.currentTarget; const f = new FormData(form);
    const { error } = await supabase.from('ts_projects').insert({ user_id: userId, name: String(f.get('name')).trim(), client_name: String(f.get('client') || '').trim() || null });
    if (error) return setErr(error.message); form.reset(); router.refresh();
  }
  async function del(p: P) { if (!confirm(`Delete project “${p.name}”? Its files and documents are kept.`)) return; await supabase.from('ts_projects').delete().eq('id', p.id); router.refresh(); }
  return (
    <div className="space-y-6">
      <form onSubmit={add} className="glass flex flex-wrap gap-3 rounded-[20px] p-5"><input name="name" required maxLength={120} className="input !w-auto flex-1" placeholder="Project name" /><input name="client" maxLength={120} className="input !w-auto flex-1" placeholder="Client (optional)" /><button className="btn btn-primary">Add project</button></form>
      {err && <p role="alert" className="rounded-lg border border-red-400/50 bg-red-500/15 px-4 py-3 text-sm">{err}</p>}
      {projects.length ? <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{projects.map((p) => <Card key={p.id}><h3 className="text-xl font-extrabold">{p.name}</h3><p className="text-sm text-white/55">{p.client_name || 'No client set'}</p>
        <p className="mt-4 text-sm text-white/75">{p.threads} research · {p.docs} documents · {p.files} files</p><button onClick={() => del(p)} className="mt-4 text-sm text-red-300 underline">Delete</button></Card>)}</div> : <Empty>No projects yet. Create one above.</Empty>}
    </div>
  );
}
