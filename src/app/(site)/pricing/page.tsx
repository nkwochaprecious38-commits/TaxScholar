import type { Metadata } from 'next';
import Link from 'next/link';
import { PLANS } from '@/lib/site';
import { Check, CtaBanner, Faq, Section, SectionTitle } from '@/components/ui';
import Calculator from '@/components/Calculator';

export const metadata: Metadata = { title: 'Pricing', description: 'Simple monthly plans for tax professionals, from $47 a month.' };

const matrix: [string, string[]][] = [
  ['Answers', ['Instant, defensible answers', 'Conversational design', 'Upload and analyze files', 'Download answers as Word, Markdown or PDF (print)', 'Sources you can verify', 'Instantly generate memos and emails', 'Copy and print review-ready answers', 'Ask for more sources', 'Suggested follow-up questions']],
  ['Sources', ['Live search-grounded citations', 'Federal, state and international focus', 'Case law and secondary material (where publicly available)', 'Primary authority (Code, regulations, IRS guidance)']],
  ['Workflows', ['Research memo', 'Client email', 'Notice response', 'Engagement letter', 'SALT nexus memo', 'Tax return review']],
];
const matrixTiers = ['Solo', 'Professional', 'Firm'];
const wfByPlan: Record<string, number> = { Solo: 3, Professional: 6, Firm: 6 };

export default function Pricing() {
  return (
    <div className="theme-navy relative -mb-px bg-[#03203d]">
      <div className="absolute inset-x-0 top-0 h-[900px] bg-[radial-gradient(900px_500px_at_80%_0%,rgba(181,11,57,.3),transparent_70%),radial-gradient(900px_600px_at_10%_30%,rgba(0,106,201,.45),transparent_70%)]" />
      <Section className="!pb-10 !pt-16 text-center md:!pt-20">
        <h1 className="h-display text-5xl md:text-6xl">Pricing that pays for itself</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-white/85">Serious research capacity for the price of an hour or two of billable time. Choose the plan that matches your volume.</p>
      </Section>
      <Section className="!pt-4">
        <div className="grid gap-6 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <div key={p.id} className={`flex flex-col overflow-hidden rounded-[22px] border ${p.popular ? 'border-[#ff5b86]/70 shadow-[0_0_60px_rgba(255,15,80,.25)]' : 'border-white/20'} bg-[#0a2a4d]/80`}>
              <div className={`px-8 py-7 ${i === 0 ? 'bg-[#0b4f8e]' : i === 1 ? 'bg-[#7a1844]' : 'bg-[#1b3a6b]'}`}>
                <div className="flex items-center justify-between"><h2 className="text-2xl font-extrabold">{p.name} Plan</h2>{p.popular && <span className="rounded-full bg-brand px-3 py-1 text-xs font-extrabold uppercase">Most popular</span>}</div>
                <p className="mt-2 text-lg text-white/90">{p.tag}</p></div>
              <div className="flex flex-1 flex-col p-8">
                <p className="text-5xl font-extrabold">${p.price}<span className="ml-2 text-lg font-bold">/month</span></p>
                <p className="mt-2 text-sm text-white/70">{p.blurb}</p>
                <h3 className="mb-4 mt-8 text-lg font-extrabold">Everything included:</h3>
                <ul className="flex-1 space-y-4">{p.features.map((f) => <li key={f} className="flex gap-3 text-[15px]"><Check className="text-white/80" />{f}</li>)}</ul>
                <Link href={`/signup?plan=${p.id}`} className="btn btn-primary mt-9 w-full">Get started</Link>
                <Link href={`/login?next=/app/billing`} className="mt-4 text-center text-sm font-semibold underline underline-offset-4">Sign in to subscribe</Link>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-10 text-center text-sm font-extrabold uppercase tracking-wide text-white/80">Secure checkout by Stripe · cancel any time</p>
      </Section>
      <Section>
        <SectionTitle title="Core Features" sub="Your subscription includes new features, sources and security updates at no extra cost. No add-ons. No surprises." />
        <div className="mx-auto max-w-5xl overflow-x-auto rounded-[22px] border border-white/20 bg-[#0a2a4d]/70 p-4 md:p-8">
          <table className="w-full min-w-[560px] text-left text-[15px]">
            <thead><tr><th /> {matrixTiers.map((t) => <th key={t} className="p-3 text-center font-extrabold">{t}</th>)}</tr></thead>
            <tbody>{matrix.map(([cat, rows], ci) => (
              <>
                <tr key={cat}><td colSpan={4} className="border-b border-white/40 pb-3 pt-6 font-extrabold">{cat}</td></tr>
                {rows.map((r, ri) => (
                  <tr key={r} className="border-b border-white/10"><td className="py-3.5 pr-4">{r}</td>
                    {matrixTiers.map((t) => { const ok = cat !== 'Workflows' || ri < wfByPlan[t]; return <td key={t} className="p-3 text-center">{ok ? '✓' : <span className="text-white/35">—</span>}</td>; })}</tr>
                ))}
              </>
            ))}
            <tr><td colSpan={4} className="border-b border-white/40 pb-3 pt-6 font-extrabold">Capacity</td></tr>
            <tr className="border-b border-white/10"><td className="py-3.5">AI research questions per month</td>{PLANS.map((p) => <td key={p.id} className="p-3 text-center font-bold">{p.queries.toLocaleString()}</td>)}</tr>
            <tr><td className="py-3.5">Priority support</td><td className="p-3 text-center text-white/35">—</td><td className="p-3 text-center">✓</td><td className="p-3 text-center">✓</td></tr>
            </tbody>
          </table>
        </div>
      </Section>
      <Section>
        <SectionTitle title="Count the hours you could get back" sub="Try the calculator for yourself. These are estimates based on the inputs you provide, not guarantees." />
        <Calculator />
      </Section>
      <Section>
        <SectionTitle title="Your questions, answered" />
        <Faq items={[
          ['How does pricing work?', 'Plans are monthly subscriptions billed through Stripe. You can cancel before the next renewal and keep access until the end of the period you paid for.'],
          ['Can I add team members after I purchase?', 'Each subscription is for one user. To cover several people, purchase a plan for each, or contact us about a firm arrangement.'],
          ['Does TaxScholar store my credit card?', 'No. All card activity and information is handled by Stripe.'],
          ['When does my plan activate?', 'When Stripe confirms the payment to us by a signed webhook. A redirect alone never unlocks a plan. This usually takes seconds.'],
          ['How secure is TaxScholar?', 'See our security page for how data is isolated, stored and processed. We are transparent about what we have and have not certified.'],
          ['What is the refund policy?', 'Fees are non-refundable once paid. If you cancel before the next renewal you keep access until the end of your paid period.'],
        ]} />
      </Section>
      <CtaBanner title="Bring your hardest questions. Leave with work you’d put your name behind." />
    </div>
  );
}
