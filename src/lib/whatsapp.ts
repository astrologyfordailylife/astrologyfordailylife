import { SITE_CONFIG } from '@/data/site';

interface WhatsAppMessageField {
  label: string;
  value: string;
}

export function createWhatsAppMessage(
  title: string,
  fields: WhatsAppMessageField[],
): string {
  const details = fields
    .filter(({ value }) => value.trim().length > 0)
    .map(({ label, value }) => `*${label}:* ${value.trim()}`);

  return [`*${title}*`, `_${SITE_CONFIG.brandName}_`, '', ...details].join(
    '\n',
  );
}

export function createWhatsAppUrl(message: string): string | null {
  if (!SITE_CONFIG.whatsappNumber) return null;

  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
