import type { ReactElement, SVGProps } from 'react';
import type { DivisionKey } from '@/lib/divisions';

type IconProps = SVGProps<SVGSVGElement>;

const s = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

export const Arrow = (p: IconProps) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...s} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
export const ArrowUpRight = (p: IconProps) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...s} {...p}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);
export const Menu = (p: IconProps) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...s} {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);
export const Close = (p: IconProps) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...s} {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);
export const Globe = (p: IconProps) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...s} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.5 2.6 2.5 15.4 0 18M12 3c-2.5 2.6-2.5 15.4 0 18" />
  </svg>
);
export const Phone = (p: IconProps) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...s} {...p}>
    <path d="M5 4h3l2 5-2 1c1 2 2 3 4 4l1-2 5 2v3c0 1-1 2-2 2A14 14 0 0 1 3 6c0-1 1-2 2-2Z" />
  </svg>
);
export const Mail = (p: IconProps) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...s} {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);
export const Pin = (p: IconProps) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...s} {...p}>
    <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);
export const Clock = (p: IconProps) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...s} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);
export const Check = (p: IconProps) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...s} {...p}>
    <path d="m5 12 5 5 9-11" />
  </svg>
);
export const ChevronDown = (p: IconProps) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...s} {...p}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);
export const Plus = (p: IconProps) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...s} {...p}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);
export const Minus = (p: IconProps) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...s} {...p}>
    <path d="M5 12h14" />
  </svg>
);
export const Star = (p: IconProps) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" {...p}>
    <path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.8 5.9 21.4l1.4-6.8L2.2 9.9l6.9-.8z" />
  </svg>
);
export const Shield = (p: IconProps) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...s} {...p}>
    <path d="M12 3l7 3v5c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);
export const Sparkle = (p: IconProps) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...s} {...p}>
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2" />
  </svg>
);
export const Quote = (p: IconProps) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" {...p}>
    <path d="M7 7c-2.2 0-4 1.8-4 4s1.8 4 4 4c0 2-1 3-3 3v2c4 0 6-3 6-7V9a2 2 0 0 0-2-2zm10 0c-2.2 0-4 1.8-4 4s1.8 4 4 4c0 2-1 3-3 3v2c4 0 6-3 6-7V9a2 2 0 0 0-2-2z" />
  </svg>
);
export const WhatsApp = (p: IconProps) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" {...p}>
    <path d="M.5 23.5l1.6-5.9A11.4 11.4 0 1 1 12 23.4a11.4 11.4 0 0 1-5.5-1.4L.5 23.5Zm6.3-3.7.4.2a9.5 9.5 0 1 0-3.2-3.2l.2.4-1 3.6 3.6-1Zm11.4-5.3c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a7.7 7.7 0 0 1-3.8-3.3c-.1-.2 0-.4.1-.5l.4-.5c.1-.2.2-.3.3-.5 0-.2 0-.3 0-.4l-.8-1.9c-.2-.5-.4-.4-.5-.4h-.5c-.2 0-.4 0-.6.3-.2.2-.8.8-.8 2s.8 2.3.9 2.5c.1.2 1.7 2.6 4.1 3.6 1.5.7 2.1.7 2.9.6.4-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.3-.2Z" />
  </svg>
);
export const Chat = (p: IconProps) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...s} {...p}>
    <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l.9-5.4A8 8 0 1 1 21 12Z" />
    <path d="M8.5 12h.01M12 12h.01M15.5 12h.01" />
  </svg>
);

/* ---- Division illustrations ---- */
function Medical(p: IconProps) {
  return (
    <svg viewBox="0 0 48 48" width="1em" height="1em" {...s} strokeWidth={1.3} {...p}>
      <rect x="7" y="11" width="34" height="28" rx="3" />
      <path d="M7 18h34" />
      <path d="M24 24v9M19.5 28.5h9" />
    </svg>
  );
}
function Perfumes(p: IconProps) {
  return (
    <svg viewBox="0 0 48 48" width="1em" height="1em" {...s} strokeWidth={1.3} {...p}>
      <path d="M20 7h8v5h-8z" />
      <path d="M21 12h6l3 5v20a3 3 0 0 1-3 3H21a3 3 0 0 1-3-3V17z" />
      <path d="M18 25h12" />
    </svg>
  );
}
function Construction(p: IconProps) {
  return (
    <svg viewBox="0 0 48 48" width="1em" height="1em" {...s} strokeWidth={1.3} {...p}>
      <path d="M6 40h36M11 40V20l13-9 13 9v20" />
      <path d="M19 40V29h10v11M11 20h26" />
    </svg>
  );
}

const MAP: Record<DivisionKey, (p: IconProps) => ReactElement> = {
  medical: Medical,
  perfumes: Perfumes,
  construction: Construction,
};

export function DivisionIcon({
  division,
  ...rest
}: { division: DivisionKey } & IconProps) {
  const Cmp = MAP[division];
  return <Cmp {...rest} />;
}

// Accent color tokens per division (kept subtle within obsidian+champagne).
export const DIVISION_ACCENT: Record<DivisionKey, string> = {
  medical: '#5bb8b0',
  perfumes: '#cf9a87',
  construction: '#d9a05b',
};
