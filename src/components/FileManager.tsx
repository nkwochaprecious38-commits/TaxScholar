'use client';
import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Empty } from './AppUI';

type F = { id: string; name: string; path: string; size: number | null; mime: string | null; created_at: string; project_id: string | null };
const MAX = 10 * 1024 * 1024;
const ALLOWED = ['application/pdf', 'text/plain', 'text/markdown', 'text/csv', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'];

export default function FileManager({ userId, files, projects }: { userId: string; files: F[]; projects: { id: string; name: string }[] }) {
  const router = useRouter(); const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false); const [err, setErr] = useState(''); const [project, setProject] = useState('');
  const supabase = createClient();

  async function upload(list: FileList | null) {
    if (!list?.length) return; setErr(''); setBusy(true);
    for (const f of Array.from(list)) {
      const mime = f.type || (f.name.endsWith('.md') ? 'text/markdown' : '');
      if (f.size > MAX) { setErr(`“${f.name}” is larger than 10 MB.`); continue; }
      if (!ALLOWED.includes(mime)) { setErr(`“${f.name}” is not a supported type (PDF, TXT, MD, CSV, DOCX, XLSX).`); continue; }
      const path = `${userId}/${crypto.randomUUID()}-${f.name.replace(/[^\w.\-]+/g, '_')}`;
      const up = await supabase.storage.from('client-files').upload(path, f, { contentType: mime });
      if (up.error) { setErr(`Upload failed: ${up.error.message}`); continue; }
      const ins = await supabase.from('ts_files').insert({ user_id: userId, project_id: project || null, name: f.name, path, mime, size: f.size });
      if (ins.error) { await supabase.storage.from('client-files').remove([path]); setErr(`Could not record “${f.name}”: ${ins.error.message}`); }
    }
    setBusy(false); if (input.current) input.current.value = ''; router.refresh();
  }
  async function del(f: F) {
    if (!confirm(`Delete “${f.name}”?`)) return;
    await supabase.storage.from('client-files').remove([f.path]); await supabase.from('ts_files').delete().eq('id', f.id); router.refresh();
  }
  async function open(f: F) {
    const { data, error } = await supabase.storage.from('client-files').createSignedUrl(f.path, 60);
    if (error || !data) { setErr('Could not open the file.'); return; } window.open(data.signedUrl, '_blank', 'noopener');
  }
  return (
    <div className="space-y-6">
      <div className="glass flex flex-wrap items-center gap-4 rounded-[20px] p-6">
        {!!projects.length && <select value={project} onChange={(e) => setProject(e.target.value)} className="input !w-auto"><option value="">No project</option>{projects.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select>}
        <input ref={input} type="file" multiple hidden onChange={(e) => upload(e.target.files)} accept=".pdf,.txt,.md,.csv,.docx,.xlsx" />
        <button onClick={() => input.current?.click()} disabled={busy} className="btn btn-primary disabled:opacity-60">{busy ? 'Uploading…' : 'Upload files'}</button>
        <p className="text-sm text-white/55">PDF, TXT, MD, CSV, DOCX, XLSX · up to 10 MB each. Only PDF/TXT/MD/CSV can be read by AI research.</p>
      </div>
      {err && <p role="alert" className="rounded-lg border border-red-400/50 bg-red-500/15 px-4 py-3 text-sm">{err}</p>}
      {files.length ? <div className="glass divide-y divide-white/10 rounded-[20px]">{files.map((f) => (
        <div key={f.id} className="flex flex-wrap items-center justify-between gap-3 px-6 py-4"><div className="min-w-0"><p className="truncate font-bold">{f.name}</p><p className="text-sm text-white/50">{((f.size ?? 0) / 1024).toFixed(0)} KB · {new Date(f.created_at).toLocaleDateString()}{f.project_id && ` · ${projects.find((p) => p.id === f.project_id)?.name ?? ''}`}</p></div>
          <div className="flex gap-2"><button onClick={() => open(f)} className="btn btn-outline !py-1.5">Open</button><button onClick={() => del(f)} className="btn btn-outline !border-red-400/60 !py-1.5 text-red-200">Delete</button></div></div>))}</div>
        : <Empty>No files yet. Upload a client document to get started.</Empty>}
    </div>
  );
}
