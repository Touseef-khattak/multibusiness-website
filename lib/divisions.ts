// Generic, non-visual division metadata shared across variants.
// Each variant renders these keys with its own components & styling.

export type DivisionKey = 'medical' | 'perfumes' | 'construction';

export interface DivisionMeta {
  key: DivisionKey;
  /** route slug under /vN/services/<slug> */
  slug: string;
  /** message namespaces */
  nameKey: string; // divisions.<key>.name
  shortKey: string; // divisions.<key>.short
  index: string; // "01" | "02" | "03"
}

export const DIVISIONS: DivisionMeta[] = [
  {
    key: 'medical',
    slug: 'medical',
    nameKey: 'divisions.medical.name',
    shortKey: 'divisions.medical.short',
    index: '01',
  },
  {
    key: 'perfumes',
    slug: 'perfumes',
    nameKey: 'divisions.perfumes.name',
    shortKey: 'divisions.perfumes.short',
    index: '02',
  },
  {
    key: 'construction',
    slug: 'construction',
    nameKey: 'divisions.construction.name',
    shortKey: 'divisions.construction.short',
    index: '03',
  },
];
