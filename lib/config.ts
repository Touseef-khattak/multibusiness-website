// Shared, non-visual constants. Swap these placeholders for real client data later.

// Placeholder WhatsApp number (Saudi Arabia format). Replace with the confirmed number.
export const WHATSAPP_NUMBER = '9664031055659';

// Placeholder map embed centred on Saudi Arabia. Replace src once the exact pin is confirmed.
export const MAP_EMBED_SRC =
  'https://www.openstreetmap.org/export/embed.html?bbox=34.0%2C16.0%2C56.0%2C32.5&layer=mapnik&marker=23.8859%2C45.0792';

export const CONTACT_EMAIL = 'sales@khalid-alosaimi.trade';
export const CONTACT_PHONE = '+966 40 310 55659';

/** Build a click-to-chat WhatsApp link with an optional prefilled message. */
export function whatsappLink(message?: string): string {
  // wa.me requires digits only — strip "+", spaces, dashes, etc.
  const number = WHATSAPP_NUMBER.replace(/\D/g, '');
  const base = `https://wa.me/${number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
