import Link from 'next/link';
import Carousel from '@/components/Carousel';
import { CTAButtons, Section, SectionTitle, Icon, Stats } from '@/components/ui';

const benefits = [
  ['shield', 'Beyond easy to use', 'Totally intuitive, to make tax research less taxing'],
  ['gauge', 'Instant, defensible answers', 'Grounded in authoritative primary sources, with citations you can open and check'],
  ['briefcase', 'Fits your workflows', 'To become your team’s go-to choice when tax questions come up'],
  ['brain', 'Built for professional judgment', 'Less searching, more advising—the way tax work should be'],
];
const coverage = ['Internal Revenue Code', 'Treasury Regulations', 'IRS guidance', 'Case law', 'State & local tax', 'Tax treaties', 'International'];
const questions = [
  ['“Does a late S corporation election qualify for relief, and what must we file?”', 'Compliance · Federal'],
  ['“How does the 1031 exchange identification window work when a replacement property falls through?”', 'Advisory · Real estate'],
  ['“Which states could assert sales tax nexus for a remote seller with $400k in sales?”', 'SALT · Multi-state'],
  ['“Draft a response to a CP2000 notice where the income was reported on the wrong year.”', 'Notices · Workflow'],
  ['“What are the withholding obligations on royalties paid to a UK resident under the treaty?”', 'International · Treaty'],
];
const principles = [
  ['Answers with their receipts', 'Every response is built to show where it comes from. Open the source, read the passage, and decide for yourself before anything reaches a client.'],
  ['Your judgment stays in charge', 'TaxScholar does the searching, reading and first drafting. You decide what is right for the client and sign your name to the result.'],
  ['One place for the whole job', 'Ask the question, attach the client file, draft the memo and send the reply without hopping between five tabs and a shared drive.'],
  ['Private by design', 'Your files live in your own protected workspace, isolated per account with row-level security. You always control what you upload and what you delete.'],
];
const steps = [
  ['Ask in plain language', 'Type the question the way you would ask a colleague. Add the facts, attach the client file, pick federal, state or international.'],
  ['Get a sourced answer', 'Receive a structured analysis with the conclusion up front, the reasoning beneath it, and the sources used to get there.'],
  ['Dig deeper', 'Ask follow-ups, request more sources, or narrow the question. The conversation keeps its context from one turn to the next.'],
  ['Turn it into work product', 'Convert the research into a client memo, an email, or a notice response with a single click, then export and review.'],
];
const audiences = [
  ['Sole practitioners', 'For your clients, tax is personal. Don’t get bogged down in research—get back to the people behind the numbers.', '/solutions/sole-practitioner'],
  ['Local firms', 'Think of it like hiring a spare brain for your team, one that takes on the grunt work so they can take on the real work.', '/solutions/local-firm'],
  ['Regional firms', 'Your old tax research tool got you where you are. Now it’s time for a tool that can take your firm to the next level.', '/solutions/regional-firm'],
  ['National firms', 'Your competitors are already using AI-powered tax research. That competitive advantage compounds every quarter.', '/solutions/national-firm'],
];

