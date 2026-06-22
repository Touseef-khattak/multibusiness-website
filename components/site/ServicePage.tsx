import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { DIVISIONS, type DivisionKey } from '@/lib/divisions';
import { whatsappLink } from '@/lib/config';
import {
  DivisionIcon,
  DIVISION_ACCENT,
  Arrow,
  ArrowUpRight,
  Check,
  Shield,
  Sparkle,
} from '@/components/site/icons';
import SectionHeading from '@/components/site/SectionHeading';
import Reveal from '@/components/site/Reveal';
import CountUp from '@/components/site/CountUp';
import MedicalHighlight from '@/components/site/service/MedicalHighlight';
import PerfumeJourney from '@/components/site/service/PerfumeJourney';
import ConstructionSystems from '@/components/site/service/ConstructionSystems';

type Capability = { title: string; body: string };
type Stat = { value: string; label?: string };
type ProcessStep = { no: string; title: string; body: string };
type ProjectItem = {
  title: string;
  division: DivisionKey;
  category: string;
  location: string;
  year: string;
  summary: string;
};

// A rotating icon set so capability cards feel hand-built rather than repeated.
// `null` slots render the division illustration itself.
type SimpleIcon = typeof Shield;
const CAP_ICONS: (SimpleIcon | null)[] = [null, Shield, Sparkle, Check, null, Shield];

