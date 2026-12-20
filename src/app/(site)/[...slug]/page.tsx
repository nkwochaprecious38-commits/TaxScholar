import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { PAGES } from '@/lib/content';
import PageView from '@/components/PageView';

export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(PAGES).map((k) => ({ slug: k.split('/') })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const p = PAGES[(await params).slug.join('/')];
  return p ? { title: p.title, description: p.sub } : {};
}
export default async function Page({ params }: { params: Promise<{ slug: string[] }> }) {
  const page = PAGES[(await params).slug.join('/')];
  if (!page) notFound();
  return <PageView page={page} />;
}
