export const SITE = {
  name: 'TaxScholar',
  tagline: 'AI tax research you can rely on',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || '',
};

export type PlanId = 'solo' | 'pro' | 'firm';
export const PLANS: {
  id: PlanId; name: string; price: number; amountCents: number; tag: string; blurb: string;
  queries: number; seats: number; link: string; features: string[]; popular?: boolean;
}[] = [
  { id: 'solo', name: 'Solo', price: 47, amountCents: 4700, tag: 'Best for sole practitioners', blurb: 'Everything one preparer needs to research, draft and document with confidence.',
    queries: 150, seats: 1, link: process.env.NEXT_PUBLIC_STRIPE_LINK_SOLO || '',
    features: ['150 AI research questions per month', 'Federal, state and international coverage', 'Upload and analyze client files', 'Memos, emails and notice responses', 'PDF-ready, Word and Markdown export', 'Searchable research history'] },
  { id: 'pro', name: 'Professional', price: 57, amountCents: 5700, tag: 'Best for growing practices', blurb: 'More capacity and the full agentic workflow library for busy-season volume.',
    queries: 400, seats: 1, link: process.env.NEXT_PUBLIC_STRIPE_LINK_PRO || '', popular: true,
    features: ['400 AI research questions per month', 'Everything in Solo', 'All agentic workflow templates', 'Projects to organize client matters', 'Larger file library', 'Priority processing'] },
  { id: 'firm', name: 'Firm', price: 97, amountCents: 9700, tag: 'Best for high-volume tax teams', blurb: 'Maximum capacity for teams that run tax research all day.',
    queries: 1200, seats: 1, link: process.env.NEXT_PUBLIC_STRIPE_LINK_FIRM || '',
    features: ['1,200 AI research questions per month', 'Everything in Professional', 'Highest workflow throughput', 'Extended file storage', 'Early access to new features', 'Priority support'] },
];
export const FREE_QUERIES = 5;
export const planById = (id?: string | null) => PLANS.find((p) => p.id === id);

export const NAV_PRODUCT = [
  { href: '/tax-research', title: 'Tax Research', desc: 'Go from question to defensible answer in seconds' },
  { href: '/agentic-workflows', title: 'Agentic Workflows', desc: 'Produce partner-ready deliverables', badge: 'New' },
  { href: '/how-it-works', title: 'How it works', desc: 'How TaxScholar gets you from tax question to answer, and where answers come from.' },
  { href: '/services', title: 'Services', desc: 'Get expert help with your rollout' },
  { href: '/security', title: 'Security', desc: 'Learn how TaxScholar protects your data' },
];
export const NAV_FIRMS = [
  { href: '/solutions/national-firm', title: 'National' },
  { href: '/solutions/regional-firm', title: 'Regional' },
  { href: '/solutions/local-firm', title: 'Local' },
  { href: '/solutions/sole-practitioner', title: 'Sole Practitioner' },
];
export const NAV_USECASES = [
  { href: '/solutions/advisory', title: 'Advisory', desc: 'Deliver the strategic advice your clients need' },
  { href: '/solutions/compliance', title: 'Compliance', desc: 'Stay ahead of the busy season rush' },
  { href: '/solutions/tax-writing', title: 'Tax Writing', desc: 'Keep clients informed at every stage of work' },
  { href: '/solutions/training', title: 'Training', desc: 'Empower your team to do their best work' },
];
export const NAV_COMPARE = [
  { href: '/compare/general-purpose-ai', title: 'vs. General-purpose AI' },
  { href: '/compare/legacy-tax-publishers', title: 'vs. Legacy tax publishers' },
  { href: '/compare/manual-research', title: 'vs. Manual research' },
];
