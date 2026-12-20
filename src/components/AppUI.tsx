import type { ReactNode } from 'react';
export const PageHead = ({ title, sub, action }: { title: string; sub?: string; action?: ReactNode }) => (
  <div className="mb-8 flex flex-wrap items-end justify-between gap-4"><div><h1 className="h-display text-3xl md:text-4xl">{title}</h1>{sub && <p className="mt-2 max-w-2xl text-white/70">{sub}</p>}</div>{action}</div>
);
export const Card = ({ children, className = '' }: { children: ReactNode; className?: string }) => <div className={`glass rounded-[20px] p-6 ${className}`}>{children}</div>;
export const Empty = ({ children }: { children: ReactNode }) => <div className="rounded-[20px] border border-dashed border-white/25 p-10 text-center text-white/60">{children}</div>;
