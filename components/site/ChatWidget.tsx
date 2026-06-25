'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { AnimatePresence, motion } from 'framer-motion';
import { whatsappLink } from '@/lib/config';
import { WhatsApp, Chat, Close, Arrow } from './icons';

// Floating "live chat" launcher: greets, offers WhatsApp, or sends a quick
// message to the placeholder /api/contact endpoint. No real backend needed.
export default function ChatWidget() {
  const t = useTranslations('site.chat');
  const tw = useTranslations('whatsapp');
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (!message.trim()) return;
    const trimmedEmail = email.trim();
    // Email is optional, but if provided it must be valid so admins can reply.
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError(t('emailInvalid'));
      return;
    }
    setError('');
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name || 'Chat visitor',
          email: trimmedEmail || 'chat@widget.local',
          phone: 'n/a',
          division: 'unsure',
          message,
          source: 'chat-widget',
          locale,
        }),
      });
    } catch {
      /* placeholder endpoint; ignore */
    }
    setSent(true);
  }

  return (
    <div className="fixed bottom-5 end-5 z-[60] flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="w-[20rem] overflow-hidden rounded-2xl border border-champagne-300/20 bg-obsidian-850 shadow-2xl shadow-black/50 sm:w-[22rem]"
          >
            {/* header */}
            <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-obsidian-800 px-5 py-4">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-champagne-300/15 text-champagne-300">
                  <Chat className="text-lg" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-pearl">{t('title')}</p>
                  <p className="text-[0.7rem] text-champagne-300/80">{t('subtitle')}</p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label={t('close')}
                className="text-pearl-muted transition hover:text-pearl"
              >
                <Close className="text-lg" />
              </button>
            </div>

            {/* body */}
            <div className="space-y-4 px-5 py-5">
              <div className="rounded-2xl rounded-ss-sm bg-obsidian-700 px-4 py-3 text-sm leading-relaxed text-pearl-dim">
                {t('greeting')}
              </div>

              <a
                href={whatsappLink(tw('prefill'))}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white transition hover:brightness-105"
              >
                <WhatsApp className="text-lg" />
                {t('whatsappOption')}
              </a>

              {!sent ? (
                <form onSubmit={send} className="space-y-2.5">
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t('namePlaceholder')}
                    className="w-full rounded-lg border border-white/10 bg-obsidian-900 px-3.5 py-2.5 text-sm text-pearl outline-none placeholder:text-pearl-muted focus:border-champagne-300/50"
                  />
                  <input
                    type="email"
                    dir="ltr"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder={t('emailPlaceholder')}
                    className={`w-full rounded-lg border bg-obsidian-900 px-3.5 py-2.5 text-start text-sm text-pearl outline-none placeholder:text-pearl-muted focus:border-champagne-300/50 ${
                      error ? 'border-red-500/70' : 'border-white/10'
                    }`}
                  />
                  {error && (
                    <p className="text-xs text-red-400">{error}</p>
                  )}
                  <div className="flex items-end gap-2">
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t('messagePlaceholder')}
                      rows={2}
                      className="w-full resize-none rounded-lg border border-white/10 bg-obsidian-900 px-3.5 py-2.5 text-sm text-pearl outline-none placeholder:text-pearl-muted focus:border-champagne-300/50"
                    />
                    <button
                      type="submit"
                      aria-label={t('send')}
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-champagne-300 text-obsidian-900 transition hover:bg-champagne-200"
                    >
                      <Arrow className="flip-rtl text-lg" />
                    </button>
                  </div>
                </form>
              ) : (
                <p className="rounded-lg bg-champagne-300/10 px-4 py-3 text-sm text-champagne-200">
                  {t('sent')}
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={t('launch')}
        className="group grid h-14 w-14 place-items-center rounded-full bg-champagne-300 text-obsidian-900 shadow-xl shadow-black/40 transition hover:scale-105"
      >
        {open ? <Close className="text-2xl" /> : <Chat className="text-2xl" />}
      </button>
    </div>
  );
}
