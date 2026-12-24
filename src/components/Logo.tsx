import Link from 'next/link';
import Image from 'next/image';

/** TaxScholar logo (transparent, recolored for the dark theme). `stacked` = mark above the name. */
export default function Logo({ size = 'md', stacked = false }: { size?: 'sm' | 'md' | 'lg'; stacked?: boolean }) {
  const h = stacked ? (size === 'lg' ? 150 : 110) : size === 'lg' ? 64 : size === 'sm' ? 40 : 48;
  const src = stacked ? '/logo.png' : '/logo-horizontal.png';
  const ratio = stacked ? 554 / 374 : 542 / 120;
  return (
    <Link href="/" aria-label="TaxScholar home" className="inline-flex items-center">
      <Image src={src} alt="TaxScholar" width={Math.round(h * ratio)} height={h} priority style={{ height: h, width: 'auto' }} />
    </Link>
  );
}
