import type { SiteConfig } from '@/types/site';

const rawEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? '';
const rawPhone = process.env.NEXT_PUBLIC_CONTACT_PHONE ?? '';
const rawWhatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '';

const hasRealContact =
  Boolean(rawEmail && !rawEmail.includes('00000')) &&
  Boolean(rawPhone && !rawPhone.includes('00000'));

export const SITE_CONFIG: SiteConfig = {
  brandName: 'Acharya Sonu Sharma Ji',
  fullTitle: 'Acharya Sonu Sharma Ji | Vedic Astrologer & Online Consultation',
  tagline:
    'Personalised online Vedic astrology consultations and spiritual guidance for individuals and families across India and worldwide.',
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.acharyasonusharmaji.com',
  email: rawEmail || 'consultation@acharyasonusharmaji.com',
  phoneDisplay: rawPhone || 'Available upon appointment request',
  whatsappNumber: rawWhatsapp && !rawWhatsapp.includes('00000') ? rawWhatsapp : '',
  consultationHours:
    process.env.NEXT_PUBLIC_CONSULTATION_HOURS ??
    'Monday – Saturday, 10:00 AM – 8:00 PM IST (International time zones accommodated by prior appointment)',
  isContactVerified: hasRealContact,
  social: {
    instagram: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM ?? '',
    facebook: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK ?? '',
    youtube: process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE ?? '',
  },
  servedCountries: [
    'India',
    'Canada',
    'Australia',
    'United Kingdom',
    'United States',
    'New Zealand',
  ],
};

