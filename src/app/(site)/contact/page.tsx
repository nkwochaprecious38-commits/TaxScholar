import type { Metadata } from 'next';
import { Section } from '@/components/ui';
import ContactForm from '@/components/ContactForm';
import { SITE } from '@/lib/site';

export const metadata: Metadata = { title: 'Contact us' };

export default function Contact() {
  return (
    <>
      <div className="glow-wash" />
      <Section className="!pt-16 md:!pt-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="eyebrow mb-4">Contact us</p>
            <h1 className="h-display text-4xl sm:text-5xl">We’d love to hear from you</h1>
            <p className="mt-6 max-w-md text-lg text-white/85">Questions about plans, security, rollout or partnerships? Send us a note and we’ll get back to you.</p>
            <ul className="mt-10 space-y-5 text-white/80">
              <li><b className="block text-white">Support</b>Account and billing questions are handled through this form.</li>
              <li><b className="block text-white">Security</b>Vulnerability reports and security questionnaires are welcome here too.</li>
              {SITE.supportEmail && <li><b className="block text-white">Email</b><a className="underline" href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a></li>}
            </ul>
          </div>
          <div className="glass rounded-[24px] p-6 sm:p-10"><ContactForm /></div>
        </div>
      </Section>
    </>
  );
}
