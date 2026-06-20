'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import {
  emptyContactForm,
  validateContact,
  type ContactFormValues,
  type FieldErrors,
  type ValidationMessages,
} from '@/lib/contactForm';
import { ArrowIcon, CheckIcon } from './icons';

const DIVISION_VALUES = ['medical', 'perfumes', 'construction', 'unsure'] as const;

export default function ContactForm() {
  const t = useTranslations('contact.form');
  const tv = useTranslations('contact.validation');
  const to = useTranslations('contact.divisionOptions');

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
        body: JSON.stringify(values),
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
      <div className="rounded-3xl border border-gold-400/40 bg-white p-10 text-center shadow-sm">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gold-400 text-2xl text-navy-900">
          <CheckIcon />
        </span>
        <p className="mt-6 font-display text-xl font-bold text-navy-900">
          {t('success')}
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-6 text-sm font-semibold text-gold-700 underline"
        >
          {t('submit')}
        </button>
      </div>
    );
  }

  const inputCls =
    'w-full rounded-xl border bg-cream-50 px-4 py-3 text-navy-900 outline-none transition placeholder:text-navy-400 focus:border-gold-500 focus:ring-2 focus:ring-gold-400/30';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={t('name')} error={errors.name} required>
          <input
            type="text"
            value={values.name}
            onChange={update('name')}
            placeholder={t('namePlaceholder')}
            className={`${inputCls} ${errors.name ? 'border-red-500' : 'border-navy-900/15'}`}
          />
        </Field>
        <Field label={t('email')} error={errors.email} required>
          <input
            type="email"
            dir="ltr"
            value={values.email}
            onChange={update('email')}
            placeholder={t('emailPlaceholder')}
            className={`${inputCls} text-start ${errors.email ? 'border-red-500' : 'border-navy-900/15'}`}
          />
        </Field>
        <Field label={t('phone')} error={errors.phone} required>
          <input
            type="tel"
            dir="ltr"
            value={values.phone}
            onChange={update('phone')}
            placeholder={t('phonePlaceholder')}
            className={`${inputCls} text-start ${errors.phone ? 'border-red-500' : 'border-navy-900/15'}`}
          />
        </Field>
        <Field label={t('company')} optional={t('optional')}>
          <input
            type="text"
            value={values.company}
            onChange={update('company')}
            placeholder={t('companyPlaceholder')}
            className={`${inputCls} border-navy-900/15`}
          />
        </Field>
      </div>

      <Field label={t('division')} error={errors.division} required>
        <select
          value={values.division}
          onChange={update('division')}
          className={`${inputCls} ${errors.division ? 'border-red-500' : 'border-navy-900/15'}`}
        >
          <option value="">{to('placeholder')}</option>
          {DIVISION_VALUES.map((v) => (
            <option key={v} value={v}>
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
          className={`${inputCls} resize-y ${errors.message ? 'border-red-500' : 'border-navy-900/15'}`}
        />
      </Field>

      {status === 'error' && (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {t('error')}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-400 px-8 py-4 text-sm font-bold text-navy-900 transition hover:bg-gold-300 disabled:opacity-60 sm:w-auto"
      >
        {status === 'sending' ? t('submitting') : t('submit')}
        {status !== 'sending' && <ArrowIcon className="flip-rtl text-base" />}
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
      <span className="mb-2 block text-sm font-semibold text-navy-800">
        {label}
        {required && <span className="text-gold-600"> *</span>}
        {optional && (
          <span className="ms-1 text-xs font-normal text-navy-400">
            ({optional})
          </span>
        )}
      </span>
      {children}
      {error && <span className="mt-1.5 block text-xs text-red-600">{error}</span>}
    </label>
  );
}
