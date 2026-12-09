import { getSiteSettings } from '@/lib/data/portfolio';
import { FadeIn } from '@/components/motion/FadeIn';
import { ContactForm } from '@/components/contact/ContactForm';

export default async function ContactPage() {
  const settings = await getSiteSettings();

  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <FadeIn>
        <div className="space-y-3 border-b border-black/[0.08] pb-8">
          <h1 className="text-3xl font-medium tracking-tight text-[#111111]">
            Contact
          </h1>
          <p className="text-sm text-[#555555]">
            Reach out directly at{' '}
            <a
              href={`mailto:${settings.email}`}
              className="font-medium text-[#111111] underline underline-offset-4"
            >
              {settings.email}
            </a>{' '}
            or send a message below.
          </p>
        </div>
      </FadeIn>

      <FadeIn delay={0.1}>
        <div className="mt-12 max-w-xl">
          <ContactForm />
        </div>
      </FadeIn>
    </div>
  );
}
