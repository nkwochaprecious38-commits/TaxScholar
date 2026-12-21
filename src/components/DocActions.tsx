'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { exportDoc } from '@/lib/export';
import { createClient } from '@/lib/supabase/client';

export default function DocActions({ id, title, content }: { id: string; title: string; content: string }) {
  const router = useRouter(); const [copied, setCopied] = useState(false);
  async function del() {
    if (!confirm('Delete this document permanently?')) return;
    await createClient().from('ts_documents').delete().eq('id', id); router.push('/app/documents'); router.refresh();
  }
  return (
    <div className="flex flex-wrap gap-2 text-sm">
      <button className="btn btn-outline" onClick={async () => { await navigator.clipboard.writeText(content); setCopied(true); setTimeout(() => setCopied(false), 1500); }}>{copied ? 'Copied' : 'Copy'}</button>
      <button className="btn btn-outline" onClick={() => exportDoc(title, content, 'doc')}>Word</button>
      <button className="btn btn-outline" onClick={() => exportDoc(title, content, 'md')}>Markdown</button>
      <button className="btn btn-outline" onClick={() => window.print()}>Print / PDF</button>
      <button className="btn btn-outline !border-red-400/60 text-red-200" onClick={del}>Delete</button>
    </div>
  );
}
