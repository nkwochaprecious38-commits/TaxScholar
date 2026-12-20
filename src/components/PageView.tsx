import Link from 'next/link';
import { Check, CTAButtons, CtaBanner, Faq, Icon, Section, SectionTitle, Stats } from './ui';
import type { PageDef, Block } from '@/lib/content';

function BlockView({ b }: { b: Block }) {
  switch (b.t) {
    case 'features':
      return (<Section><SectionTitle title={b.title} sub={b.sub} />
        <div className={`grid gap-6 ${b.cols === 2 ? 'md:grid-cols-2' : b.cols === 4 ? 'md:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-2 lg:grid-cols-3'}`}>
          {b.items.map(([ic, t, d]) => (
            <div key={t} className="glass rounded-[22px] p-8"><div className="grid h-12 w-12 place-items-center rounded-full border border-white/25 bg-white/5"><Icon name={ic} /></div>
              <h3 className="mt-5 text-xl font-extrabold">{t}</h3><p className="mt-3 leading-relaxed text-white/75">{d}</p></div>))}
        </div></Section>);
    case 'split':
      return (<Section><div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]"><SectionTitle title={b.title} sub={b.sub} align="left" />
        <div className="divide-y divide-white/20">{b.items.map(([t, d]) => <div key={t} className="py-6 first:pt-0"><h3 className="text-xl font-extrabold">{t}</h3><p className="mt-2 text-white/75">{d}</p></div>)}</div></div></Section>);
    case 'steps':
      return (<Section><SectionTitle title={b.title} sub={b.sub} />
        <div className={`grid gap-5 md:grid-cols-2 ${b.items.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}>{b.items.map(([t, d], i) => (
          <div key={t} className="glass rounded-[22px] p-7"><div className="grid h-11 w-11 place-items-center rounded-full bg-brand text-lg font-extrabold">{i + 1}</div>
            <h3 className="mt-5 text-xl font-extrabold">{t}</h3><p className="mt-3 leading-relaxed text-white/75">{d}</p></div>))}</div></Section>);
    case 'stats': return <Section><SectionTitle title={b.title} sub={b.sub} /><Stats items={b.items} /></Section>;
    case 'cards':
      return (<Section><SectionTitle title={b.title} sub={b.sub} />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{b.items.map(([t, d, h]) => {
          const inner = (<><h3 className="text-xl font-extrabold">{t}</h3><p className="mt-3 flex-1 leading-relaxed text-white/75">{d}</p>{h && <span className="mt-6 font-semibold">Learn more &gt;</span>}</>);
          return h ? <Link key={t} href={h} className="glass flex flex-col rounded-[22px] p-8 transition hover:border-white/40">{inner}</Link> : <div key={t} className="glass flex flex-col rounded-[22px] p-8">{inner}</div>;
        })}</div></Section>);
    case 'faq': return <Section><SectionTitle title={b.title} /><Faq items={b.items} /></Section>;
    case 'compare':
      return (<Section><SectionTitle title={b.title} sub={b.sub} />
        <div className="glass mx-auto max-w-4xl overflow-x-auto rounded-[22px] p-2 md:p-6"><table className="w-full min-w-[560px] text-left">
          <thead><tr className="border-b border-white/25 text-sm uppercase tracking-wide text-white/60"><th className="p-4" /><th className="p-4 text-white">{b.cols[0]}</th><th className="p-4">{b.cols[1]}</th></tr></thead>
          <tbody>{b.rows.map(([a, x, y]) => <tr key={a} className="border-b border-white/10 last:border-0"><td className="p-4 font-bold">{a}</td><td className="p-4 text-white/90"><span className="flex gap-2"><Check className="text-[#ff5b86]" />{x}</span></td><td className="p-4 text-white/65">{y}</td></tr>)}</tbody></table></div></Section>);
    case 'prose':
      return <Section className="!py-10"><div className="prose-ts mx-auto max-w-3xl">{b.title && <h2>{b.title}</h2>}<div dangerouslySetInnerHTML={{ __html: b.html }} /></div></Section>;
    case 'cta': return <CtaBanner title={b.title} sub={b.sub} />;
  }
}

export default function PageView({ page }: { page: PageDef }) {
  return (
    <>
      <div className="glow-wash" />
      <div className="relative overflow-hidden"><div className="glow-hero" />
        <Section className={page.legal ? '!pb-6 !pt-14' : '!pb-12 !pt-16 md:!pt-24'}>
          <div className={page.legal ? '' : 'mx-auto max-w-4xl text-center'}>
            {page.eyebrow && <p className="eyebrow mb-4">{page.eyebrow}</p>}
            <h1 className="h-display text-4xl sm:text-5xl lg:text-[3.6rem]">{page.h1}</h1>
            <p className={`mt-6 text-lg leading-relaxed text-white/85 ${page.legal ? 'max-w-2xl' : 'mx-auto max-w-2xl'}`}>{page.sub}</p>
            {!page.legal && <div className="mt-9"><CTAButtons /></div>}
          </div>
        </Section>
      </div>
      {page.blocks.map((b, i) => <BlockView key={i} b={b} />)}
    </>
  );
}
