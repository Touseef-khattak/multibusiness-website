import { z } from 'zod';
import type { DivisionKey } from './divisions';

export type DivisionChoice = DivisionKey | 'unsure';

export interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  company: string;
  division: '' | DivisionChoice;
  message: string;
}

export const emptyContactForm: ContactFormValues = {
  name: '',
  email: '',
  phone: '',
  company: '',
  division: '',
  message: '',
};

/** Validation messages, supplied per-locale from the message catalog. */
export interface ValidationMessages {
  nameRequired: string;
  emailRequired: string;
  emailInvalid: string;
  phoneRequired: string;
  phoneInvalid: string;
  divisionRequired: string;
  messageRequired: string;
  messageShort: string;
}

// Lenient international phone check: digits, spaces, +, -, parentheses; 7–20 digits.
const phoneRegex = /^[+]?[()\d\s-]{7,20}$/;

/** Build a localized Zod schema for the contact form. */
export function buildContactSchema(m: ValidationMessages) {
  return z.object({
    name: z.string().trim().min(1, m.nameRequired),
    email: z
      .string()
      .trim()
      .min(1, m.emailRequired)
      .email(m.emailInvalid),
    phone: z
      .string()
      .trim()
      .min(1, m.phoneRequired)
      .regex(phoneRegex, m.phoneInvalid),
    company: z.string().trim().optional().default(''),
    division: z
      .union([
        z.literal('medical'),
        z.literal('perfumes'),
        z.literal('construction'),
        z.literal('unsure'),
      ])
      .refine((v) => Boolean(v), { message: m.divisionRequired }),
    message: z
      .string()
      .trim()
      .min(1, m.messageRequired)
      .min(10, m.messageShort),
  });
}

export type ContactSchema = ReturnType<typeof buildContactSchema>;
export type FieldErrors = Partial<Record<keyof ContactFormValues, string>>;

/** Validate values, returning a map of field -> first error message. */
export function validateContact(
  values: ContactFormValues,
  m: ValidationMessages,
): FieldErrors {
  const result = buildContactSchema(m).safeParse(values);
  if (result.success) return {};
  const errors: FieldErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as keyof ContactFormValues;
    if (field && !errors[field]) errors[field] = issue.message;
  }
  return errors;
}
