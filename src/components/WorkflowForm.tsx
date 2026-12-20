'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Field } from '@/lib/workflows';

export default function WorkflowForm({ wf, projects }: { wf: { id: string; fields: Field[] }; projects: { id: string; name: string }[] }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false); const [err, setErr] = useState('');
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setErr(''); setBusy(true);
    const f = new FormData(e.currentTarget); const inputs: Record<string, string> = {};
    wf.fields.forEach((x) => { inputs[x.name] = String(f.get(x.name) ?? ''); });
    try {
      const r = await fetch('/api/workflows', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ workflow: wf.id, inputs, projectId: String(f.get('projectId') || '') || null }) });
      const j = await r.json(); if (!r.ok) throw new Error(j.error || 'Request failed.');
      router.push(`/app/documents/${j.id}`);
    } catch (x) { setErr((x as Error).message); setBusy(false); }
  }
  return (
    <form onSubmit={submit} className="glass max-w-3xl space-y-5 rounded-[20px] p-6 sm:p-8">
      {wf.fields.map((f) => (
        <label key={f.name} className="block text-sm font-bold">{f.label}{f.required && <span className="text-[#ff5b86]"> *</span>}
          {f.type === 'textarea' ? <textarea name={f.name} required={f.required} className="input mt-2 min-h-[120px] font-normal" placeholder={f.placeholder} maxLength={8000} />
            : f.type === 'select' ? <select name={f.name} required={f.required} className="input mt-2 font-normal">{f.options!.map((o) => <option key={o}>{o}</option>)}</select>
            : <input name={f.name} required={f.required} className="input mt-2 font-normal" placeholder={f.placeholder} maxLength={300} />}</label>))}
      {!!projects.length && <label className="block text-sm font-bold">Project (optional)<select name="projectId" className="input mt-2 font-normal"><option value="">No project</option>{projects.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></label>}
      {err && <p role="alert" className="rounded-lg border border-red-400/50 bg-red-500/15 px-4 py-3 text-sm">{err} {/plan|limit|allowance/i.test(err) && <Link href="/app/billing" className="font-bold underline">View plans</Link>}</p>}
      <button disabled={busy} className="btn btn-primary disabled:opacity-60">{busy ? 'Drafting… up to a minute' : 'Generate draft'}</button>
    </form>
  );
}
