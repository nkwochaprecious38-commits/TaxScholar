import Link from 'next/link';
import Logo from '@/components/Logo';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative grid min-h-screen overflow-hidden lg:grid-cols-2">
      <div className="glow-hero" />
      <div className="relative hidden flex-col justify-between p-12 lg:flex">
        <Logo size="lg" />
        <div><h2 className="h-display max-w-md text-5xl">Tax research you can rely on</h2>
          <p className="mt-6 max-w-md text-lg text-white/80">Defensible answers in seconds, with sources you can verify and workflows that turn research into review-ready work.</p></div>
        <p className="text-sm text-white/50">Research assistance, not tax or legal advice.</p>
      </div>
      <div className="relative z-10 flex flex-col justify-center px-5 py-10 sm:px-12">
        <div className="mb-8 lg:hidden"><Logo /></div>
        <div className="glass mx-auto w-full max-w-md rounded-[24px] p-8 sm:p-10">{children}</div>
        <p className="mt-6 text-center text-sm text-white/55"><Link href="/" className="hover:text-white">← Back to taxscholar home</Link></p>
      </div>
    </div>
  );
}
