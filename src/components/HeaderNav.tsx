'use client';
import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Logo from './Logo';
import { NAV_PRODUCT, NAV_FIRMS, NAV_USECASES, NAV_COMPARE } from '@/lib/site';

const Chevron = () => (
  <svg width="10" height="10" viewBox="0 0 10 10" className="ml-1.5 opacity-70"><path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
);

function Dropdown({ label, children, wide }: { label: string; children: React.ReactNode; wide?: boolean }) {
  return (
    <div className="group relative">
      <button className="flex items-center px-4 py-6 text-[15px] font-semibold text-white/95 hover:text-white">{label}<Chevron /></button>
      <div className={`invisible absolute left-0 top-full z-50 translate-y-1 opacity-0 transition-all duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 ${wide ? 'w-[680px]' : 'w-[420px]'}`}>
        <div className="rounded-2xl border border-white/15 bg-[#161216]/95 p-6 shadow-2xl backdrop-blur-xl">{children}</div>
      </div>
    </div>
  );
}

export default function HeaderNav({ signedIn }: { signedIn: boolean }) {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const close = () => setOpen(false);
  const L = ({ href, children, cls = '' }: { href: string; children: React.ReactNode; cls?: string }) => (
    <Link href={href} onClick={close} className={cls}>{children}</Link>
  );

  return (
    <>
      <div className="relative z-50 bg-gradient-to-r from-[#7a0a2a] via-[#b50b39] to-[#7a0a2a] px-4 py-2 text-center text-[13px] font-semibold">
        New: agentic workflows now draft memos, notice responses and client emails for you.{' '}
        <Link href="/agentic-workflows" className="underline underline-offset-2">Read more</Link>
      </div>
      <header className="sticky top-0 z-40 border-b border-white/15 bg-[#0f0f0f]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 lg:px-6">
          <div className="flex items-center gap-8">
            <Logo size="sm" />
            <nav className="hidden items-center lg:flex">
              <Dropdown label="Product" wide>
                <div className="grid grid-cols-[1.4fr_1fr] gap-8">
                  <div>
                    <p className="eyebrow mb-3 text-white/50">Platform</p>
                    <ul className="space-y-4">
                      {NAV_PRODUCT.map((i) => (
                        <li key={i.href}><Link href={i.href} className="block rounded-lg hover:text-[#ff7aa0]">
                          <span className="font-bold">{i.title}</span>{i.badge && <span className="ml-2 rounded bg-brand px-1.5 py-0.5 text-[10px] font-bold uppercase">{i.badge}</span>}
                          <span className="block text-sm text-white/60">{i.desc}</span></Link></li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <p className="eyebrow text-white/50">Compare</p>
                    <ul className="space-y-2 text-sm">{NAV_COMPARE.map((c) => <li key={c.href}><Link href={c.href} className="hover:text-[#ff7aa0]">{c.title}</Link></li>)}</ul>
                    <Link href="/agentic-workflows" className="glass block rounded-xl p-4 text-sm"><b>Workflows: a new era for tax research</b><span className="mt-1 block text-white/60">Agentic workflows that turn research into partner-ready deliverables.</span></Link>
                  </div>
                </div>
              </Dropdown>
              <Dropdown label="Solutions" wide>
                <div className="grid grid-cols-[1fr_1.4fr] gap-8">
                  <div><p className="eyebrow mb-3 text-white/50">Firm types</p>
                    <ul className="space-y-3">{NAV_FIRMS.map((f) => <li key={f.href}><Link href={f.href} className="font-bold hover:text-[#ff7aa0]">{f.title}</Link></li>)}</ul></div>
                  <div><p className="eyebrow mb-3 text-white/50">Use case</p>
                    <ul className="space-y-4">{NAV_USECASES.map((f) => <li key={f.href}><Link href={f.href} className="block hover:text-[#ff7aa0]"><b>{f.title}</b><span className="block text-sm text-white/60">{f.desc}</span></Link></li>)}</ul></div>
                </div>
              </Dropdown>
              {[['/partners', 'Partners'], ['/resources', 'Resources'], ['/pricing', 'Pricing']].map(([h, t]) => (
                <Link key={h} href={h} className={`px-4 py-6 text-[15px] font-semibold hover:text-white ${path === h ? 'text-white' : 'text-white/90'}`}>{t}</Link>
              ))}
            </nav>
          </div>
          <div className="hidden items-center gap-2 lg:flex">
            {signedIn ? (
              <>
                <Link href="/app" className="px-4 text-[15px] font-semibold hover:text-[#ff7aa0]">Dashboard</Link>
                <form action="/auth/signout" method="post"><button className="btn btn-outline">Sign out</button></form>
              </>
            ) : (
              <>
                <Link href="/login" className="px-4 text-[15px] font-semibold hover:text-[#ff7aa0]">Sign in</Link>
                <Link href="/signup" className="btn btn-primary !py-2.5">Get started</Link>
              </>
            )}
          </div>
          <button aria-label="Menu" onClick={() => setOpen(!open)} className="rounded-lg border border-white/25 p-2.5 lg:hidden">
            <svg width="22" height="22" viewBox="0 0 22 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round">{open ? <path d="M4 4l14 14M18 4 4 18" /> : <path d="M3 6h16M3 11h16M3 16h16" />}</svg>
          </button>
        </div>
        {open && (
          <div className="max-h-[calc(100vh-110px)] overflow-y-auto border-t border-white/15 bg-[#120f12] px-5 pb-8 pt-4 lg:hidden">
            {[['Product', NAV_PRODUCT], ['Firm types', NAV_FIRMS], ['Use cases', NAV_USECASES]].map(([t, items]) => (
              <div key={t as string} className="mb-5"><p className="eyebrow mb-2 text-white/50">{t as string}</p>
                {(items as { href: string; title: string }[]).map((i) => <L key={i.href} href={i.href} cls="block py-2 text-lg font-semibold">{i.title}</L>)}</div>
            ))}
            <div className="mb-6 border-t border-white/15 pt-4">{[['/partners', 'Partners'], ['/resources', 'Resources'], ['/pricing', 'Pricing']].map(([h, t]) => <L key={h} href={h} cls="block py-2 text-lg font-semibold">{t}</L>)}</div>
            {signedIn ? (
              <div className="flex gap-3"><L href="/app" cls="btn btn-primary flex-1">Dashboard</L>
                <form action="/auth/signout" method="post" className="flex-1"><button className="btn btn-outline w-full !py-3">Sign out</button></form></div>
            ) : (
              <div className="flex gap-3"><L href="/login" cls="btn btn-outline flex-1 !py-3">Sign in</L><L href="/signup" cls="btn btn-primary flex-1">Get started</L></div>
            )}
          </div>
        )}
      </header>
    </>
  );
}
