import type { SiteConfig } from '@/types/site';

const rawEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? '';
const rawPhone = process.env.NEXT_PUBLIC_CONTACT_PHONE ?? '+91-7568699331';
const rawWhatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '917568699331';

const phoneDisplay = rawPhone && !rawPhone.includes('00000') ? rawPhone : '';
const whatsappNumber = rawWhatsapp && !rawWhatsapp.includes('00000') ? rawWhatsapp.replace(/[^0-9]/g, '') : '';

const hasRealContact = Boolean(rawEmail && !rawEmail.includes('00000')) && Boolean(phoneDisplay);

export const SITE_CONFIG: SiteConfig = {
  brandName: 'Astrology For Daily Life',
  astrologerName: 'Astro Naveen Sharma',
  brandShortName: 'Astrology Daily',
  fullTitle:
    'Astrology For Daily Life | Vedic Astrologer Astro Naveen Sharma',
  tagline: 'Astrology Guidance for a Better Life',
  description:
    'Astrology For Daily Life offers personalised Vedic astrology guidance from Astro Naveen Sharma for love, marriage, family, career and everyday problems, with private online consultations worldwide.',
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://astrologyfordailylife.com',
  email: rawEmail,
  phoneDisplay,
  phoneHref: `tel:+${whatsappNumber || phoneDisplay.replace(/[^0-9]/g, '')}`,
  whatsappNumber,
  whatsappHref: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hello Astro Naveen Sharma, I would like to book an astrology consultation.')}`,
  consultationHours:
    process.env.NEXT_PUBLIC_CONSULTATION_HOURS ??
    'Monday – Saturday, 10:00 AM – 8:00 PM IST (International time zones accommodated by prior appointment)',
  isContactVerified: hasRealContact,
  languages: ['English', 'Hindi'],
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
