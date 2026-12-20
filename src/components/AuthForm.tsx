'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

type Mode = 'login' | 'signup' | 'forgot' | 'reset';

export default function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const sp = useSearchParams();
  const next = sp.get('next') && sp.get('next')!.startsWith('/') ? sp.get('next')! : '/app';
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [info, setInfo] = useState('');

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErr(''); setInfo(''); setBusy(true);
    const f = new FormData(e.currentTarget);
    const email = String(f.get('email') || '').trim();
    const password = String(f.get('password') || '');
    const supabase = createClient();
    const origin = window.location.origin;
    try {
      if (mode === 'login') {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.replace(next); router.refresh();
      } else if (mode === 'signup') {
        if (password.length < 8) throw new Error('Password must be at least 8 characters.');
        const { data, error } = await supabase.auth.signUp({
          email, password,
          options: { data: { full_name: String(f.get('name') || ''), firm_name: String(f.get('firm') || '') }, emailRedirectTo: `${origin}/auth/callback?next=/app` },
        });
        if (error) throw error;
        if (data.session) { router.replace(sp.get('plan') ? '/app/billing' : '/app'); router.refresh(); }
        else setInfo('Check your email to confirm your address, then sign in.');
      } else if (mode === 'forgot') {
        const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${origin}/auth/callback?next=/reset-password` });
        if (error) throw error;
        setInfo('If an account exists for that email, a reset link is on its way.');
      } else {
        if (password.length < 8) throw new Error('Password must be at least 8 characters.');
        const { error } = await supabase.auth.updateUser({ password });
        if (error) throw error;
        setInfo('Password updated. Redirecting…');
        setTimeout(() => { router.replace('/app'); router.refresh(); }, 900);
      }
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Something went wrong. Please try again.');
    } finally { setBusy(false); }
  }

  const titles: Record<Mode, [string, string, string]> = {
    login: ['Sign in', 'Welcome back to TaxScholar.', 'Sign in'],
    signup: ['Get started', 'Create your TaxScholar account.', 'Create account'],
    forgot: ['Reset your password', 'We’ll email you a secure reset link.', 'Send reset link'],
    reset: ['Choose a new password', 'Use at least 8 characters.', 'Update password'],
  };
  const [h, s, cta] = titles[mode];
  return (
    <form onSubmit={submit} className="space-y-4" noValidate={false}>
      <h1 className="text-3xl font-extrabold">{h}</h1><p className="text-white/70">{s}</p>
      {mode === 'signup' && (<>
        <input name="name" className="input" placeholder="Full name" autoComplete="name" required />
        <input name="firm" className="input" placeholder="Firm name (optional)" autoComplete="organization" /></>)}
      {mode !== 'reset' && <input name="email" type="email" className="input" placeholder="Work email" autoComplete="email" required />}
      {mode !== 'forgot' && <input name="password" type="password" className="input" placeholder={mode === 'reset' ? 'New password' : 'Password'} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} minLength={mode === 'login' ? undefined : 8} required />}
      {err && <p role="alert" className="rounded-lg border border-red-400/50 bg-red-500/15 px-4 py-3 text-sm text-red-100">{err}</p>}
      {info && <p role="status" className="rounded-lg border border-emerald-400/50 bg-emerald-500/15 px-4 py-3 text-sm text-emerald-100">{info}</p>}
      <button disabled={busy} className="btn btn-primary w-full disabled:opacity-60">{busy ? 'Please wait…' : cta}</button>
      <div className="space-y-2 pt-2 text-center text-sm text-white/70">
        {mode === 'login' && (<><p><Link className="underline" href="/forgot-password">Forgot your password?</Link></p><p>New here? <Link className="font-bold text-white underline" href="/signup">Get started</Link></p></>)}
        {mode === 'signup' && <p>Already have an account? <Link className="font-bold text-white underline" href="/login">Sign in</Link></p>}
        {mode === 'forgot' && <p><Link className="underline" href="/login">Back to sign in</Link></p>}
      </div>
    </form>
  );
}
