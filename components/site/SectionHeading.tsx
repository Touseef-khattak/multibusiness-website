import type { ReactNode } from 'react';
import Reveal from './Reveal';

interface Props {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  align?: 'start' | 'center';
  light?: boolean;
}

// Shared v4 section header. Champagne eyebrow + serif display title.
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'start',
  light = false,
}: Props) {
  const alignCls = align === 'center' ? 'text-center mx-auto items-center' : 'text-start items-start';
  return (
    <Reveal className={`flex max-w-3xl flex-col ${alignCls}`}>
      {eyebrow && (
        <span className="mb-4 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.3em] text-champagne-300">
          <span className="h-px w-8 bg-champagne-300/60" />
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-display text-3xl font-medium leading-[1.15] tracking-tight sm:text-4xl lg:text-5xl ${
          light ? 'text-obsidian-900' : 'text-pearl'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-5 max-w-2xl text-base leading-relaxed sm:text-lg ${
            light ? 'text-obsidian-600' : 'text-pearl-dim'
          }`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
