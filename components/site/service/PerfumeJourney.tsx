import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import SectionHeading from '@/components/site/SectionHeading';
import Reveal from '@/components/site/Reveal';

interface Props {
  accent: string;
  image?: string | null;
}

interface Step {
  no: string;
  title: string;
  body: string;
}

// Perfumes signature: a luxurious concept-to-shelf journey rendered as four
// large numbered steps on a soft accent-lit stage.
export default async function PerfumeJourney({ accent, image }: Props) {
  const t = await getTranslations('site.services.perfumes');
  const subtitle = t('journey.subtitle');
  const steps = t.raw('journey.steps') as Step[];

  return (
    <section className="relative overflow-hidden bg-obsidian-900">
      <div
        className="pointer-events-none absolute -top-32 start-1/2 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full opacity-40 blur-3xl rtl:translate-x-1/2"
        style={{ backgroundColor: `${accent}26` }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading eyebrow={subtitle} title={t('tagline')} />

        <div
          className={`mt-16 grid gap-8 sm:mt-20 ${
            image ? 'lg:grid-cols-5 lg:items-stretch' : ''
          }`}
        >
          {image && (
            <Reveal className="lg:col-span-2">
              <div className="relative h-full min-h-[24rem] overflow-hidden rounded-3xl border border-pearl/10">
                <Image
                  src={image}
                  alt=""
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/50 to-transparent" />
              </div>
            </Reveal>
          )}
          <ol
            className={`grid gap-px overflow-hidden rounded-3xl border border-pearl/10 bg-pearl/[0.05] sm:grid-cols-2 ${
              image ? 'lg:col-span-3' : 'lg:grid-cols-4'
            }`}
          >
            {steps.map((step, i) => (
            <Reveal as="li" key={step.no} delay={i * 0.08} className="h-full">
              <div className="group relative flex h-full flex-col gap-5 bg-obsidian-950/50 p-8 transition-colors hover:bg-obsidian-950/20">
                <span
                  className="font-display text-5xl font-medium leading-none sm:text-6xl"
                  style={{ color: `${accent}cc` }}
                >
                  {step.no}
                </span>
                <span
                  className="h-px w-10 transition-all duration-500 group-hover:w-16"
                  style={{ backgroundColor: accent }}
                  aria-hidden
                />
                <h3 className="font-display text-xl font-medium leading-snug text-pearl">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-pearl-dim">
                  {step.body}
                </p>
              </div>
            </Reveal>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
