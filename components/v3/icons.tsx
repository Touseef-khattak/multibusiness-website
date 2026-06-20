import type { ReactElement, SVGProps } from 'react';
import type { DivisionKey } from '@/lib/divisions';

type IconProps = SVGProps<SVGSVGElement>;

/* ---- UI icons (stroke, inherit currentColor) ---- */
const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

export const ArrowIcon = (p: IconProps): ReactElement => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...base} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
export const MenuIcon = (p: IconProps): ReactElement => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...base} {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);
export const CloseIcon = (p: IconProps): ReactElement => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...base} {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);
export const GlobeIcon = (p: IconProps): ReactElement => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...base} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.5 2.6 2.5 15.4 0 18M12 3c-2.5 2.6-2.5 15.4 0 18" />
  </svg>
);
export const PhoneIcon = (p: IconProps): ReactElement => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...base} {...p}>
    <path d="M5 4h3l2 5-2 1c1 2 2 3 4 4l1-2 5 2v3c0 1-1 2-2 2A14 14 0 0 1 3 6c0-1 1-2 2-2Z" />
  </svg>
);
export const MailIcon = (p: IconProps): ReactElement => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...base} {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);
export const PinIcon = (p: IconProps): ReactElement => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...base} {...p}>
    <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);
export const ClockIcon = (p: IconProps): ReactElement => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...base} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);
export const CheckIcon = (p: IconProps): ReactElement => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...base} {...p}>
    <path d="m5 12 5 5 9-11" />
  </svg>
);
export const PlusIcon = (p: IconProps): ReactElement => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...base} {...p}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);
export const WhatsAppIcon = (p: IconProps): ReactElement => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" {...p}>
    <path d="M.5 23.5l1.6-5.9A11.4 11.4 0 1 1 12 23.4a11.4 11.4 0 0 1-5.5-1.4L.5 23.5Zm6.3-3.7.4.2a9.5 9.5 0 1 0-3.2-3.2l.2.4-1 3.6 3.6-1Zm11.4-5.3c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a7.7 7.7 0 0 1-3.8-3.3c-.1-.2 0-.4.1-.5l.4-.5c.1-.2.2-.3.3-.5 0-.2 0-.3 0-.4l-.8-1.9c-.2-.5-.4-.4-.5-.4h-.5c-.2 0-.4 0-.6.3-.2.2-.8.8-.8 2s.8 2.3.9 2.5c.1.2 1.7 2.6 4.1 3.6 1.5.7 2.1.7 2.9.6.4-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.3-.2Z" />
  </svg>
);

/* ---- Division illustrations (decorative line art) ---- */
function Medical(p: IconProps): ReactElement {
  return (
    <svg viewBox="0 0 64 64" width="1em" height="1em" {...base} strokeWidth={1.4} {...p}>
      <rect x="10" y="14" width="44" height="36" rx="4" />
      <path d="M32 24v16M24 32h16" />
      <path d="M10 22h44" />
    </svg>
  );
}
function Perfumes(p: IconProps): ReactElement {
  return (
    <svg viewBox="0 0 64 64" width="1em" height="1em" {...base} strokeWidth={1.4} {...p}>
      <path d="M26 10h12v6h-12z" />
      <path d="M28 16h8l4 6v26a4 4 0 0 1-4 4H28a4 4 0 0 1-4-4V22z" />
      <path d="M24 32h16" />
    </svg>
  );
}
function Construction(p: IconProps): ReactElement {
  return (
    <svg viewBox="0 0 64 64" width="1em" height="1em" {...base} strokeWidth={1.4} {...p}>
      <path d="M8 54h48M14 54V26l18-12 18 12v28" />
      <path d="M26 54V38h12v16M14 26h36" />
    </svg>
  );
}

const DIVISION_ICONS: Record<DivisionKey, (p: IconProps) => ReactElement> = {
  medical: Medical,
  perfumes: Perfumes,
  construction: Construction,
};

export function DivisionIcon({
  division,
  ...props
}: { division: DivisionKey } & IconProps): ReactElement {
  const Cmp = DIVISION_ICONS[division];
  return <Cmp {...props} />;
}
