import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { Check, Pin } from '@/components/site/icons';
import SectionHeading from '@/components/site/SectionHeading';
import Reveal from '@/components/site/Reveal';

interface Props {
  accent: string;
  /** image per system, aligned with systems.items */
  images?: string[];
}

interface Coverage {
  title: string;
  body: string;
}

// Construction signature: a deep waterproofing-systems grid, an applications
// two-column list, and a coverage strip — modelled on a single-domain
// waterproofing specialist.
export default async function ConstructionSystems({ accent, images = [] }: Props) {
  const t = await getTranslations('site.services.construction');
  const tc = await getTranslations('site.services.common');
  const systemsSubtitle = t('systems.subtitle');
  const systems = t.raw('systems.items') as string[];
  const applications = t.raw('applications.items') as string[];
  const coverage = t.raw('coverage') as Coverage;

  return (
    <>
      {/* Systems */}
      <section className="bg-obsidian-950">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <SectionHeading eyebrow={tc('systemsTitle')} title={systemsSubtitle} />

          <div className="mt-14 grid gap-5 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
            {systems.map((system, i) => (
              <Reveal key={system} delay={(i % 4) * 0.06}>
                <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-colors hover:border-white/20">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    {images[i] ? (
                      <Image
                        src={images[i]}
                        alt={system}
                        fill
                        loading="lazy"
                        sizes="(max-width: 640px) 50vw, 25vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    ) : (
                      <div
                        className="h-full w-full"
                        style={{ background: `linear-gradient(135deg, ${accent}26, rgba(6,10,24,0.5))` }}
                      />
                    )}
                    <div
                      className="absolute inset-0"
                      style={{ background: 'linear-gradient(to top, rgba(6,10,24,0.7), transparent 70%)' }}
                      aria-hidden
                    />
                    <span
                      className="absolute top-3 font-display text-sm text-pearl ltr:right-3 rtl:left-3"
                      style={{ textShadow: '0 1px 4px rgba(0,0,0,0.6)' }}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="flex-1 p-6 font-display text-base font-medium leading-snug text-pearl">
                    {system}
                  </h3>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Applications */}
      <section className="bg-obsidian-900">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <SectionHeading eyebrow={tc('applicationsTitle')} title={t('tagline')} />

          <ul className="mt-14 grid gap-x-12 gap-y-px overflow-hidden rounded-3xl border border-pearl/10 bg-pearl/[0.05] sm:mt-16 sm:grid-cols-2 sm:gap-y-0">
            {applications.map((application, i) => (
              <Reveal as="li" key={application} delay={(i % 4) * 0.05}>
                <div className="flex items-center gap-4 bg-obsidian-950/40 px-6 py-5">
                  <span
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-base"
                    style={{ color: accent, backgroundColor: `${accent}1f` }}
                    aria-hidden
                  >
                    {i % 2 === 0 ? <Pin /> : <Check />}
                  </span>
                  <span className="text-base font-medium leading-snug text-pearl">
                    {application}
                  </span>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Coverage strip */}
      <section className="bg-obsidian-950">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <Reveal>
            <div
              className="relative flex flex-col items-start gap-6 overflow-hidden rounded-3xl border p-8 sm:flex-row sm:items-center sm:gap-10 sm:p-12"
              style={{
                borderColor: `${accent}40`,
                background: `linear-gradient(120deg, ${accent}1f, rgba(6,10,24,0.5))`,
              }}
            >
              <span
                className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl text-3xl"
                style={{ color: accent, backgroundColor: `${accent}26` }}
                aria-hidden
              >
                <Pin />
              </span>
              <div>
                <h3 className="font-display text-2xl font-medium leading-snug text-pearl sm:text-3xl">
                  {coverage.title}
                </h3>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-pearl-dim">
                  {coverage.body}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
