import type { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { DIVISIONS } from '@/lib/divisions';
import Reveal from '@/components/site/Reveal';
import SectionHeading from '@/components/site/SectionHeading';
import CountUp from '@/components/site/CountUp';
import {
  DivisionIcon,
  DIVISION_ACCENT,
  Arrow,
  ArrowUpRight,
  Check,
  Quote,
  Shield,
  Star,
  Sparkle,
} from '@/components/site/icons';

interface StatItem {
  value: string;
  suffix: string;
  label: string;
}
interface ValueItem {
  title: string;
  body: string;
}

const VALUE_ICONS = [Shield, Star, Sparkle, Check] as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'site.about' });
  return { title: t('metaTitle'), description: t('metaDescription') };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('site.about');
  const tStats = await getTranslations('site.stats');
  const tCta = await getTranslations('site.cta');
  const tDiv = await getTranslations('divisions');
  const tDivV4 = await getTranslations('site.divisions');

  const story = t.raw('story') as string[];
  const values = t.raw('values') as ValueItem[];
  const advantage = t.raw('advantage') as string[];
  const stats = tStats.raw('items') as StatItem[];

  return (
    <main>
      {/* 1. Hero */}
      <section className="relative overflow-hidden border-b border-white/5 pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(80% 60% at 50% -10%, rgba(223,187,94,0.12) 0%, transparent 60%)',
          }}
        />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <span className="mb-5 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.3em] text-champagne-300">
              <span className="h-px w-8 bg-champagne-300/60" />
              {t('eyebrow')}
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="max-w-4xl font-display text-4xl font-medium leading-[1.1] tracking-tight text-pearl sm:text-6xl">
              {t('title')}
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-pearl-dim sm:text-lg">
              {t('lead')}
            </p>
          </Reveal>
        </div>
      </section>

      {/* 2. Story + stat band */}
      <section className="border-b border-white/5 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-6 lg:col-span-7">
            {story.map((p, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <p
                  className={`leading-relaxed text-pearl-dim ${
                    i === 0
                      ? 'font-display text-xl text-pearl sm:text-2xl'
                      : 'text-base sm:text-lg'
                  }`}
                >
                  {p}
                </p>
              </Reveal>
            ))}
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                {stats.map((s) => (
                  <div key={s.label} className="bg-obsidian-900/70 p-7">
                    <p className="font-display text-3xl font-medium text-champagne-300 sm:text-4xl">
                      <CountUp value={s.value} suffix={s.suffix} />
                    </p>
                    <p className="mt-2 text-sm leading-snug text-pearl-muted">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs uppercase tracking-[0.2em] text-pearl-muted">
                {tStats('sinceLabel')}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Mission & Vision */}
      <section className="border-b border-white/5 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            {(['mission', 'vision'] as const).map((k, i) => (
              <Reveal key={k} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-white/10 bg-obsidian-900/50 p-9">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-champagne-300">
                    {t(`${k}.label`)}
                  </p>
                  <p className="mt-5 font-display text-xl leading-relaxed text-pearl sm:text-2xl">
                    {t(`${k}.body`)}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Values */}
      <section className="border-b border-white/5 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading title={t('valuesTitle')} />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => {
              const Icon = VALUE_ICONS[i % VALUE_ICONS.length];
              return (
                <Reveal key={v.title} delay={(i % 4) * 0.07}>
                  <div className="h-full rounded-2xl border border-white/10 bg-obsidian-900/50 p-7">
                    <span className="grid h-12 w-12 place-items-center rounded-xl border border-champagne-300/25 bg-champagne-300/10 text-2xl text-champagne-300">
                      <Icon />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-medium text-pearl">
                      {v.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-pearl-dim">
                      {v.body}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. What makes us different */}
      <section className="border-b border-white/5 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow={t('eyebrow')} title={t('advantageTitle')} />
          </div>
          <div className="lg:col-span-7">
            <ul className="grid gap-4 sm:grid-cols-2">
              {advantage.map((a, i) => (
                <Reveal key={i} as="li" delay={(i % 2) * 0.06}>
                  <div className="flex h-full items-start gap-4 rounded-2xl border border-white/10 bg-obsidian-900/50 p-6">
                    <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-champagne-300 text-sm text-obsidian-950">
                      <Check />
                    </span>
                    <p className="text-base leading-relaxed text-pearl-dim">
                      {a}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 6. Leadership quote */}
      <section className="border-b border-white/5 py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <Reveal>
            <figure className="relative rounded-3xl border border-white/10 bg-obsidian-900/50 p-9 text-center sm:p-14">
              <Quote className="mx-auto text-4xl text-champagne-300/70" />
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.3em] text-champagne-300">
                {t('leadership.label')}
              </p>
              <blockquote className="mt-6 font-display text-xl leading-relaxed text-pearl sm:text-2xl">
                {t('leadership.quote')}
              </blockquote>
              <figcaption className="mt-8">
                <p className="font-display text-base font-medium text-pearl">
                  {t('leadership.name')}
                </p>
                <p className="mt-1 text-sm text-pearl-muted">
                  {t('leadership.role')}
                </p>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* 7. Divisions recap */}
      <section className="border-b border-white/5 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow={tDivV4('eyebrow')}
            title={tDivV4('title')}
            subtitle={tDivV4('subtitle')}
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {DIVISIONS.map((d, i) => {
              const accent = DIVISION_ACCENT[d.key];
              return (
                <Reveal key={d.key} delay={i * 0.08}>
                  <Link
                    href={`/services/${d.slug}`}
                    className="group flex h-full flex-col rounded-2xl border border-white/10 bg-obsidian-900/50 p-7 transition hover:border-white/20"
                  >
                    <span
                      className="grid h-14 w-14 place-items-center rounded-xl border text-3xl"
                      style={{
                        color: accent,
                        borderColor: `${accent}44`,
                        backgroundColor: `${accent}14`,
                      }}
                    >
                      <DivisionIcon division={d.key} />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-medium text-pearl">
                      {tDiv(`${d.key}.name`)}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-pearl-dim">
                      {tDivV4(`items.${d.key}.tagline`)}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-champagne-300">
                      {tDivV4('explore')}
                      <ArrowUpRight className="flip-rtl text-base transition group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. CTA band */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div
              className="relative overflow-hidden rounded-3xl border border-champagne-300/20 px-7 py-14 text-center sm:px-14 sm:py-20"
              style={{
                background:
                  'radial-gradient(90% 120% at 50% 0%, rgba(223,187,94,0.16) 0%, transparent 60%), #0b1124',
              }}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-champagne-300">
                {tCta('eyebrow')}
              </p>
              <h2 className="mx-auto mt-5 max-w-2xl font-display text-3xl font-medium leading-tight text-pearl sm:text-4xl">
                {tCta('title')}
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-pearl-dim">
                {tCta('body')}
              </p>
              <Link
                href="/contact"
                className="mt-9 inline-flex items-center gap-2 rounded-full bg-champagne-300 px-8 py-4 text-sm font-semibold text-obsidian-950 transition hover:bg-champagne-200"
              >
                {tCta('primary')}
                <Arrow className="flip-rtl text-base" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
