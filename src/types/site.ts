export interface NavLinkItem {
  label: string;
  href: string;
}

export interface NavDropdownGroup {
  label: string;
  href: string;
  items: NavLinkItem[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  authorLabel: string;
  location: string;
  consultationArea: string;
  verifiedPermission: boolean;
}

export interface SiteConfig {
  brandName: string;
  fullTitle: string;
  tagline: string;
  siteUrl: string;
  email: string;
  phoneDisplay: string;
  whatsappNumber: string;
  consultationHours: string;
  isContactVerified: boolean;
  social: {
    instagram?: string;
    facebook?: string;
    youtube?: string;
  };
  servedCountries: string[];
}

