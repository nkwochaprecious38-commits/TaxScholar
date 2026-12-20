'use client';
import Link from 'next/link';
import { useRef, useState, useEffect } from 'react';
import Markdown from './Markdown';
import { exportDoc } from '@/lib/export';

type Src = { title: string; url: string };
type Msg = { id?: string; role: 'user' | 'assistant'; content: string; sources?: Src[] };

export default function ResearchChat({ threadId, initial, files, projects, threads }: { threadId?: string; initial: Msg[]; files: { id: string; name: string; mime: string | null }[]; projects: { id: string; name: string }[]; threads: { id: string; title: string }[] }) {
  const [msgs, setMsgs] = useState<Msg[]>(initial);
  const [tid, setTid] = useState(threadId);
  const [q, setQ] = useState('');
  const [focus, setFocus] = useState('federal');
  const [fileIds, setFileIds] = useState<string[]>([]);
  const [projectId, setProjectId] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const endRef = useRef<HTMLDivElement>(null);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs, busy]);

  async function send(text?: string) {
    const question = (text ?? q).trim();
    if (!question || busy) return;
    setErr(''); setBusy(true); setMsgs((m) => [...m, { role: 'user', content: question }]); setQ('');
    try {
      const r = await fetch('/api/research', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ question, threadId: tid, focus, fileIds, projectId: projectId || null }) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || 'Request failed.');
      setTid(j.threadId); setMsgs((m) => [...m, { role: 'assistant', content: j.answer, sources: j.sources }]);
      if (!tid) window.history.replaceState(null, '', `/app/research?thread=${j.threadId}`);
    } catch (e) { setErr((e as Error).message); setMsgs((m) => m.slice(0, -1)); setQ(question); }
    finally { setBusy(false); }
  }
  const last = [...msgs].reverse().find((m) => m.role === 'assistant');
  const followUps = ['What are the biggest risks to this position?', 'Find additional authority supporting the other side.', 'Draft a short client-ready summary.'];
  const pdfFiles = files.filter((f) => ['application/pdf', 'text/plain', 'text/markdown', 'text/csv'].includes(f.mime ?? ''));

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_280px]">
      <div className="min-w-0">
        <div className="glass min-h-[420px] space-y-6 rounded-[20px] p-4 sm:p-6">
          {msgs.length === 0 && <div className="py-16 text-center text-white/60"><p className="text-xl font-bold text-white">What are you working on?</p><p className="mx-auto mt-2 max-w-md">Include the entity type, jurisdiction, tax year and the facts that could change the answer.</p></div>}
          {msgs.map((m, i) => m.role === 'user'
            ? <div key={i} className="ml-auto max-w-[90%] rounded-2xl bg-white/12 px-5 py-3 sm:max-w-[80%]">{m.content}</div>
            : <div key={i} className="rounded-2xl border border-white/10 bg-black/25 p-5 sm:p-6">
                <Markdown text={m.content} />
                {!!m.sources?.length && <div className="mt-5 border-t border-white/15 pt-4"><p className="mb-2 text-sm font-extrabold">Sources consulted</p><ol className="list-decimal space-y-1 pl-5 text-sm">{m.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="text-[#7FC3FE] underline break-all">{s.title}</a></li>)}</ol></div>}
                <div className="no-print mt-5 flex flex-wrap gap-2 text-sm">
                  <button className="btn btn-outline !py-1.5" onClick={() => navigator.clipboard.writeText(m.content)}>Copy</button>
                  <button className="btn btn-outline !py-1.5" onClick={() => exportDoc('taxscholar-answer', m.content, 'doc')}>Word</button>
                  <button className="btn btn-outline !py-1.5" onClick={() => exportDoc('taxscholar-answer', m.content, 'md')}>Markdown</button>
                  <button className="btn btn-outline !py-1.5" onClick={() => window.print()}>Print / PDF</button>
                </div></div>)}
          {busy && <div className="flex items-center gap-3 text-white/70" role="status"><span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />Researching and checking sources… this can take up to a minute.</div>}
          <div ref={endRef} />
        </div>
        {last && !busy && <div className="mt-3 flex flex-wrap gap-2">{followUps.map((f) => <button key={f} onClick={() => send(f)} className="rounded-full border border-white/25 px-4 py-1.5 text-sm hover:bg-white/10">{f}</button>)}</div>}
        {err && <p role="alert" className="mt-4 rounded-lg border border-red-400/50 bg-red-500/15 px-4 py-3 text-sm">{err} {/limit|plan/i.test(err) && <Link href="/app/billing" className="font-bold underline">View plans</Link>}</p>}
        <form onSubmit={(e) => { e.preventDefault(); send(); }} className="no-print glass mt-4 rounded-[20px] p-3">
          <textarea value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) send(); }} placeholder="Ask a tax question…  (Ctrl/⌘ + Enter to send)" className="input min-h-[100px] !border-0 !bg-transparent" maxLength={8000} />
          <div className="flex flex-wrap items-center justify-between gap-3 px-1 pt-2">
            <div className="flex flex-wrap gap-2">
              <select value={focus} onChange={(e) => setFocus(e.target.value)} className="input !w-auto !py-2 text-sm" aria-label="Jurisdiction focus"><option value="federal">Federal</option><option value="state">State / local</option><option value="international">International</option></select>
              {!tid && <select value={projectId} onChange={(e) => setProjectId(e.target.value)} className="input !w-auto !py-2 text-sm" aria-label="Project"><option value="">No project</option>{projects.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select>}
            </div>
            <button disabled={busy || !q.trim()} className="btn btn-primary !py-2.5 disabled:opacity-50">{busy ? 'Working…' : 'Ask'}</button>
          </div>
        </form>
      </div>
      <aside className="no-print space-y-5">
        <div className="glass rounded-[20px] p-5"><h3 className="mb-3 font-extrabold">Attach client files</h3>
          {pdfFiles.length ? <ul className="max-h-48 space-y-2 overflow-y-auto text-sm">{pdfFiles.map((f) => <li key={f.id}><label className="flex cursor-pointer items-start gap-2"><input type="checkbox" className="mt-1" checked={fileIds.includes(f.id)} onChange={(e) => setFileIds((a) => e.target.checked ? [...a, f.id].slice(-3) : a.filter((x) => x !== f.id))} /><span className="break-all">{f.name}</span></label></li>)}</ul>
            : <p className="text-sm text-white/60">No files yet. <Link href="/app/files" className="underline">Upload PDFs or text files</Link>.</p>}
          <p className="mt-3 text-xs text-white/45">Up to 3 files per question (PDF, TXT, MD, CSV).</p></div>
        <div className="glass rounded-[20px] p-5"><div className="mb-3 flex items-center justify-between"><h3 className="font-extrabold">History</h3><Link href="/app/research" className="text-sm underline">New</Link></div>
          {threads.length ? <ul className="space-y-2 text-sm">{threads.map((t) => <li key={t.id}><Link href={`/app/research?thread=${t.id}`} className={`line-clamp-2 hover:text-[#ff7aa0] ${t.id === tid ? 'font-bold' : 'text-white/75'}`}>{t.title}</Link></li>)}</ul> : <p className="text-sm text-white/60">Your research threads will appear here.</p>}</div>
      </aside>
    </div>
  );
}
