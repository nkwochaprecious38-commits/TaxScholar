'use client';
import { useRef } from 'react';

export default function Carousel({ children, cardWidth = 'w-[86vw] md:w-[760px]' }: { children: React.ReactNode[]; cardWidth?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const go = (d: number) => ref.current?.scrollBy({ left: d * (ref.current.firstElementChild?.getBoundingClientRect().width ?? 600) + d * 24, behavior: 'smooth' });
  return (
    <div>
      <div ref={ref} className="scroll-snap flex gap-6 overflow-x-auto px-5 pb-2 lg:px-6">
        {children.map((c, i) => <div key={i} className={`${cardWidth} shrink-0`}>{c}</div>)}
      </div>
      <div className="mt-8 flex justify-center gap-4">
        {[-1, 1].map((d) => (
          <button key={d} onClick={() => go(d)} aria-label={d < 0 ? 'Previous' : 'Next'} className="grid h-12 w-12 place-items-center rounded-full border border-white/30 bg-black/30 transition hover:bg-white/15">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">{d < 0 ? <path d="M10 2 4 7l6 5z" /> : <path d="m4 2 6 5-6 5z" />}</svg>
          </button>
        ))}
      </div>
    </div>
  );
}
