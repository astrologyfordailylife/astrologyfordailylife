import type { NavDropdownGroup, NavLinkItem } from '@/types/site';

export const SERVICES_DROPDOWN: NavDropdownGroup = {
  label: 'Services',
  href: '/services/',
  items: [
    { label: 'Love Problem Solution', href: '/services/love-problem-solution/' },
    { label: 'Husband Wife Problems', href: '/services/husband-wife-problem-solution/' },
    { label: 'Inter-Caste Love Marriage', href: '/services/inter-caste-love-marriage-guidance/' },
    { label: 'Family Problems', href: '/services/family-problem-solution/' },
    { label: 'Black Magic Concerns', href: '/services/black-magic-spiritual-guidance/' },
    { label: 'Visa & PR Guidance', href: '/services/visa-pr-problem-guidance/' },
    { label: 'Marriage Problems', href: '/services/marriage-problem-solution/' },
    { label: 'Child & Family Concerns', href: '/services/child-family-guidance/' },
    { label: 'Divorce & Separation Guidance', href: '/services/divorce-separation-guidance/' },
    { label: 'Health & Peace of Mind', href: '/services/health-wellbeing-astrology-guidance/' },
    { label: 'Job & Business Guidance', href: '/services/job-business-problem-solution/' },
    { label: 'Money & Financial Concerns', href: '/services/money-financial-concerns-astrology/' },
    { label: 'Grah Dasha & Kaal Sarp Dosh', href: '/services/grah-dasha-kaal-sarp-dosh-guidance/' },
  ],
};

export const LOCATIONS_DROPDOWN: NavDropdownGroup = {
  label: 'Locations',
  href: '/locations/',
  items: [
    { label: 'India', href: '/astrologer-in-india/' },
    { label: 'Canada', href: '/astrologer-in-canada/' },
    { label: 'Australia', href: '/astrologer-in-australia/' },
    { label: 'United Kingdom', href: '/astrologer-in-uk/' },
    { label: 'United States', href: '/astrologer-in-usa/' },
    { label: 'New Zealand', href: '/astrologer-in-new-zealand/' },
    { label: 'France', href: '/astrologer-in-france/' },
    { label: 'Germany', href: '/astrologer-in-germany/' },
    { label: 'United Arab Emirates', href: '/astrologer-in-uae/' },
  ],
};

export const FOOTER_QUICK_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About Astro Naveen Sharma', href: '/about-astro-naveen-sharma/' },
  { label: 'All Services', href: '/services/' },
  { label: 'Locations', href: '/locations/' },
  { label: 'Astrology Blog', href: '/blog/' },
  { label: 'Book Consultation', href: '/book-consultation/' },
  { label: 'Contact', href: '/contact/' },
];

export const FOOTER_LEGAL_LINKS: NavLinkItem[] = [
  { label: 'Privacy Policy', href: '/privacy-policy/' },
  { label: 'Terms & Conditions', href: '/terms-and-conditions/' },
  { label: 'Disclaimer', href: '/disclaimer/' },
];