// The flagship deep service page. One shared, richly-sectioned server component
// that branches per division for its signature middle sections while keeping a
// single coherent layout, the page's own accent, and one <h1>.
export default async function ServicePage({
  division,
}: {
  division: DivisionKey;
}) {
  const accent = DIVISION_ACCENT[division];
  const t = await getTranslations(`site.services.${division}`);
  const tc = await getTranslations('site.services.common');
  const tDiv = await getTranslations('divisions');
  const tProc = await getTranslations('site.process');
  const tProj = await getTranslations('site.projects');

  const meta = DIVISIONS.find((d) => d.key === division)!;
  const others = DIVISIONS.filter((d) => d.key !== division);

  const capabilities = t.raw('capabilities') as Capability[];
  const stats = t.raw('stats') as Stat[];
  const segments =
    division === 'construction'
      ? []
      : (t.raw('segments.items') as string[]);

  // Process: construction has its own 4 steps; medical & perfumes reuse the
  // global "how we work" flow for a coherent close.
  const processSteps =
    division === 'construction'
      ? (t.raw('process.steps') as ProcessStep[])
      : (tProc.raw('steps') as ProcessStep[]);
  const processEyebrow =
    division === 'construction' ? tc('processTitle') : tProc('eyebrow');
  const processTitle =
    division === 'construction' ? tc('processTitle') : tProc('title');

  const allProjects = tProj.raw('items') as ProjectItem[];
  const related = allProjects.filter((p) => p.division === division).slice(0, 2);

  const ctaLabel = t('cta');
  const prefill = `${tDiv(`${division}.name`)} — ${ctaLabel}`;

  return (
    <main className="bg-obsidian-950">
      {/* 1 — Hero */}
      <section className="relative isolate overflow-hidden bg-obsidian-950 pb-20 pt-32 sm:pb-28 sm:pt-44">
        <div className="absolute inset-0 -z-10" aria-hidden>
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian-900 via-obsidian-950 to-obsidian-950" />
          <div
            className="absolute -top-32 start-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full opacity-60 blur-3xl rtl:translate-x-1/2"
            style={{ backgroundColor: `${accent}26` }}
          />
          <div
            className="pointer-events-none absolute bottom-[-6rem] text-[26rem] leading-none opacity-[0.05] ltr:right-[-4rem] rtl:left-[-4rem]"
            style={{ color: accent }}
          >
            <DivisionIcon division={division} />
          </div>
        </div>

        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <Reveal>
            <Link
              href="/#divisions"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-pearl-muted transition hover:text-champagne-200"
            >
              <Arrow className="flip-rtl rotate-180 text-sm" />
              {tc('backToServices')}
            </Link>
          </Reveal>

          <Reveal delay={0.08}>
            <span
              className="mt-8 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.3em]"
              style={{ color: accent }}
            >
              <span className="h-px w-8" style={{ backgroundColor: `${accent}99` }} />
              {t('eyebrow')}
            </span>
          </Reveal>

          <Reveal delay={0.14}>
            <h1 className="mt-6 max-w-4xl font-display text-4xl font-medium leading-[1.05] tracking-tight text-pearl sm:text-6xl lg:text-7xl">
              {t('heroTitle')}
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-pearl-dim sm:text-lg">
              {t('heroIntro')}
            </p>
          </Reveal>

          <Reveal delay={0.28}>
            <Link
              href="/contact"
              className="group mt-10 inline-flex items-center justify-center gap-2 rounded-full bg-champagne-300 px-8 py-4 text-sm font-semibold text-obsidian-950 transition hover:bg-champagne-200"
            >
              {ctaLabel}
              <Arrow className="flip-rtl text-base transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 2 — Lead / overview */}
      <section className="border-t border-white/[0.06] bg-obsidian-900">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Reveal>
                <span
                  className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.3em]"
                  style={{ color: accent }}
                >
                  <span
                    className="h-px w-8"
                    style={{ backgroundColor: `${accent}99` }}
                  />
                  {tc('overview')}
                </span>
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <Reveal delay={0.1}>
                <p className="font-display text-2xl font-medium leading-[1.4] tracking-tight text-pearl sm:text-3xl lg:text-[2.1rem]">
                  {t('lead')}
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3 — Capabilities */}
      <section className="bg-obsidian-950">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <SectionHeading eyebrow={tc('capabilitiesTitle')} title={t('tagline')} />

          <div
            className={`mt-14 grid gap-5 sm:mt-16 sm:grid-cols-2 ${
              capabilities.length > 4 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
            }`}
          >
            {capabilities.map((cap, i) => {
              const Icon = CAP_ICONS[i % CAP_ICONS.length];
              return (
                <Reveal key={cap.title} delay={(i % 3) * 0.07}>
                  <div className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition-colors hover:border-white/20">
                    <span
                      className="grid h-12 w-12 place-items-center rounded-xl text-2xl"
                      style={{ color: accent, backgroundColor: `${accent}1f` }}
                      aria-hidden
                    >
                      {Icon === null ? (
                        <DivisionIcon division={division} />
                      ) : (
                        <Icon />
                      )}
                    </span>
                    <h3 className="mt-6 font-display text-lg font-medium leading-snug text-pearl">
                      {cap.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-pearl-dim">
                      {cap.body}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4 — Division-specific signature section */}
      {division === 'medical' && <MedicalHighlight accent={accent} />}
      {division === 'perfumes' && <PerfumeJourney accent={accent} />}
      {division === 'construction' && <ConstructionSystems accent={accent} />}

      {/* 5 — Process */}
      <section className="border-t border-white/[0.06] bg-obsidian-900">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <SectionHeading eyebrow={processEyebrow} title={processTitle} />

          <ol className="mt-14 grid gap-5 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <Reveal as="li" key={step.no} delay={i * 0.07} className="h-full">
                <div className="relative flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-7">
                  <span
                    className="font-display text-4xl font-medium leading-none"
                    style={{ color: `${accent}b3` }}
                  >
                    {step.no}
                  </span>
                  <h3 className="mt-5 font-display text-lg font-medium leading-snug text-pearl">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-pearl-dim">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 6 — Segments (medical & perfumes) */}
      {segments.length > 0 && (
        <section className="bg-obsidian-950">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <SectionHeading eyebrow={tc('segmentsTitle')} title={t('tagline')} />
            <div className="mt-12 flex flex-wrap gap-3 sm:mt-14">
              {segments.map((segment, i) => (
                <Reveal as="span" key={segment} delay={(i % 6) * 0.05}>
                  <span
                    className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-pearl transition-colors hover:border-white/20"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: accent }}
                      aria-hidden
                    />
                    {segment}
                  </span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7 — Stats */}
      <section className="border-y border-white/[0.06] bg-obsidian-900">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <Reveal>
            <span
              className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.3em]"
              style={{ color: accent }}
            >
              <span className="h-px w-8" style={{ backgroundColor: `${accent}99` }} />
              {tc('statsTitle')}
            </span>
          </Reveal>

          <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-pearl/10 bg-pearl/[0.05] sm:grid-cols-3">
            {stats.map((stat, i) => (
              <Reveal key={stat.label ?? i} delay={i * 0.1} className="h-full">
                <div className="flex h-full flex-col gap-3 bg-obsidian-950/50 p-8 sm:p-10">
                  <CountUp
                    value={stat.value}
                    className="font-display text-5xl font-medium leading-none sm:text-6xl"
                  />
                  <span className="text-sm leading-relaxed text-pearl-dim">
                    {stat.label}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8 — Related projects */}
      {related.length > 0 && (
        <section className="bg-obsidian-950">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <SectionHeading eyebrow={tc('relatedTitle')} title={tProj('title')} />

            <div className="mt-14 grid gap-6 sm:mt-16 sm:grid-cols-2">
              {related.map((project, i) => (
                <Reveal key={project.title} delay={i * 0.1}>
                  <Link
                    href="/projects"
                    className="group block h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition-colors hover:border-white/20"
                  >
                    <div
                      className="relative flex aspect-[16/7] items-center justify-center"
                      style={{
                        background: `linear-gradient(135deg, ${accent}26, rgba(0,0,0,0.4))`,
                      }}
                    >
                      <span
                        className="text-[5rem] transition-transform duration-500 group-hover:scale-105"
                        style={{ color: accent }}
                        aria-hidden
                      >
                        <DivisionIcon division={project.division} />
                      </span>
                      <ArrowUpRight className="absolute top-5 text-lg text-pearl-muted transition group-hover:text-champagne-300 ltr:right-5 rtl:left-5" />
                    </div>
                    <div className="p-7">
                      <p
                        className="text-xs font-semibold uppercase tracking-[0.2em]"
                        style={{ color: accent }}
                      >
                        {project.category}
                      </p>
                      <h3 className="mt-3 font-display text-xl font-medium leading-snug text-pearl">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-xs font-medium uppercase tracking-[0.15em] text-pearl-muted">
                        {project.location} · {project.year}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-pearl-dim">
                        {project.summary}
                      </p>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 9 — Other divisions */}
      <section className="border-t border-white/[0.06] bg-obsidian-900">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <SectionHeading eyebrow={tc('exploreOther')} title={tDiv(`${meta.key}.name`)} />
          <div className="mt-12 grid gap-6 sm:mt-14 sm:grid-cols-2">
            {others.map((d, i) => {
              const oAccent = DIVISION_ACCENT[d.key];
              return (
                <Reveal key={d.key} delay={i * 0.08}>
                  <Link
                    href={`/services/${d.slug}`}
                    className="group flex items-center gap-5 rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-white/20 sm:p-7"
                  >
                    <span
                      className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-2xl"
                      style={{ color: oAccent, backgroundColor: `${oAccent}1f` }}
                      aria-hidden
                    >
                      <DivisionIcon division={d.key} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-base font-medium text-pearl">
                        {tDiv(`${d.key}.name`)}
                      </p>
                      <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-pearl-dim">
                        {tDiv(`${d.key}.short`)}
                      </p>
                    </div>
                    <Arrow className="flip-rtl shrink-0 text-lg text-pearl-muted transition-transform group-hover:translate-x-1" />
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10 — CTA band */}
      <section className="relative overflow-hidden bg-obsidian-950">
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background: `radial-gradient(60% 120% at 50% 0%, ${accent}26, transparent 70%)`,
          }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-4xl px-5 py-24 text-center sm:px-8 sm:py-32">
          <Reveal>
            <span
              className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.3em]"
              style={{ color: accent }}
            >
              {tc('ctaHeading')}
            </span>
            <h2 className="mx-auto mt-6 max-w-2xl font-display text-3xl font-medium leading-[1.15] tracking-tight text-pearl sm:text-5xl">
              {ctaLabel}
            </h2>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-champagne-300 px-8 py-4 text-sm font-semibold text-obsidian-950 transition hover:bg-champagne-200"
              >
                {tc('requestQuote')}
                <Arrow className="flip-rtl text-base transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={whatsappLink(prefill)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-pearl/20 px-8 py-4 text-sm font-semibold text-pearl transition hover:border-champagne-300/60 hover:text-champagne-200"
              >
                WhatsApp
                <ArrowUpRight className="text-base" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
