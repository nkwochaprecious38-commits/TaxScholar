'use client';
import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Card } from './AppUI';

export default function SettingsForm({ email, name, firm }: { email: string; name: string; firm: string }) {
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null); const supabase = createClient();
  async function profile(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const f = new FormData(e.currentTarget); const { data: { user } } = await supabase.auth.getUser(); if (!user) return;
    const full_name = String(f.get('name')).trim(), firm_name = String(f.get('firm')).trim();
    const [a, b] = await Promise.all([supabase.from('ts_profiles').update({ full_name, firm_name }).eq('id', user.id), supabase.auth.updateUser({ data: { full_name, firm_name } })]);
    setMsg(a.error || b.error ? { ok: false, t: (a.error || b.error)!.message } : { ok: true, t: 'Profile saved.' });
  }
  async function password(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const form = e.currentTarget; const p = String(new FormData(form).get('password'));
    if (p.length < 8) return setMsg({ ok: false, t: 'Password must be at least 8 characters.' });
    const { error } = await supabase.auth.updateUser({ password: p }); if (!error) form.reset();
    setMsg(error ? { ok: false, t: error.message } : { ok: true, t: 'Password updated.' });
  }
  return (
    <div className="max-w-2xl space-y-6">
      {msg && <p role="status" className={`rounded-lg border px-4 py-3 text-sm ${msg.ok ? 'border-emerald-400/50 bg-emerald-500/15' : 'border-red-400/50 bg-red-500/15'}`}>{msg.t}</p>}
      <Card><h2 className="mb-4 text-xl font-extrabold">Profile</h2><form onSubmit={profile} className="space-y-4">
        <input className="input opacity-60" value={email} disabled aria-label="Email" /><input name="name" className="input" defaultValue={name} placeholder="Full name" maxLength={120} /><input name="firm" className="input" defaultValue={firm} placeholder="Firm name" maxLength={120} /><button className="btn btn-primary">Save profile</button></form></Card>
      <Card><h2 className="mb-4 text-xl font-extrabold">Change password</h2><form onSubmit={password} className="space-y-4"><input name="password" type="password" minLength={8} className="input" placeholder="New password (8+ characters)" autoComplete="new-password" /><button className="btn btn-primary">Update password</button></form></Card>
    </div>
  );
}
