import Link from 'next/link';
import Image from 'next/image';

/** TaxScholar logo lockup. The supplied artwork has a white ground, so it sits on a white chip on dark pages. */
export default function Logo({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const h = size === 'lg' ? 96 : size === 'sm' ? 54 : 64;
  return (
    <Link href="/" aria-label="TaxScholar home" className="inline-flex items-center rounded-xl bg-white px-2.5 py-1 shadow-[0_2px_14px_rgba(0,0,0,.35)]">
      <Image src="/logo.png" alt="TaxScholar" width={Math.round(h * 570 / 410)} height={h} priority style={{ height: h, width: 'auto' }} />
    </Link>
  );
}
