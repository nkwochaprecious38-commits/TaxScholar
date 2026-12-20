import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'TaxScholar | AI tax research you can rely on', template: '%s | TaxScholar' },
  description: 'TaxScholar delivers defensible tax research answers with verifiable sources, plus agentic workflows that turn research into review-ready deliverables.',
  icons: { icon: '/icon.png' },
  openGraph: { title: 'TaxScholar', description: 'AI tax research you can rely on.', images: ['/logo.png'] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
