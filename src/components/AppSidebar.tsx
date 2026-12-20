'use client';
import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Logo from './Logo';
import { Icon } from './ui';

const links: [string, string, string][] = [
  ['/app', 'Dashboard', 'chart'], ['/app/research', 'Research', 'search'], ['/app/workflows', 'Workflows', 'layers'],
  ['/app/documents', 'Documents', 'file'], ['/app/files', 'Files', 'briefcase'], ['/app/projects', 'Projects', 'book'],
  ['/app/billing', 'Billing', 'scale'], ['/app/settings', 'Settings', 'users'],
];

export default function AppSidebar({ name, email, plan, used, limit, period }: { name: string; email: string; plan: string; used: number; limit: number; period: string }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const pct = Math.min(100, Math.round((used / Math.max(1, limit)) * 100));
  const nav = (
    <>
      <nav className="mt-6 space-y-1">
        {links.map(([h, t, ic]) => {
          const on = h === '/app' ? path === h : path.startsWith(h);
          return <Link key={h} href={h} onClick={() => setOpen(false)} className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[15px] font-semibold transition ${on ? 'bg-white/15 text-white' : 'text-white/70 hover:bg-white/10 hover:text-white'}`}><Icon name={ic} className="h-5 w-5" />{t}</Link>;
        })}
      </nav>
      <div className="mt-auto space-y-5 pt-8">
        <div className="rounded-xl border border-white/15 bg-white/5 p-4 text-sm">
          <div className="flex justify-between font-bold"><span>{plan} plan</span><span>{used}/{limit}</span></div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/15"><div className="h-full rounded-full bg-brand" style={{ width: `${pct}%` }} /></div>
          <p className="mt-2 text-xs text-white/55">{period === 'month' ? 'Questions used this month' : 'Free questions used'}</p>
        </div>
        <div className="text-sm"><p className="truncate font-bold">{name}</p><p className="truncate text-white/55">{email}</p></div>
        <form action="/auth/signout" method="post"><button className="btn btn-outline w-full !py-2.5">Sign out</button></form>
      </div>
    </>
  );
  return (
    <>
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-white/15 bg-[#0f0f0f]/90 px-4 py-3 backdrop-blur lg:hidden">
        <Logo size="sm" />
        <button aria-label="Menu" onClick={() => setOpen(!open)} className="rounded-lg border border-white/25 p-2.5"><svg width="20" height="20" viewBox="0 0 22 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round">{open ? <path d="M4 4l14 14M18 4 4 18" /> : <path d="M3 6h16M3 11h16M3 16h16" />}</svg></button>
      </div>
      {open && <div className="fixed inset-x-0 bottom-0 top-[61px] z-20 flex flex-col overflow-y-auto bg-[#120f12] p-5 lg:hidden">{nav}</div>}
      <aside className="sticky top-0 hidden h-screen w-[260px] shrink-0 flex-col overflow-y-auto border-r border-white/15 bg-black/30 p-5 backdrop-blur lg:flex">
        <Logo size="sm" />{nav}
      </aside>
    </>
  );
}