export default function Home() {
  return (
    <>
      <div className="glow-wash" />
      <div className="relative overflow-hidden">
        <div className="glow-hero" />
        <Section className="!pb-24 !pt-16 md:!pt-24">
          <p className="eyebrow">AI-powered tax research</p>
          <h1 className="h-display mt-4 max-w-[760px] text-[2.6rem] sm:text-6xl lg:text-[4.2rem]">Tax research you can rely on</h1>
          <p className="mt-8 max-w-[560px] text-lg leading-relaxed text-white/90">
            TaxScholar delivers defensible answers in seconds, complete with verifiable sources. So you can focus on applying your judgment where it really matters.
          </p>
          <div className="mt-10"><CTAButtons center={false} /></div>
          <div className="mt-16 flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-12">
            <p className="shrink-0 text-lg font-semibold">Built for tax professionals</p>
            <div className="flex flex-wrap gap-2.5">
              {coverage.map((c) => <span key={c} className="rounded-full border border-white/25 bg-white/5 px-4 py-2 text-sm font-semibold text-white/85">{c}</span>)}
            </div>
          </div>
        </Section>
      </div>

      <Section>
        <SectionTitle title="Take back your time" sub="With hours of tedious research work saved every week, TaxScholar is built to be the first tax research tool you actually like using. Yes, really." />
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative hidden h-[420px] overflow-hidden rounded-[28px] lg:block">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(0,106,201,.55),transparent_60%),radial-gradient(circle_at_80%_20%,rgba(255,15,80,.35),transparent_55%)]" />
            <div className="absolute inset-0 grid place-items-center"><div className="grid h-40 w-40 place-items-center rounded-full border border-white/30 bg-white/10 backdrop-blur-md"><Icon name="scale" className="h-16 w-16" /></div></div>
          </div>
          <div className="divide-y divide-white/25">
            {benefits.map(([ic, t, d]) => (
              <div key={t} className="flex gap-5 py-9 first:pt-0"><Icon name={ic} className="mt-1 h-7 w-7 shrink-0 text-white/90" />
                <div><h3 className="text-2xl font-extrabold">{t}</h3><p className="mt-2 text-lg text-white/85">{d}</p></div></div>
            ))}
          </div>
        </div>
      </Section>

      <div className="relative z-10 py-10 md:py-16">
        <SectionTitle title="Built around how tax pros actually work" sub="Four principles shape every part of TaxScholar, from the research view to the workflow library." />
        <Carousel>
          {principles.map(([t, d]) => (
            <div key={t} className="glass flex h-full min-h-[320px] flex-col justify-center rounded-[22px] p-8 md:p-12">
              <p className="text-3xl font-medium leading-snug md:text-[2.2rem]">{t}</p>
              <p className="mt-6 text-lg leading-relaxed text-white/75">{d}</p>
            </div>
          ))}
        </Carousel>
      </div>

      <Section>
        <SectionTitle title="From question to deliverable in four moves" sub="Research is only the first half of the job. TaxScholar carries you from the first question all the way to the document you send." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map(([t, d], i) => (
            <div key={t} className="glass rounded-[22px] p-7">
              <div className="grid h-11 w-11 place-items-center rounded-full bg-brand text-lg font-extrabold">{i + 1}</div>
              <h3 className="mt-5 text-xl font-extrabold">{t}</h3><p className="mt-3 leading-relaxed text-white/75">{d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionTitle title="Stats that speak for themselves" sub="Traditional tax research tools treat tax professionals like search engines, forcing you to spend hours looking for a single answer. TaxScholar gets you out of the grind." />
        <Stats items={[['1', 'Workspace for research, files and drafting'], ['6', 'Agentic workflow templates included'], ['3', 'Plans, starting at $47 a month']]} />
      </Section>

      <Section className="!py-8">
        <div className="glass rounded-[28px] px-6 py-14 text-center md:py-16">
          <h2 className="h-display text-3xl md:text-4xl">Get out of the grind</h2>
          <div className="mt-8"><CTAButtons showPricing /></div>
        </div>
      </Section>

      <Section>
        <SectionTitle title="Is your firm getting left behind?" sub="Whether you’re a sole practitioner or working at a Big 4 firm, your peers are already making the move. It’s time to see what you’ve been missing out on." />
        <div className="grid gap-6 md:grid-cols-2">
          {audiences.map(([t, d, h]) => (
            <div key={t} className="glass flex flex-col rounded-[22px] p-8"><h3 className="text-2xl font-extrabold">{t}</h3>
              <p className="mt-4 flex-1 text-lg leading-relaxed text-white/85">{d}</p>
              <Link href={h} className="mt-8 font-semibold hover:text-[#ff7aa0]">Learn more &gt;</Link></div>
          ))}
        </div>
      </Section>

      <div className="relative z-10 py-10 md:py-16">
        <div className="mx-auto mb-10 flex max-w-[1280px] flex-col justify-between gap-5 px-5 sm:flex-row sm:items-center lg:px-6">
          <h2 className="h-display text-3xl md:text-5xl">Questions TaxScholar is built for</h2>
          <Link href="/resources" className="btn btn-outline !px-6 !py-3">Explore resources</Link>
        </div>
        <Carousel cardWidth="w-[86vw] md:w-[640px]">
          {questions.map(([q, tag]) => (
            <div key={q} className="glass flex h-full min-h-[300px] flex-col justify-between rounded-[22px] p-8 md:p-10">
              <p className="text-2xl leading-snug md:text-[1.7rem]">{q}</p>
              <p className="mt-8 text-sm font-bold uppercase tracking-wide text-white/60">{tag}</p>
            </div>
          ))}
        </Carousel>
      </div>

      <Section className="!pb-28">
        <div className="glass rounded-[28px] px-6 py-16 text-center">
          <h2 className="h-display text-3xl md:text-5xl">Get better answers to tough questions</h2>
          <div className="mt-9"><CTAButtons showPricing /></div>
        </div>
      </Section>
    </>
  );
}
