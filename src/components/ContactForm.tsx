'use client';
import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';

export default function ContactForm() {
  const [state, setState] = useState<'idle' | 'busy' | 'done'>('idle');
  const [err, setErr] = useState('');
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setErr(''); setState('busy');
    const form = e.currentTarget;
    const f = new FormData(form);
    const { error } = await createClient().from('ts_contact_messages').insert({
      name: String(f.get('name')).trim(), email: String(f.get('email')).trim(), topic: String(f.get('topic')), message: String(f.get('message')).trim(),
    });
    if (error) { setErr('We could not send your message. Please try again shortly.'); setState('idle'); return; }
    form.reset(); setState('done');
  }
  if (state === 'done') return <div role="status" className="py-10 text-center"><h2 className="text-2xl font-extrabold">Thank you!</h2><p className="mt-3 text-white/75">Your message has been received. We’ll be in touch soon.</p></div>;
  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2"><input name="name" className="input" placeholder="Full name" required maxLength={120} /><input name="email" type="email" className="input" placeholder="Work email" required maxLength={200} /></div>
      <select name="topic" className="input" defaultValue="General">{['General', 'Plans and pricing', 'Support', 'Security', 'Partnerships', 'Academic access', 'Careers'].map((t) => <option key={t}>{t}</option>)}</select>
      <textarea name="message" className="input min-h-[160px]" placeholder="How can we help?" required maxLength={4000} />
      {err && <p role="alert" className="rounded-lg border border-red-400/50 bg-red-500/15 px-4 py-3 text-sm">{err}</p>}
      <button disabled={state === 'busy'} className="btn btn-primary w-full disabled:opacity-60">{state === 'busy' ? 'Sending…' : 'Send message'}</button>
    </form>
  );
}
