import Link from 'next/link';
import Logo from './Logo';
import { SITE } from '@/lib/site';

const cols: [string, [string, string][]][] = [
  ['Product', [['Tax Research', '/tax-research'], ['Agentic Workflows', '/agentic-workflows'], ['How it works', '/how-it-works'], ['Services', '/services'], ['Security', '/security'], ['Pricing', '/pricing'], ['Get started', '/signup']]],
  ['Solutions', [['Sole Practitioner', '/solutions/sole-practitioner'], ['Local', '/solutions/local-firm'], ['Regional', '/solutions/regional-firm'], ['National', '/solutions/national-firm'], ['Advisory', '/solutions/advisory'], ['Tax Writing', '/solutions/tax-writing'], ['Compliance', '/solutions/compliance'], ['Training', '/solutions/training']]],
  ['Company', [['About us', '/about'], ['Contact us', '/contact'], ['Careers', '/careers'], ['Resource Center', '/resources'], ['Tax Research Hub', '/tax-research-hub'], ['Partners', '/partners'], ['Academic Access', '/academic-access']]],
  ['Compare', [['vs. General-purpose AI', '/compare/general-purpose-ai'], ['vs. Legacy tax publishers', '/compare/legacy-tax-publishers'], ['vs. Manual research', '/compare/manual-research'], ['Sign in', '/login']]],
];

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/15 bg-black/40">
      <div className="mx-auto max-w-[1280px] px-5 py-16 lg:px-6">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2.8fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/65">{SITE.tagline}. Defensible answers, verifiable sources and review-ready work product for tax professionals.</p>
            {SITE.supportEmail && <p className="mt-5 text-sm"><a className="underline" href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a></p>}
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {cols.map(([t, links]) => (
              <div key={t}><h4 className="mb-4 text-sm font-extrabold">{t}</h4>
                <ul className="space-y-2.5 text-sm text-white/70">{links.map(([l, h]) => <li key={l}><Link href={h} className="hover:text-white">{l}</Link></li>)}</ul></div>
            ))}
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-4 border-t border-white/15 pt-6 text-xs text-white/55 md:flex-row md:items-center md:justify-between">
          <p>Copyright © {new Date().getFullYear()} TaxScholar. All rights reserved. TaxScholar provides research assistance, not legal, tax or accounting advice.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {[['Privacy Policy', '/privacy'], ['Terms of Use', '/terms'], ['Cookie Notice', '/cookies'], ['Subscriber Agreement', '/subscriber-agreement']].map(([l, h]) => <Link key={h} href={h} className="hover:text-white">{l}</Link>)}
          </div>
        </div>
      </div>
    </footer>
  );
}
