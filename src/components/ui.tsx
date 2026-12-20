import Link from 'next/link';
import type { ReactNode } from 'react';

export const Check = ({ className = '' }: { className?: string }) => (
  <svg className={`mt-0.5 h-5 w-5 shrink-0 ${className}`} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="10" cy="10" r="8.2" /><path d="m6.3 10.2 2.5 2.5 4.9-5.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

export function Icon({ name, className = 'h-6 w-6' }: { name: string; className?: string }) {
  const p: Record<string, ReactNode> = {
    shield: <path d="M12 3 4.5 6v5.5c0 4.4 3.1 8.1 7.5 9.5 4.4-1.4 7.5-5.1 7.5-9.5V6L12 3Zm-3 9 2.2 2.2L15.5 10" />,
    gauge: <><path d="M4 16a8 8 0 1 1 16 0" /><path d="m12 16 4-5" /></>,
    briefcase: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 13h18" /></>,
    brain: <><path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V5a3 3 0 0 0-3-1Z" /><path d="M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1" /></>,
    file: <><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4M9 12h6M9 16h6" /></>,
    search: <><circle cx="11" cy="11" r="6" /><path d="m20 20-4.2-4.2" /></>,
    pen: <path d="m4 20 1-4L16 5l3 3L8 19l-4 1ZM14 7l3 3" />,
    users: <><circle cx="9" cy="8" r="3.2" /><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5M16 5a3 3 0 0 1 0 6M18 14.5c2 .6 3 2.2 3 5" /></>,
    book: <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5Zm2 14h13M8 7h7" />,
    lock: <><rect x="5" y="10" width="14" height="10" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
    layers: <path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" />,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7v5l3 2" /></>,
    chart: <path d="M4 20V4m0 16h16M8 16v-5m4 5V8m4 8v-3" />,
    globe: <><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.5 2.5 2.5 14.5 0 17M12 3.5c-2.5 2.5-2.5 14.5 0 17" /></>,
    scale: <path d="M12 4v16M6 20h12M5 8h14M5 8l-3 7a3 3 0 0 0 6 0L5 8Zm14 0-3 7a3 3 0 0 0 6 0l-3-7Z" />,
    check: <path d="m5 12 4.5 4.5L19 7" />,
  };
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{p[name] ?? p.check}</svg>;
}

export function CTAButtons({ primary = 'Get started', showPricing = false, center = true }: { primary?: string; showPricing?: boolean; center?: boolean }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${center ? 'justify-center' : ''}`}>
      <Link href="/signup" className="btn btn-primary">{primary}</Link>
      {showPricing ? <Link href="/pricing" className="btn btn-ghost">See Pricing &gt;</Link> : <Link href="/login" className="btn btn-ghost">Sign in</Link>}
    </div>
  );
}

export function Section({ children, className = '', id }: { children: ReactNode; className?: string; id?: string }) {
  return <section id={id} className={`relative z-10 mx-auto w-full max-w-[1280px] px-5 py-16 md:py-24 lg:px-6 ${className}`}>{children}</section>;
}

export function SectionTitle({ title, sub, align = 'center' }: { title: string; sub?: string; align?: 'center' | 'left' }) {
  return (
    <div className={`mb-12 ${align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}`}>
      <h2 className="h-display text-[2rem] md:text-5xl">{title}</h2>
      {sub && <p className="mt-5 text-base leading-relaxed text-white/85 md:text-lg">{sub}</p>}
    </div>
  );
}

export function CtaBanner({ title = 'Get out of the grind', sub, primary = 'Get started' }: { title?: string; sub?: string; primary?: string }) {
  return (
    <Section className="!py-12 md:!py-20">
      <div className="glass rounded-[28px] px-6 py-14 text-center md:py-16">
        <h2 className="h-display text-3xl md:text-4xl">{title}</h2>
        {sub && <p className="mx-auto mt-4 max-w-2xl text-white/80">{sub}</p>}
        <div className="mt-8"><CTAButtons primary={primary} showPricing /></div>
      </div>
    </Section>
  );
}

export function Faq({ items }: { items: [string, string][] }) {
  return (
    <div className="mx-auto max-w-3xl divide-y divide-white/15 border-y border-white/15">
      {items.map(([q, a]) => (
        <details key={q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-lg font-bold">
            {q}<span className="text-2xl font-light text-white/60 transition-transform group-open:rotate-45">+</span>
          </summary>
          <p className="mt-3 pr-8 leading-relaxed text-white/75">{a}</p>
        </details>
      ))}
    </div>
  );
}

export function Stats({ items }: { items: [string, string][] }) {
  return (
    <div className="mx-auto grid max-w-3xl gap-10 sm:grid-cols-3">
      {items.map(([n, l]) => (
        <div key={l} className="border-t border-white/30 pt-6 text-center">
          <div className="h-display text-5xl">{n}</div><p className="mx-auto mt-4 max-w-[10rem] text-sm text-white/85">{l}</p>
        </div>
      ))}
    </div>
  );
}
