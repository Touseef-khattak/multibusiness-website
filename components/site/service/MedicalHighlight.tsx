import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { Check, Shield } from '@/components/site/icons';
import Reveal from '@/components/site/Reveal';

interface Props {
  accent: string;
  image?: string | null;
}

interface Highlight {
  title: string;
  body: string;
  points: string[];
}

// Medical signature: a standout accent panel framing the after-sales /
// maintenance promise — the differentiator for the healthcare division.
export default async function MedicalHighlight({ accent, image }: Props) {
  const t = await getTranslations('site.services.medical');
  const tc = await getTranslations('site.services.common');
  const h = t.raw('highlight') as Highlight;

  return (
    <section className="bg-obsidian-950">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <div
            className="relative overflow-hidden rounded-3xl border p-8 sm:p-12 lg:p-16"
            style={{
              borderColor: `${accent}40`,
              background: `linear-gradient(135deg, ${accent}1f, rgba(6,10,24,0.6))`,
            }}
          >
            <div
              className="pointer-events-none absolute -top-28 h-72 w-72 rounded-full opacity-50 blur-3xl ltr:-right-20 rtl:-left-20"
              style={{ backgroundColor: `${accent}33` }}
              aria-hidden
            />

            <div className="relative grid gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-6">
                <span
                  className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.3em]"
                  style={{ color: accent }}
                >
                  <span
                    className="h-px w-8"
                    style={{ backgroundColor: `${accent}99` }}
                  />
                  {tc('whyTitle')}
                </span>
                <h2 className="mt-5 font-display text-3xl font-medium leading-[1.15] tracking-tight text-pearl sm:text-4xl">
                  {h.title}
                </h2>
                <p className="mt-6 max-w-md text-base leading-relaxed text-pearl-dim sm:text-lg">
                  {h.body}
                </p>
                {image ? (
                  <div
                    className="relative mt-10 aspect-[16/10] overflow-hidden rounded-2xl border"
                    style={{
                      borderColor: `${accent}40`,
                      background: `radial-gradient(120% 120% at 50% 0%, ${accent}1f, rgba(6,10,24,0.6))`,
                    }}
                  >
                    <Image
                      src={image}
                      alt=""
                      fill
                      loading="lazy"
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      className="object-contain p-6"
                    />
                  </div>
                ) : (
                  <span
                    className="mt-10 inline-grid h-16 w-16 place-items-center rounded-2xl text-3xl"
                    style={{ color: accent, backgroundColor: `${accent}1f` }}
                    aria-hidden
                  >
                    <Shield />
                  </span>
                )}
              </div>

              <ul className="grid gap-4 self-center lg:col-span-6">
                {h.points.map((point, i) => (
                  <Reveal as="li" key={point} delay={i * 0.06}>
                    <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                      <span
                        className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-base"
                        style={{ color: accent, backgroundColor: `${accent}1f` }}
                        aria-hidden
                      >
                        <Check />
                      </span>
                      <span className="text-base font-medium leading-snug text-pearl">
                        {point}
                      </span>
                    </div>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
