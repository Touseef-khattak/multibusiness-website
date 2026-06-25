'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import {
  emptyContactForm,
  validateContact,
  type ContactFormValues,
  type FieldErrors,
  type ValidationMessages,
} from '@/lib/contactForm';
import { Arrow, Check } from '@/components/site/icons';

const DIVISION_VALUES = ['medical', 'perfumes', 'construction', 'unsure'] as const;

// Dark "obsidian + champagne" restyle of the v1 contact form. Logic mirrors
// components/v1/ContactForm.tsx exactly (state machine, validation, POST).
export default function ContactForm() {
  const t = useTranslations('contact.form');
  const tv = useTranslations('contact.validation');
  const to = useTranslations('contact.divisionOptions');
  const locale = useLocale();

  const [values, setValues] = useState<ContactFormValues>(emptyContactForm);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>(
    'idle',
  );

  const messages: ValidationMessages = {
    nameRequired: tv('nameRequired'),
    emailRequired: tv('emailRequired'),
    emailInvalid: tv('emailInvalid'),
    phoneRequired: tv('phoneRequired'),
    phoneInvalid: tv('phoneInvalid'),
    divisionRequired: tv('divisionRequired'),
    messageRequired: tv('messageRequired'),
    messageShort: tv('messageShort'),
  };

  const update =
    (field: keyof ContactFormValues) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) => {
      setValues((v) => ({ ...v, [field]: e.target.value }));
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const found = validateContact(values, messages);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, locale }),
      });
      if (!res.ok) throw new Error('request failed');
      setStatus('success');
      setValues(emptyContactForm);
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-2xl border border-champagne-300/30 bg-obsidian-900/60 p-10 text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-champagne-300 text-2xl text-obsidian-950">
          <Check />
        </span>
        <p className="mt-6 font-display text-xl text-pearl">{t('success')}</p>
        <button
          onClick={() => setStatus('idle')}
          className="mt-6 text-sm font-semibold text-champagne-300 underline underline-offset-4 transition hover:text-champagne-200"
        >
          {t('submit')}
        </button>
      </div>
    );
  }

  const inputCls =
    'w-full rounded-lg border bg-obsidian-900 px-4 py-3 text-pearl outline-none transition placeholder:text-pearl-muted focus:border-champagne-300/60 focus:ring-2 focus:ring-champagne-300/15';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={t('name')} error={errors.name} required>
          <input
            type="text"
            value={values.name}
            onChange={update('name')}
            placeholder={t('namePlaceholder')}
            className={`${inputCls} ${errors.name ? 'border-red-400/70' : 'border-white/10'}`}
          />
        </Field>
        <Field label={t('email')} error={errors.email} required>
          <input
            type="email"
            dir="ltr"
            value={values.email}
            onChange={update('email')}
            placeholder={t('emailPlaceholder')}
            className={`${inputCls} text-start ${errors.email ? 'border-red-400/70' : 'border-white/10'}`}
          />
        </Field>
        <Field label={t('phone')} error={errors.phone} required>
          <input
            type="tel"
            dir="ltr"
            value={values.phone}
            onChange={update('phone')}
            placeholder={t('phonePlaceholder')}
            className={`${inputCls} text-start ${errors.phone ? 'border-red-400/70' : 'border-white/10'}`}
          />
        </Field>
        <Field label={t('company')} optional={t('optional')}>
          <input
            type="text"
            value={values.company}
            onChange={update('company')}
            placeholder={t('companyPlaceholder')}
            className={`${inputCls} border-white/10`}
          />
        </Field>
      </div>

      <Field label={t('division')} error={errors.division} required>
        <select
          value={values.division}
          onChange={update('division')}
          className={`${inputCls} ${errors.division ? 'border-red-400/70' : 'border-white/10'}`}
        >
          <option value="" className="bg-obsidian-900 text-pearl">
            {to('placeholder')}
          </option>
          {DIVISION_VALUES.map((v) => (
            <option key={v} value={v} className="bg-obsidian-900 text-pearl">
              {to(v)}
            </option>
          ))}
        </select>
      </Field>

      <Field label={t('message')} error={errors.message} required>
        <textarea
          rows={5}
          value={values.message}
          onChange={update('message')}
          placeholder={t('messagePlaceholder')}
          className={`${inputCls} resize-y ${errors.message ? 'border-red-400/70' : 'border-white/10'}`}
        />
      </Field>

      {status === 'error' && (
        <p className="rounded-lg border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {t('error')}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-champagne-300 px-8 py-4 text-sm font-semibold text-obsidian-950 transition hover:bg-champagne-200 disabled:opacity-60 sm:w-auto"
      >
        {status === 'sending' ? t('submitting') : t('submit')}
        {status !== 'sending' && <Arrow className="flip-rtl text-base" />}
      </button>
    </form>
  );
}

function Field({
  label,
  error,
  required,
  optional,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  optional?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-pearl-dim">
        {label}
        {required && <span className="text-champagne-300"> *</span>}
        {optional && (
          <span className="ms-1 text-xs font-normal text-pearl-muted">
            ({optional})
          </span>
        )}
      </span>
      {children}
      {error && (
        <span className="mt-1.5 block text-xs text-red-300">{error}</span>
      )}
    </label>
  );
}
