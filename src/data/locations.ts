import type { LocationPageData } from '@/types/location';

const LANG_EN_HI = 'English and Hindi.';
const LANG_HI_EN = 'Hindi and English.';
const LANG_EN_HI_OR = 'Consultations are conducted in English or Hindi.';
const LANG_EN_HI_AVAIL = 'Consultations are available in English and Hindi.';
const SCHEDULING_24_7 =
  "Consultation requests are accepted 24/7; appointment times are confirmed in the client's local time zone.";

export const LOCATIONS: LocationPageData[] = [
  // ========================
  // 6 INTERNATIONAL COUNTRIES
  // ========================
  {
    slug: 'india',
    urlSlug: 'astrologer-in-india',
    name: 'India',
    kind: 'country',
    seoTitle: 'Vedic Astrologer in India | Astro Naveen Sharma',
    seoDescription:
      'Connect with Astro Naveen Sharma for personalised online Vedic astrology consultations across India in Hindi and English.',
    h1: 'Online Vedic Astrology Consultation in India',
    heroEyebrow: 'ONLINE CONSULTATION ACROSS INDIA',
    intro:
      'Individuals and families across India can consult Astro Naveen Sharma remotely for thoughtful Vedic astrology guidance on relationships, marriage compatibility, family harmony, and career decisions.',
    localContext:
      'Rooted in traditional Jyotish principles while sensitive to modern Indian lifestyles, online consultations allow clients from metropolitan hubs and tier-2 cities alike to speak privately from home without travel delays.',
    timezoneSummary: 'Indian Standard Time (IST, UTC+5:30)',
    schedulingNote: SCHEDULING_24_7,
    languagesNote: LANG_EN_HI_AVAIL,
    keyFocusAreas: [
      {
        title: 'Kundli & Marriage Compatibility',
        description:
          'Balanced Ashtakoota, Navamsha, and Manglik evaluations for arranged and love marriages.',
      },
      {
        title: 'Family & Spousal Harmony',
        description:
          'Private discussions on extended-family expectations, communication gaps, and household peace.',
      },
      {
        title: 'Career & Relocation Timing',
        description:
          'Chart perspective for job transitions, business ventures, and overseas study or work plans.',
      },
    ],
    featuredServiceSlugs: [
      'marriage-problem-solution',
      'husband-wife-problem-solution',
      'inter-caste-love-marriage-guidance',
      'job-business-problem-solution',
    ],
    relatedLocationSlugs: [
      'astrologer-in-mumbai',
      'astrologer-in-delhi-ncr',
      'astrologer-in-bangalore',
      'astrologer-in-hyderabad',
      'astrologer-in-chandigarh',
      'astrologer-in-gujarat',
    ],
    faqs: [
      {
        question: 'Can I book an online consultation from any city in India?',
        answer:
          'Yes. Online voice and video consultations are available across all Indian states and union territories.',
      },
      {
        question: 'Which languages are supported for Indian clients?',
        answer:
          'Consultations can be conducted comfortably in English or Hindi, depending on your preference.',
      },
    ],
    published: true,
  },
  {
    slug: 'canada',
    urlSlug: 'astrologer-in-canada',
    name: 'Canada',
    kind: 'country',
    seoTitle: 'Vedic Astrologer in Canada | Astro Naveen Sharma',
    seoDescription:
      'Personalised online Vedic astrology consultation in Canada for Toronto, Vancouver, Brampton, Calgary, and Montreal residents.',
    h1: 'Vedic Astrology Consultation in Canada',
    heroEyebrow: 'ONLINE CONSULTATION FOR CANADA',
    intro:
      'Explore personalised online Vedic astrology consultations with Astro Naveen Sharma. Individuals and families in Canada can connect remotely to discuss relationship, marriage, family, career, and settlement-period concerns.',
    localContext:
      'Whether you live in the Greater Toronto Area, Vancouver, Calgary, Ottawa, or Montreal, adjusting to new career paths, long-distance family ties, and major life decisions in Canada can bring unique questions. Online sessions offer direct, private access to traditional Vedic insight without needing a local visit.',
    timezoneSummary: 'EST / CST / MST / PST (UTC-5 to UTC-8)',
    schedulingNote:
      'Consultation requests are accepted 24/7, with appointment times coordinated between your local time zone and IST.',
    languagesNote: 'Sessions are conducted online in English or Hindi.',
    keyFocusAreas: [
      {
        title: 'Relationship & Marriage Compatibility',
        description:
          'Janam Kundli and Navamsha compatibility guidance for couples and families in Canada.',
      },
      {
        title: 'Career & Settlement Transitions',
        description:
          'Astrological timing perspective for workplace changes, business planning, and personal patience during relocation.',
      },
      {
        title: 'NRI Family & Cross-Border Ties',
        description:
          'Supportive reflection for balancing life in Canada with family responsibilities back in India.',
      },
    ],
    featuredServiceSlugs: [
      'love-problem-solution',
      'visa-pr-problem-guidance',
      'husband-wife-problem-solution',
      'job-business-problem-solution',
    ],
    relatedLocationSlugs: [
      'astrologer-in-usa',
      'astrologer-in-uk',
      'astrologer-in-india',
    ],
    faqs: [
      {
        question: 'How are time-zone differences between Canada and India handled?',
        answer:
          "Share the city and time zone where you will take the call. The coordinator confirms an available option in your local time before booking; enquiries can be sent at any time.",
      },
      {
        question: 'Does Astro Naveen Sharma have a physical office in Canada?',
        answer:
          'No. All consultations for clients in Canada are conducted strictly online via private voice or video call.',
      },
    ],
    published: true,
  },
  {
    slug: 'australia',
    urlSlug: 'astrologer-in-australia',
    name: 'Australia',
    kind: 'country',
    seoTitle: 'Vedic Astrologer in Australia | Astro Naveen Sharma',
    seoDescription:
      'Online Vedic astrology consultation in Australia for Sydney, Melbourne, Brisbane, Perth, and Adelaide residents.',
    h1: 'Vedic Astrology Consultation in Australia',
    heroEyebrow: 'ONLINE CONSULTATION FOR AUSTRALIA',
    intro:
      'Connect with Astro Naveen Sharma from anywhere in Australia for confidential online Vedic astrology consultations covering love, marriage, family harmony, and professional decisions.',
    localContext:
      'Australia’s minimal time difference with India makes real-time online consultations especially convenient for clients in Sydney, Melbourne, Brisbane, Adelaide, and Perth. Discuss personal milestones in a calm, private setting.',
    timezoneSummary: 'AEST / ACST / AWST (UTC+8 to UTC+10/11)',
    schedulingNote: SCHEDULING_24_7,
    languagesNote: LANG_EN_HI_OR,
    keyFocusAreas: [
      {
        title: 'Married Life & Family Peace',
        description:
          'Constructive guidance for couples balancing demanding careers and household harmony in Australia.',
      },
      {
        title: 'Overseas Transition & Career',
        description:
          'Reflective Vedic perspective on job stability, business initiatives, and long-term planning.',
      },
      {
        title: 'Pre-Marital Kundli Matching',
        description:
          'Detailed compatibility assessment for proposals across Australia and India.',
      },
    ],
    featuredServiceSlugs: [
      'husband-wife-problem-solution',
      'marriage-problem-solution',
      'visa-pr-problem-guidance',
      'job-business-problem-solution',
    ],
    relatedLocationSlugs: [
      'astrologer-in-new-zealand',
      'astrologer-in-india',
      'astrologer-in-uk',
    ],
    faqs: [
      {
        question: 'How are appointment times coordinated for Sydney and Melbourne?',
        answer:
          "Share the city where you will take the call and the coordinator will confirm an available time in that local time zone before booking. No fixed daily slot is assumed.",
      },
      {
        question: 'Is birth-chart calculation adjusted for Australian birthplaces?',
        answer:
          'Yes. All birth charts are calculated using exact latitude, longitude, and historical time-zone offsets for any birthplace worldwide.',
      },
    ],
    published: true,
  },
  {
    slug: 'uk',
    urlSlug: 'astrologer-in-uk',
    name: 'United Kingdom',
    kind: 'country',
    seoTitle: 'Vedic Astrologer in the UK | Astro Naveen Sharma',
    seoDescription:
      'Personalised online Vedic astrology consultation in the United Kingdom for London, Birmingham, Manchester, and Leeds.',
    h1: 'Vedic Astrology Consultation in the United Kingdom',
    heroEyebrow: 'ONLINE CONSULTATION FOR THE UK',
    intro:
      'Individuals and families across the United Kingdom can book private online Vedic astrology consultations with Astro Naveen Sharma for guidance on relationships, marriage, family matters, and career clarity.',
    localContext:
      'From London and Birmingham to Manchester, Leeds, and Edinburgh, clients across the UK appreciate the convenience of consulting in GMT/BST hours without compromising on traditional Vedic depth.',
    timezoneSummary: 'GMT / BST (UTC+0 / UTC+1)',
    schedulingNote: SCHEDULING_24_7,
    languagesNote: LANG_EN_HI_AVAIL,
    keyFocusAreas: [
      {
        title: 'Love & Inter-Community Marriage',
        description:
          'Respectful compatibility and family-dialogue timing guidance for couples in the UK.',
      },
      {
        title: 'Career & Business Decisions',
        description:
          'Chart insights for professionals and business owners navigating UK market transitions.',
      },
      {
        title: 'Family & Wellbeing Balance',
        description:
          'Calm spiritual guidance for managing stress and maintaining household harmony.',
      },
    ],
    featuredServiceSlugs: [
      'inter-caste-love-marriage-guidance',
      'love-problem-solution',
      'family-problem-solution',
      'job-business-problem-solution',
    ],
    relatedLocationSlugs: [
      'astrologer-in-canada',
      'astrologer-in-usa',
      'astrologer-in-india',
    ],
    faqs: [
      {
        question: 'Can UK clients request a consultation at any time?',
        answer:
          'Yes. Consultation requests are welcome 24/7. Share your local time zone and preferred date and time; the final appointment is confirmed with you.',
      },
      {
        question: 'Can I consult in English if my family prefers modern explanations?',
        answer:
          'Yes. Astro Naveen Sharma explains traditional Jyotish concepts in clear, accessible English.',
      },
    ],
    published: true,
  },
  {
    slug: 'usa',
    urlSlug: 'astrologer-in-usa',
    name: 'United States',
    kind: 'country',
    seoTitle: 'Vedic Astrologer in the USA | Astro Naveen Sharma',
    seoDescription:
      'Confidential online Vedic astrology consultation in the United States across EST, CST, MST, and PST time zones.',
    h1: 'Vedic Astrology Consultation in the United States',
    heroEyebrow: 'ONLINE CONSULTATION FOR THE USA',
    intro:
      'Connect remotely with Astro Naveen Sharma from anywhere in the United States for personalised Vedic astrology consultations on relationships, marriage, family harmony, and career direction.',
    localContext:
      'Serving clients across New York, New Jersey, Texas, California, Illinois, and beyond, our online scheduling accommodates US time zones so you can speak privately before or after your workday.',
    timezoneSummary: 'EST / CST / MST / PST (UTC-5 to UTC-8)',
    schedulingNote: SCHEDULING_24_7,
    languagesNote: 'Sessions are conducted in English or Hindi.',
    keyFocusAreas: [
      {
        title: 'Marriage & Relationship Clarity',
        description:
          'In-depth compatibility and communication guidance for couples across the US.',
      },
      {
        title: 'Career & Entrepreneurship Timing',
        description:
          'Vedic chart review for tech, corporate, and business leadership transitions.',
      },
      {
        title: 'Visa & Relocation Perspectives',
        description:
          'Reflective timing insights for international mobility—offered strictly as spiritual perspective, not legal advice.',
      },
    ],
    featuredServiceSlugs: [
      'love-problem-solution',
      'husband-wife-problem-solution',
      'job-business-problem-solution',
      'visa-pr-problem-guidance',
    ],
    relatedLocationSlugs: [
      'astrologer-in-canada',
      'astrologer-in-uk',
      'astrologer-in-india',
    ],
    faqs: [
      {
        question: 'How do US clients schedule across East and West Coast time zones?',
        answer:
          "Tell the coordinator the city and time zone where you will take the call. An available appointment option is confirmed in your local time before booking.",
      },
      {
        question: 'Are remedies practical for people living in the United States?',
        answer:
          'Yes. Suggestions focus on simple, mindful daily practices rather than hard-to-find items.',
      },
    ],
    published: true,
  },
  {
    slug: 'new-zealand',
    urlSlug: 'astrologer-in-new-zealand',
    name: 'New Zealand',
    kind: 'country',
    seoTitle: 'Vedic Astrologer in New Zealand | Astro Naveen Sharma',
    seoDescription:
      'Online Vedic astrology consultation in New Zealand for Auckland, Wellington, Christchurch, and Hamilton residents in English and Hindi across NZST/NZDT.',
    h1: 'Vedic Astrology Consultation in New Zealand',
    heroEyebrow: 'ONLINE CONSULTATION FOR NEW ZEALAND',
    intro:
      'Residents across New Zealand—including Auckland, Wellington, Christchurch, and Hamilton—can connect online with Astro Naveen Sharma for private, personalised Vedic astrology consultations.',
    localContext:
      'Living in New Zealand often means balancing tranquil surroundings with distance from extended family. Online consultations bring calm, traditional Vedic perspective directly to your home at convenient NZST/NZDT hours.',
    timezoneSummary: 'NZST / NZDT (UTC+12 / UTC+13)',
    schedulingNote: SCHEDULING_24_7,
    languagesNote: 'Available in English and Hindi.',
    keyFocusAreas: [
      {
        title: 'Family & Relationship Support',
        description:
          'Thoughtful guidance for couples and families building a life in New Zealand.',
      },
      {
        title: 'Marriage Timing & Kundli Review',
        description:
          'Comprehensive birth-chart compatibility for local and international proposals.',
      },
      {
        title: 'Career & Wellbeing Balance',
        description:
          'Grounded astrological perspective for work stability and inner peace.',
      },
    ],
    featuredServiceSlugs: [
      'marriage-problem-solution',
      'family-problem-solution',
      'health-wellbeing-astrology-guidance',
      'visa-pr-problem-guidance',
    ],
    relatedLocationSlugs: [
      'astrologer-in-australia',
      'astrologer-in-india',
      'astrologer-in-canada',
    ],
    faqs: [
      {
        question: 'Can I request an appointment at any time in Auckland or Wellington?',
        answer:
          'Yes. Appointment requests are accepted 24/7. Share your local time zone and preferred date and time for confirmation.',
      },
      {
        question: 'Are all sessions one-on-one and confidential?',
        answer:
          'Yes. Every consultation is conducted privately between you and Astro Naveen Sharma.',
      },
    ],
    published: true,
  },
  {
    slug: 'france',
    urlSlug: 'astrologer-in-france',
    name: 'France',
    kind: 'country',
    seoTitle: 'Vedic Astrologer in France | Astro Naveen Sharma',
    seoDescription:
      'Online Vedic astrology consultation in France for Paris, Lyon, Marseille, and Toulouse residents in English and Hindi.',
    h1: 'Online Vedic Astrology Consultation in France',
    heroEyebrow: 'ONLINE CONSULTATION FOR FRANCE',
    intro:
      'Residents across France—including Paris, Lyon, Marseille, Nice, and Toulouse—can book confidential online Vedic astrology consultations with Astro Naveen Sharma on marriage, career, family, and settlement questions.',
    localContext:
      'France’s Indian community is spread across Paris, Lyon, Marseille, and other cities, often balancing French careers with family ties in India. Online sessions let clients consult privately at CET/CEST hours without travel.',
    timezoneSummary: 'CET / CEST (UTC+1 / UTC+2)',
    schedulingNote: SCHEDULING_24_7,
    languagesNote: 'Consultations are conducted in English and Hindi.',
    keyFocusAreas: [
      {
        title: 'Marriage & Compatibility',
        description: 'Kundli matching and marriage timing guidance for couples in France.',
      },
      {
        title: 'Career & Settlement',
        description: 'Vedic perspective on job changes, business ventures, and relocation timing.',
      },
      {
        title: 'Family & Cross-Border Ties',
        description: 'Guidance for balancing life in France with family responsibilities in India.',
      },
    ],
    featuredServiceSlugs: [
      'marriage-problem-solution',
      'husband-wife-problem-solution',
      'job-business-problem-solution',
      'visa-pr-problem-guidance',
    ],
    relatedLocationSlugs: [
      'astrologer-in-germany',
      'astrologer-in-uk',
      'astrologer-in-india',
    ],
    faqs: [
      {
        question: 'Can I book an online consultation from Paris or Lyon?',
        answer:
          'Yes. Online voice and video consultations are available across France at your local time zone.',
      },
      {
        question: 'Are sessions available in English?',
        answer:
          'Yes. Astro Naveen Sharma conducts consultations fluently in English, with Hindi also available.',
      },
    ],
    published: true,
  },

  {
    slug: 'germany',
    urlSlug: 'astrologer-in-germany',
    name: 'Germany',
    kind: 'country',
    seoTitle: 'Vedic Astrologer in Germany | Astro Naveen Sharma',
    seoDescription:
      'Private online Vedic astrology consultation in Germany for Berlin, Munich, Frankfurt, and Hamburg residents covering love, marriage, career, and Kundli.',
    h1: 'Online Vedic Astrology Consultation in Germany',
    heroEyebrow: 'ONLINE CONSULTATION FOR GERMANY',
    intro:
      'Individuals and families across Germany—including Berlin, Munich, Frankfurt, Hamburg, and Cologne—can connect online with Astro Naveen Sharma for personalised Vedic astrology guidance.',
    localContext:
      'Germany’s Indian diaspora is concentrated in Berlin, Munich, Frankfurt, Hamburg, and Stuttgart. Clients often seek clarity on career, marriage, and family matters while managing life between two cultures.',
    timezoneSummary: 'CET / CEST (UTC+1 / UTC+2)',
    schedulingNote: SCHEDULING_24_7,
    languagesNote: 'Sessions are conducted in English and Hindi.',
    keyFocusAreas: [
      {
        title: 'Marriage & Kundli Matching',
        description: 'Compatibility guidance for couples in Germany and cross-border proposals.',
      },
      {
        title: 'Career & Business Timing',
        description: 'Chart review for professionals navigating German workplace transitions.',
      },
      {
        title: 'Family & Overseas Ties',
        description: 'Supportive reflection for family connections between Germany and India.',
      },
    ],
    featuredServiceSlugs: [
      'marriage-problem-solution',
      'love-problem-solution',
      'job-business-problem-solution',
      'visa-pr-problem-guidance',
    ],
    relatedLocationSlugs: [
      'astrologer-in-france',
      'astrologer-in-uk',
      'astrologer-in-india',
    ],
    faqs: [
      {
        question: 'How are appointments coordinated for Berlin and Munich?',
        answer:
          'Share your city and time zone; the coordinator confirms an available slot in your local time before booking.',
      },
      {
        question: 'Is the consultation confidential?',
        answer:
          'Yes. Every session is a private one-on-one call between you and Astro Naveen Sharma.',
      },
    ],
    published: true,
  },

  {
    slug: 'uae',
    urlSlug: 'astrologer-in-uae',
    name: 'United Arab Emirates',
    kind: 'country',
    seoTitle: 'Vedic Astrologer in UAE | Astro Naveen Sharma',
    seoDescription:
      'Personalised online Vedic astrology consultation in the UAE for Dubai, Abu Dhabi, Sharjah, and Al Ain residents on marriage, family, and career timing.',
    h1: 'Online Vedic Astrology Consultation in the UAE',
    heroEyebrow: 'ONLINE CONSULTATION FOR THE UAE',
    intro:
      'Residents across the UAE—including Dubai, Abu Dhabi, Sharjah, and Al Ain—can book private online Vedic astrology consultations with Astro Naveen Sharma on marriage, career, family, and settlement.',
    localContext:
      'The UAE’s Indian community in Dubai, Abu Dhabi, Sharjah, and Al Ain frequently consults on marriage timing, career moves, and family matters while managing expatriate life. Online sessions offer privacy and convenience at GST hours.',
    timezoneSummary: 'GST (UTC+4)',
    schedulingNote: SCHEDULING_24_7,
    languagesNote: 'Consultations are available in English and Hindi.',
    keyFocusAreas: [
      {
        title: 'Marriage & Compatibility',
        description: 'Kundli matching and marriage timing guidance for couples in the UAE.',
      },
      {
        title: 'Career & Overseas Settlement',
        description: 'Vedic perspective on job transitions, business planning, and relocation.',
      },
      {
        title: 'Family Harmony',
        description: 'Guidance for maintaining family peace across distances.',
      },
    ],
    featuredServiceSlugs: [
      'marriage-problem-solution',
      'husband-wife-problem-solution',
      'job-business-problem-solution',
      'visa-pr-problem-guidance',
    ],
    relatedLocationSlugs: [
      'astrologer-in-india',
      'astrologer-in-uk',
      'astrologer-in-usa',
    ],
    faqs: [
      {
        question: 'Can Dubai and Abu Dhabi residents book online?',
        answer:
          'Yes. Online consultations are available across the UAE at your local time zone.',
      },
      {
        question: 'Are sessions conducted in English?',
        answer:
          'Yes. Astro Naveen Sharma explains Vedic insights clearly in English, with Hindi also available.',
      },
    ],
    published: true,
  },

  // ========================
  // 10 INDIA CITIES & STATES
  // ========================
  {
    slug: 'mumbai',
    urlSlug: 'astrologer-in-mumbai',
    name: 'Mumbai',
    kind: 'india-location',
    parentCountryName: 'India',
    parentCountryUrlSlug: 'astrologer-in-india',
    seoTitle: 'Vedic Astrologer in Mumbai | Astro Naveen Sharma',
    seoDescription:
      'Online Vedic astrology consultation in Mumbai for relationships, marriage compatibility, career, and family harmony.',
    h1: 'Online Vedic Astrology Consultation in Mumbai',
    heroEyebrow: 'ONLINE CONSULTATION IN MUMBAI',
    intro:
      'Connect with Astro Naveen Sharma for personalised astrology consultation from Mumbai. Discuss relationship, marriage, family, career, and business concerns privately from home without navigating city traffic.',
    localContext:
      'In a fast-paced commercial capital like Mumbai—spanning South Mumbai, Bandra, Andheri, Powai, Thane, and Navi Mumbai—balancing demanding careers with personal relationships can be challenging. Online sessions can be requested around work and family commitments.',
    timezoneSummary: 'IST (UTC+5:30)',
    schedulingNote: SCHEDULING_24_7,
    languagesNote: 'Consultations conducted in English or Hindi.',
    keyFocusAreas: [
      {
        title: 'Career & Business Crossroads',
        description:
          'Timing perspective for corporate roles, creative industries, and entrepreneurial ventures in Mumbai.',
      },
      {
        title: 'Love & Modern Marriage',
        description:
          'Compatibility and communication clarity for couples balancing fast-paced work lives.',
      },
      {
        title: 'Family & Household Calm',
        description:
          'Practical spiritual guidance for maintaining peace amid urban pressures.',
      },
    ],
    featuredServiceSlugs: [
      'job-business-problem-solution',
      'love-problem-solution',
      'husband-wife-problem-solution',
    ],
    relatedLocationSlugs: [
      'astrologer-in-gujarat',
      'astrologer-in-delhi-ncr',
      'astrologer-in-india',
    ],
    faqs: [
      {
        question: 'Do I need to visit a centre in Mumbai for a consultation?',
        answer:
          'No. Consultations for Mumbai residents are conducted online via voice or video call for privacy and convenience.',
      },
      {
        question: 'Can I request a consultation at any time in Mumbai?',
        answer:
          'Yes. Consultation requests are accepted 24/7. Share your preferred local date and time, and the appointment will be coordinated with you.',
      },
    ],
    published: true,
  },
  {
    slug: 'delhi-ncr',
    urlSlug: 'astrologer-in-delhi-ncr',
    name: 'Delhi NCR',
    alternateNames: ['New Delhi', 'Noida', 'Ghaziabad', 'Faridabad'],
    kind: 'india-location',
    parentCountryName: 'India',
    parentCountryUrlSlug: 'astrologer-in-india',
    seoTitle: 'Vedic Astrologer in Delhi NCR | Astro Naveen Sharma',
    seoDescription:
      'Online Vedic astrology consultation in Delhi NCR (New Delhi, Noida, Ghaziabad, Faridabad) with Astro Naveen Sharma.',
    h1: 'Online Vedic Astrology Consultation in Delhi NCR',
    heroEyebrow: 'ONLINE CONSULTATION IN DELHI NCR',
    intro:
      'Residents across New Delhi, Noida, Ghaziabad, and Faridabad can connect online with Astro Naveen Sharma for confidential Vedic astrology guidance on marriage, family, and career.',
    localContext:
      'Delhi NCR brings together traditional family values and modern professional ambitions. Online consultations allow individuals and families across the National Capital Region to seek thoughtful Kundli and life guidance from the comfort of home.',
    timezoneSummary: 'IST (UTC+5:30)',
    schedulingNote: SCHEDULING_24_7,
    languagesNote: 'Available in Hindi and English.',
    keyFocusAreas: [
      {
        title: 'Kundli Milan & Marriage Timing',
        description:
          'Detailed compatibility and family-alignment discussions for marriage proposals.',
      },
      {
        title: 'Family & Spousal Understanding',
        description:
          'Respectful guidance for resolving household misunderstandings and generational gaps.',
      },
      {
        title: 'Career & Government/Corporate Paths',
        description:
          'Vedic chart review for professional stability and business growth.',
      },
    ],
    featuredServiceSlugs: [
      'marriage-problem-solution',
      'family-problem-solution',
      'inter-caste-love-marriage-guidance',
    ],
    relatedLocationSlugs: [
      'astrologer-in-gurugram',
      'astrologer-in-chandigarh',
      'astrologer-in-india',
    ],
    faqs: [
      {
        question: 'Can families in Noida or New Delhi join an online session together?',
        answer:
          'Yes. Video consultations allow you or your family members to join privately from your home.',
      },
      {
        question: 'Can I consult in Hindi?',
        answer:
          'Yes, consultations are available in both Hindi and English.',
      },
    ],
    published: true,
  },
  {
    slug: 'gurugram',
    urlSlug: 'astrologer-in-gurugram',
    name: 'Gurugram',
    alternateNames: ['Gurgaon'],
    kind: 'india-location',
    parentCountryName: 'India',
    parentCountryUrlSlug: 'astrologer-in-india',
    seoTitle: 'Vedic Astrologer in Gurugram (Gurgaon) | Astro Naveen Sharma',
    seoDescription:
      'Confidential online Vedic astrology consultation in Gurugram (Gurgaon) for corporate professionals, couples, and families.',
    h1: 'Online Vedic Astrology Consultation in Gurugram',
    heroEyebrow: 'ONLINE CONSULTATION IN GURUGRAM',
    intro:
      'Connect with Astro Naveen Sharma from Gurugram (Gurgaon) for private online Vedic astrology consultations tailored to modern professionals, couples, and families.',
    localContext:
      'As a major corporate and technology hub, Gurugram residents often seek grounded clarity on career transitions, overseas opportunities, and maintaining relationship harmony alongside demanding schedules.',
    timezoneSummary: 'IST (UTC+5:30)',
    schedulingNote: SCHEDULING_24_7,
    languagesNote: LANG_EN_HI,
    keyFocusAreas: [
      {
        title: 'Corporate Career & Overseas Transfers',
        description:
          'Chart perspective on job changes, leadership growth, and international relocation timing.',
      },
      {
        title: 'Relationship & Work-Life Balance',
        description:
          'Guidance for couples navigating high-pressure professional routines.',
      },
      {
        title: 'Stress & Wellbeing Reflection',
        description:
          'Mindful spiritual routines to support calm and focus.',
      },
    ],
    featuredServiceSlugs: [
      'job-business-problem-solution',
      'husband-wife-problem-solution',
      'visa-pr-problem-guidance',
    ],
    relatedLocationSlugs: [
      'astrologer-in-delhi-ncr',
      'astrologer-in-chandigarh',
      'astrologer-in-india',
    ],
    faqs: [
      {
        question: 'Are online consultations suitable for busy professionals in Gurugram?',
        answer:
          'Yes. You can book a focused 1-on-1 voice or video session without commuting.',
      },
      {
        question: 'Can I discuss both career and marriage in the same session?',
        answer:
          'Yes, you can mention multiple priority areas when submitting your enquiry.',
      },
    ],
    published: true,
  },
  {
    slug: 'chandigarh',
    urlSlug: 'astrologer-in-chandigarh',
    name: 'Chandigarh',
    alternateNames: ['Mohali', 'Panchkula'],
    kind: 'india-location',
    parentCountryName: 'India',
    parentCountryUrlSlug: 'astrologer-in-india',
    seoTitle: 'Vedic Astrologer in Chandigarh | Astro Naveen Sharma',
    seoDescription:
      'Online Vedic astrology consultation in Chandigarh, Mohali, and Panchkula for marriage, family, and overseas settlement guidance.',
    h1: 'Online Vedic Astrology Consultation in Chandigarh',
    heroEyebrow: 'ONLINE CONSULTATION IN CHANDIGARH',
    intro:
      'Individuals and families across Chandigarh, Mohali, and Panchkula can connect online with Astro Naveen Sharma for personalised Vedic astrology guidance.',
    localContext:
      'Many families in the Chandigarh Tricity region consult regarding marriage compatibility, inter-community love marriages, family harmony, and planetary perspectives on overseas study or relocation to Canada, Australia, or the UK.',
    timezoneSummary: 'IST (UTC+5:30)',
    schedulingNote: SCHEDULING_24_7,
    languagesNote: LANG_EN_HI,
    keyFocusAreas: [
      {
        title: 'Foreign Study & Settlement Perspectives',
        description:
          'Honest Vedic chart reading on 9th and 12th house indicators for overseas plans.',
      },
      {
        title: 'Marriage & Family Consensus',
        description:
          'Balanced Kundli compatibility and timing guidance for families.',
      },
      {
        title: 'Business & Agricultural/Commercial Ventures',
        description:
          'Astrological perspective on enterprise timing and stability.',
      },
    ],
    featuredServiceSlugs: [
      'visa-pr-problem-guidance',
      'marriage-problem-solution',
      'inter-caste-love-marriage-guidance',
    ],
    relatedLocationSlugs: [
      'astrologer-in-delhi-ncr',
      'astrologer-in-canada',
      'astrologer-in-india',
    ],
    faqs: [
      {
        question: 'Is this service available in Mohali and Panchkula as well?',
        answer:
          'Yes. Residents across the entire Chandigarh Tricity area can book online consultations.',
      },
      {
        question: 'Do you guarantee overseas visas for Chandigarh applicants?',
        answer:
          'No. Astrology offers spiritual perspective on timing only and is never a substitute for official immigration advice.',
      },
    ],
    published: true,
  },
  {
    slug: 'chennai',
    urlSlug: 'astrologer-in-chennai',
    name: 'Chennai',
    kind: 'india-location',
    parentCountryName: 'India',
    parentCountryUrlSlug: 'astrologer-in-india',
    seoTitle: 'Vedic Astrologer in Chennai | Astro Naveen Sharma',
    seoDescription:
      'Online Vedic astrology consultation in Chennai for marriage compatibility, career guidance, and family harmony.',
    h1: 'Online Vedic Astrology Consultation in Chennai',
    heroEyebrow: 'ONLINE CONSULTATION IN CHENNAI',
    intro:
      'Connect with Astro Naveen Sharma from Chennai for personalised online Vedic astrology consultations grounded in classical Jyotish principles.',
    localContext:
      'Chennai has a deep appreciation for traditional knowledge, classical values, and thoughtful planning. Online consultations in clear English allow residents across Adyar, Anna Nagar, Velachery, and OMR to discuss marriage, career, and family matters privately.',
    timezoneSummary: 'IST (UTC+5:30)',
    schedulingNote: SCHEDULING_24_7,
    languagesNote: 'Clear English (and Hindi upon request).',
    keyFocusAreas: [
      {
        title: 'Detailed Horoscope & Marriage Matching',
        description:
          'Thorough birth-chart and Navamsha compatibility evaluation.',
      },
      {
        title: 'Career & Engineering/IT Transitions',
        description:
          'Reflective timing guidance for job moves and overseas projects.',
      },
      {
        title: 'Family Peace & Wellbeing',
        description:
          'Calm spiritual guidance aligned with traditional values.',
      },
    ],
    featuredServiceSlugs: [
      'marriage-problem-solution',
      'job-business-problem-solution',
      'family-problem-solution',
    ],
    relatedLocationSlugs: [
      'astrologer-in-bangalore',
      'astrologer-in-hyderabad',
      'astrologer-in-india',
    ],
    faqs: [
      {
        question: 'Are consultations for Chennai clients conducted in English?',
        answer:
          'Yes. Astro Naveen Sharma conducts consultations fluently in English so every astrological insight is easy to follow.',
      },
      {
        question: 'Can both South and North Indian chart formats be discussed?',
        answer:
          'Yes. Planetary positions and calculations remain the same in Vedic Jyotish regardless of chart style.',
      },
    ],
    published: true,
  },
  {
    slug: 'bangalore',
    urlSlug: 'astrologer-in-bangalore',
    name: 'Bangalore',
    alternateNames: ['Bengaluru'],
    kind: 'india-location',
    parentCountryName: 'India',
    parentCountryUrlSlug: 'astrologer-in-india',
    seoTitle: 'Vedic Astrologer in Bangalore | Astro Naveen Sharma',
    seoDescription:
      'Online Vedic astrology consultation in Bangalore (Bengaluru) for professionals, couples, and families seeking Kundli, marriage, and career clarity.',
    h1: 'Online Vedic Astrology Consultation in Bangalore (Bengaluru)',
    heroEyebrow: 'ONLINE CONSULTATION IN BENGALURU',
    intro:
      'Connect online with Astro Naveen Sharma from Bangalore (Bengaluru) for confidential Vedic astrology consultations on relationships, marriage, career growth, and personal balance.',
    localContext:
      'Whether you are working in Whitefield, Koramangala, Indiranagar, or Electronic City, Bengaluru’s dynamic tech and startup culture brings frequent career pivots and inter-state relationships. Online consultations offer a calm, structured space to reflect.',
    timezoneSummary: 'IST (UTC+5:30)',
    schedulingNote: SCHEDULING_24_7,
    languagesNote: LANG_EN_HI,
    keyFocusAreas: [
      {
        title: 'Startup, Tech & Career Timing',
        description:
          'Dashamsha and 10th house insights for career shifts and entrepreneurial milestones.',
      },
      {
        title: 'Inter-Community & Love Marriage',
        description:
          'Respectful compatibility and family-communication guidance for modern couples in Bengaluru.',
      },
      {
        title: 'Work-Life & Stress Balance',
        description:
          'Spiritual mindfulness practices to support mental steadiness.',
      },
    ],
    featuredServiceSlugs: [
      'love-problem-solution',
      'inter-caste-love-marriage-guidance',
      'job-business-problem-solution',
    ],
    relatedLocationSlugs: [
      'astrologer-in-hyderabad',
      'astrologer-in-chennai',
      'astrologer-in-india',
    ],
    faqs: [
      {
        question: 'Can I book an online session from Bengaluru without visiting in person?',
        answer:
          'Yes. All consultations for Bangalore / Bengaluru clients are conducted online for maximum convenience.',
      },
      {
        question: 'How long does a consultation take to schedule?',
        answer:
          'Once you submit your enquiry, our team responds with available IST slots for confirmation.',
      },
    ],
    published: true,
  },
  {
    slug: 'hyderabad',
    urlSlug: 'astrologer-in-hyderabad',
    name: 'Hyderabad',
    kind: 'india-location',
    parentCountryName: 'India',
    parentCountryUrlSlug: 'astrologer-in-india',
    seoTitle: 'Vedic Astrologer in Hyderabad | Astro Naveen Sharma',
    seoDescription:
      'Online Vedic astrology consultation in Hyderabad for marriage compatibility, career decisions, and overseas timing perspectives.',
    h1: 'Online Vedic Astrology Consultation in Hyderabad',
    heroEyebrow: 'ONLINE CONSULTATION IN HYDERABAD',
    intro:
      'Residents of Hyderabad and Secunderabad can consult Astro Naveen Sharma online for personalised Vedic astrology guidance on marriage, family harmony, career, and international plans.',
    localContext:
      'From HITEC City and Gachibowli to Jubilee Hills and Secunderabad, Hyderabad blends deep family traditions with global career aspirations. Online sessions make it easy for individuals and families to consult together.',
    timezoneSummary: 'IST (UTC+5:30)',
    schedulingNote: SCHEDULING_24_7,
    languagesNote: LANG_EN_HI,
    keyFocusAreas: [
      {
        title: 'Marriage & Family Alignment',
        description:
          'Thoughtful Kundli matching and marriage timing guidance.',
      },
      {
        title: 'Global Career & Travel Indicators',
        description:
          'Vedic chart perspective for professionals planning international assignments.',
      },
      {
        title: 'Business & Livelihood Stability',
        description:
          'Clear astrological review of favourable work cycles.',
      },
    ],
    featuredServiceSlugs: [
      'marriage-problem-solution',
      'visa-pr-problem-guidance',
      'job-business-problem-solution',
    ],
    relatedLocationSlugs: [
      'astrologer-in-bangalore',
      'astrologer-in-chennai',
      'astrologer-in-india',
    ],
    faqs: [
      {
        question: 'Can parents in Hyderabad join a consultation with their child abroad?',
        answer:
          'Yes. Online video sessions make it simple for family members in Hyderabad and overseas to connect together.',
      },
      {
        question: 'Which languages are available for Hyderabad clients?',
        answer:
          LANG_EN_HI_OR,
      },
    ],
    published: true,
  },
  {
    slug: 'madhya-pradesh',
    urlSlug: 'astrologer-in-madhya-pradesh',
    name: 'Madhya Pradesh',
    alternateNames: ['Indore', 'Bhopal', 'Gwalior', 'Jabalpur', 'Ujjain'],
    kind: 'india-location',
    parentCountryName: 'India',
    parentCountryUrlSlug: 'astrologer-in-india',
    seoTitle: 'Vedic Astrologer in Madhya Pradesh | Astro Naveen Sharma',
    seoDescription:
      'Online Vedic astrology consultation across Madhya Pradesh including Indore, Bhopal, Gwalior, Jabalpur, and Ujjain.',
    h1: 'Online Vedic Astrology Consultation in Madhya Pradesh',
    heroEyebrow: 'ONLINE CONSULTATION IN MADHYA PRADESH',
    intro:
      'Individuals and families across Madhya Pradesh—including Indore, Bhopal, Jabalpur, Gwalior, and Ujjain—can connect online with Astro Naveen Sharma for authentic Vedic astrology guidance.',
    localContext:
      'Rooted in central India’s rich spiritual heritage, residents across Madhya Pradesh value clear, respectful Jyotish consultation for marriage, family harmony, business growth, and children’s education.',
    timezoneSummary: 'IST (UTC+5:30)',
    schedulingNote: SCHEDULING_24_7,
    languagesNote: LANG_HI_EN,
    keyFocusAreas: [
      {
        title: 'Marriage & Family Traditions',
        description:
          'Respectful Kundli analysis and guidance for family peace.',
      },
      {
        title: 'Business & Trade Guidance',
        description:
          'Chart perspective on business cycles and steady decision-making.',
      },
      {
        title: 'Child & Educational Focus',
        description:
          'Supportive Vedic perspective for parents.',
      },
    ],
    featuredServiceSlugs: [
      'family-problem-solution',
      'marriage-problem-solution',
      'job-business-problem-solution',
    ],
    relatedLocationSlugs: [
      'astrologer-in-chhattisgarh',
      'astrologer-in-gujarat',
      'astrologer-in-india',
    ],
    faqs: [
      {
        question: 'Is online consultation available in smaller towns across Madhya Pradesh?',
        answer:
          'Yes. Any resident in Madhya Pradesh with a phone or internet connection can book an online session.',
      },
      {
        question: 'Can I speak in Hindi during the consultation?',
        answer:
          'Yes, Hindi is warmly supported alongside English.',
      },
    ],
    published: true,
  },
  {
    slug: 'gujarat',
    urlSlug: 'astrologer-in-gujarat',
    name: 'Gujarat',
    alternateNames: ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot'],
    kind: 'india-location',
    parentCountryName: 'India',
    parentCountryUrlSlug: 'astrologer-in-india',
    seoTitle: 'Vedic Astrologer in Gujarat | Astro Naveen Sharma',
    seoDescription:
      'Online Vedic astrology consultation in Gujarat for Ahmedabad, Surat, Vadodara, and Rajkot families seeking Kundli matching, marriage, and business guidance.',
    h1: 'Online Vedic Astrology Consultation in Gujarat',
    heroEyebrow: 'ONLINE CONSULTATION IN GUJARAT',
    intro:
      'Connect with Astro Naveen Sharma from anywhere in Gujarat—including Ahmedabad, Surat, Vadodara, and Rajkot—for personalised online Vedic astrology consultations.',
    localContext:
      'With Gujarat’s strong entrepreneurial spirit and close-knit global NRI families, clients frequently seek thoughtful perspective on business ventures, marriage compatibility, family harmony, and overseas relocation timing.',
    timezoneSummary: 'IST (UTC+5:30)',
    schedulingNote: SCHEDULING_24_7,
    languagesNote: LANG_HI_EN,
    keyFocusAreas: [
      {
        title: 'Entrepreneurship & Business Timing',
        description:
          'Vedic chart perspective for new ventures, partnerships, and stability.',
      },
      {
        title: 'Global Family & NRI Ties',
        description:
          'Guidance for families with loved ones in the USA, UK, Canada, or Australia.',
      },
      {
        title: 'Marriage & Compatibility',
        description:
          'Comprehensive Kundli evaluation for peaceful married life.',
      },
    ],
    featuredServiceSlugs: [
      'job-business-problem-solution',
      'marriage-problem-solution',
      'visa-pr-problem-guidance',
    ],
    relatedLocationSlugs: [
      'astrologer-in-mumbai',
      'astrologer-in-madhya-pradesh',
      'astrologer-in-india',
    ],
    faqs: [
      {
        question: 'Can Gujarat business owners consult on partnership compatibility?',
        answer:
          'Yes. You can discuss business timing and partnership harmony during your session.',
      },
      {
        question: 'Are sessions available in Hindi and English?',
        answer:
          'Yes, consultations are offered in both Hindi and English.',
      },
    ],
    published: true,
  },
  {
    slug: 'chhattisgarh',
    urlSlug: 'astrologer-in-chhattisgarh',
    name: 'Chhattisgarh',
    alternateNames: ['Raipur', 'Bhilai', 'Bilaspur', 'Korba'],
    kind: 'india-location',
    parentCountryName: 'India',
    parentCountryUrlSlug: 'astrologer-in-india',
    seoTitle: 'Vedic Astrologer in Chhattisgarh | Astro Naveen Sharma',
    seoDescription:
      'Private online Vedic astrology consultation across Chhattisgarh including Raipur, Bhilai, Bilaspur, and Korba for marriage, family, and career timing.',
    h1: 'Online Vedic Astrology Consultation in Chhattisgarh',
    heroEyebrow: 'ONLINE CONSULTATION IN CHHATTISGARH',
    intro:
      'Residents across Chhattisgarh—including Raipur, Bhilai, Bilaspur, and Korba—can consult Astro Naveen Sharma online for confidential Vedic astrology guidance.',
    localContext:
      'Online consultations bring direct access to experienced Vedic guidance without needing to travel outside the state, supporting families and professionals with calm, practical clarity.',
    timezoneSummary: 'IST (UTC+5:30)',
    schedulingNote: SCHEDULING_24_7,
    languagesNote: LANG_HI_EN,
    keyFocusAreas: [
      {
        title: 'Family Peace & Relationship Harmony',
        description:
          'Compassionate guidance for household misunderstandings and spousal support.',
      },
      {
        title: 'Marriage & Kundli Consultation',
        description:
          'Clear compatibility analysis for individuals and families.',
      },
      {
        title: 'Career & Livelihood Clarity',
        description:
          'Astrological timing perspective for job and business decisions.',
      },
    ],
    featuredServiceSlugs: [
      'family-problem-solution',
      'husband-wife-problem-solution',
      'job-business-problem-solution',
    ],
    relatedLocationSlugs: [
      'astrologer-in-madhya-pradesh',
      'astrologer-in-india',
      'astrologer-in-delhi-ncr',
    ],
    faqs: [
      {
        question: 'How do clients in Raipur or Bilaspur connect for a consultation?',
        answer:
          'Simply submit an appointment request online, and we will coordinate a voice or video call at a convenient IST slot.',
      },
      {
        question: 'Is Hindi supported for consultations?',
        answer:
          'Yes. You can choose either Hindi or English for your session.',
      },
    ],
    published: true,
  },
  {
    slug: 'kanpur',
    urlSlug: 'astrologer-in-kanpur',
    name: 'Kanpur',
    alternateNames: ['Kanpur Nagar'],
    kind: 'india-location',
    parentCountryName: 'India',
    parentCountryUrlSlug: 'astrologer-in-india',
    seoTitle: 'Vedic Astrologer in Kanpur | Astro Naveen Sharma',
    seoDescription:
      'Online Vedic astrology consultation in Kanpur for marriage, career, family, and Kundli compatibility guidance.',
    h1: 'Online Vedic Astrology Consultation in Kanpur',
    heroEyebrow: 'ONLINE CONSULTATION IN KANPUR',
    intro:
      'Residents of Kanpur and nearby areas can connect online with Astro Naveen Sharma for confidential Vedic astrology consultations on marriage, career, family harmony, and Kundli reading.',
    localContext:
      'Kanpur’s mix of industrial, trading, and traditional families brings questions about marriage timing, business stability, and family expectations. Online sessions offer private access without needing to travel.',
    timezoneSummary: 'IST (UTC+5:30)',
    schedulingNote: SCHEDULING_24_7,
    languagesNote: 'Consultations conducted in Hindi and English.',
    keyFocusAreas: [
      {
        title: 'Marriage & Family',
        description: 'Kundli matching and marriage timing guidance for Kanpur families.',
      },
      {
        title: 'Career & Business',
        description: 'Vedic perspective on job transitions, trade, and business decisions.',
      },
      {
        title: 'Family Harmony',
        description: 'Guidance for household peace and generational understanding.',
      },
    ],
    featuredServiceSlugs: [
      'marriage-problem-solution',
      'husband-wife-problem-solution',
      'job-business-problem-solution',
      'family-problem-solution',
    ],
    relatedLocationSlugs: [
      'astrologer-in-uttar-pradesh',
      'astrologer-in-india',
    ],
    faqs: [
      {
        question: 'Can I book from Kanpur without visiting in person?',
        answer:
          'Yes. All consultations for Kanpur residents are conducted online via voice or video call.',
      },
      {
        question: 'Is Hindi supported?',
        answer:
          'Yes, consultations are available in both Hindi and English.',
      },
    ],
    published: true,
  },
  {
    slug: 'nashik',
    urlSlug: 'astrologer-in-nashik',
    name: 'Nashik',
    kind: 'india-location',
    parentCountryName: 'India',
    parentCountryUrlSlug: 'astrologer-in-india',
    seoTitle: 'Vedic Astrologer in Nashik | Astro Naveen Sharma',
    seoDescription:
      'Online Vedic astrology consultation in Nashik for Kundli matching, marriage compatibility, career decisions, and family guidance in Hindi and English.',
    h1: 'Online Vedic Astrology Consultation in Nashik',
    heroEyebrow: 'ONLINE CONSULTATION IN NASHIK',
    intro:
      'Residents of Nashik can consult Astro Naveen Sharma online for personalised Vedic astrology guidance on marriage, career, family, and Kundli compatibility.',
    localContext:
      'Nashik’s blend of spiritual heritage and growing urban life produces questions about marriage timing, career moves, and family harmony. Online consultations make traditional Jyotish accessible from home.',
    timezoneSummary: 'IST (UTC+5:30)',
    schedulingNote: SCHEDULING_24_7,
    languagesNote: 'Consultations are available in English and Hindi.',
    keyFocusAreas: [
      {
        title: 'Marriage & Kundli Matching',
        description: 'Compatibility and timing guidance for couples in Nashik.',
      },
      {
        title: 'Career & Work',
        description: 'Chart review for job changes and business decisions.',
      },
      {
        title: 'Family Peace',
        description: 'Spiritual guidance for household harmony.',
      },
    ],
    featuredServiceSlugs: [
      'marriage-problem-solution',
      'love-problem-solution',
      'job-business-problem-solution',
      'family-problem-solution',
    ],
    relatedLocationSlugs: [
      'astrologer-in-mumbai',
      'astrologer-in-india',
    ],
    faqs: [
      {
        question: 'Are online consultations available in Nashik?',
        answer:
          'Yes. Residents of Nashik can book private online voice or video sessions.',
      },
      {
        question: 'Can I consult in Hindi?',
        answer:
          'Yes. Hindi and English are both supported.',
      },
    ],
    published: true,
  },
  {
    slug: 'karnataka',
    urlSlug: 'astrologer-in-karnataka',
    name: 'Karnataka',
    alternateNames: ['Bangalore', 'Bengaluru', 'Mysore', 'Hubli', 'Mangalore'],
    kind: 'india-location',
    parentCountryName: 'India',
    parentCountryUrlSlug: 'astrologer-in-india',
    seoTitle: 'Vedic Astrologer in Karnataka | Astro Naveen Sharma',
    seoDescription:
      'Private online Vedic astrology consultation across Karnataka including Bangalore, Mysore, Hubli, and Mangalore for relationship and career clarity.',
    h1: 'Online Vedic Astrology Consultation in Karnataka',
    heroEyebrow: 'ONLINE CONSULTATION IN KARNATAKA',
    intro:
      'Individuals and families across Karnataka—including Bangalore, Mysore, Hubli, and Mangalore—can connect online with Astro Naveen Sharma for confidential Vedic astrology guidance.',
    localContext:
      'Karnataka combines a tech-driven Bangalore with traditional towns across the state. Clients seek clarity on career, marriage timing, and family matters while balancing modern and traditional life.',
    timezoneSummary: 'IST (UTC+5:30)',
    schedulingNote: SCHEDULING_24_7,
    languagesNote: 'Consultations are conducted in English and Hindi.',
    keyFocusAreas: [
      {
        title: 'Career & Tech Timing',
        description: 'Chart review for IT professionals and startup entrepreneurs in Karnataka.',
      },
      {
        title: 'Marriage & Compatibility',
        description: 'Kundli matching and marriage timing guidance for families across the state.',
      },
      {
        title: 'Family & Wellbeing',
        description: 'Spiritual guidance for household peace and balance.',
      },
    ],
    featuredServiceSlugs: [
      'job-business-problem-solution',
      'marriage-problem-solution',
      'inter-caste-love-marriage-guidance',
      'family-problem-solution',
    ],
    relatedLocationSlugs: [
      'astrologer-in-bangalore',
      'astrologer-in-india',
    ],
    faqs: [
      {
        question: 'Is online consultation available across Karnataka?',
        answer:
          'Yes. Residents anywhere in Karnataka can book an online session.',
      },
      {
        question: 'Can I consult in English?',
        answer:
          'Yes. English and Hindi are both available.',
      },
    ],
    published: true,
  },
  {
    slug: 'tamil-nadu',
    urlSlug: 'astrologer-in-tamil-nadu',
    name: 'Tamil Nadu',
    alternateNames: ['Chennai', 'Coimbatore', 'Madurai', 'Trichy', 'Salem'],
    kind: 'india-location',
    parentCountryName: 'India',
    parentCountryUrlSlug: 'astrologer-in-india',
    seoTitle: 'Vedic Astrologer in Tamil Nadu | Astro Naveen Sharma',
    seoDescription:
      'Online Vedic astrology consultation across Tamil Nadu including Chennai, Coimbatore, Madurai, and Trichy for Kundli, marriage, and career guidance.',
    h1: 'Online Vedic Astrology Consultation in Tamil Nadu',
    heroEyebrow: 'ONLINE CONSULTATION IN TAMIL NADU',
    intro:
      'Residents across Tamil Nadu—including Chennai, Coimbatore, Madurai, Trichy, and Salem—can consult Astro Naveen Sharma online for personalised Vedic astrology guidance.',
    localContext:
      'Tamil Nadu’s deep respect for tradition combines with modern career and family questions. Online sessions offer private, clear English consultations for marriage, career, and family matters.',
    timezoneSummary: 'IST (UTC+5:30)',
    schedulingNote: SCHEDULING_24_7,
    languagesNote: 'Clear English (and Hindi upon request).',
    keyFocusAreas: [
      {
        title: 'Horoscope & Marriage Matching',
        description: 'Thorough birth-chart and Navamsha compatibility evaluation.',
      },
      {
        title: 'Career & IT Transitions',
        description: 'Reflective timing guidance for job moves and overseas projects.',
      },
      {
        title: 'Family Peace & Wellbeing',
        description: 'Calm spiritual guidance aligned with traditional values.',
      },
    ],
    featuredServiceSlugs: [
      'marriage-problem-solution',
      'job-business-problem-solution',
      'family-problem-solution',
    ],
    relatedLocationSlugs: [
      'astrologer-in-chennai',
      'astrologer-in-india',
    ],
    faqs: [
      {
        question: 'Are consultations for Tamil Nadu clients conducted in English?',
        answer:
          'Yes. Astro Naveen Sharma conducts consultations fluently in English.',
      },
      {
        question: 'Is online booking available in smaller Tamil Nadu towns?',
        answer:
          'Yes. Any resident with internet access can book an online session.',
      },
    ],
    published: true,
  },
  {
    slug: 'kolkata',
    urlSlug: 'astrologer-in-kolkata',
    name: 'Kolkata',
    alternateNames: ['Calcutta'],
    kind: 'india-location',
    parentCountryName: 'India',
    parentCountryUrlSlug: 'astrologer-in-india',
    seoTitle: 'Vedic Astrologer in Kolkata | Astro Naveen Sharma',
    seoDescription:
      'Online Vedic astrology consultation in Kolkata for marriage, career, family, and Kundli compatibility guidance.',
    h1: 'Online Vedic Astrology Consultation in Kolkata',
    heroEyebrow: 'ONLINE CONSULTATION IN KOLKATA',
    intro:
      'Residents of Kolkata can connect online with Astro Naveen Sharma for confidential Vedic astrology consultations on marriage, career, family harmony, and Kundli reading.',
    localContext:
      'Kolkata’s cultural richness and family-centred society bring questions about marriage timing, career stability, and household harmony. Online sessions offer private access from home.',
    timezoneSummary: 'IST (UTC+5:30)',
    schedulingNote: SCHEDULING_24_7,
    languagesNote: 'Consultations are conducted in English and Hindi.',
    keyFocusAreas: [
      {
        title: 'Marriage & Family',
        description: 'Kundli matching and marriage timing guidance for Kolkata families.',
      },
      {
        title: 'Career & Business',
        description: 'Vedic perspective on job transitions and business decisions.',
      },
      {
        title: 'Family Harmony',
        description: 'Guidance for household peace and generational understanding.',
      },
    ],
    featuredServiceSlugs: [
      'marriage-problem-solution',
      'husband-wife-problem-solution',
      'job-business-problem-solution',
      'family-problem-solution',
    ],
    relatedLocationSlugs: [
      'astrologer-in-india',
    ],
    faqs: [
      {
        question: 'Can I book from Kolkata without visiting in person?',
        answer:
          'Yes. All consultations for Kolkata residents are conducted online.',
      },
      {
        question: 'Is Hindi supported?',
        answer:
          'Yes, consultations are available in both Hindi and English.',
      },
    ],
    published: true,
  },
  {
    slug: 'andhra-pradesh',
    urlSlug: 'astrologer-in-andhra-pradesh',
    name: 'Andhra Pradesh',
    alternateNames: ['Visakhapatnam', 'Vijayawada', 'Guntur', 'Tirupati'],
    kind: 'india-location',
    parentCountryName: 'India',
    parentCountryUrlSlug: 'astrologer-in-india',
    seoTitle: 'Vedic Astrologer in Andhra Pradesh | Astro Naveen Sharma',
    seoDescription:
      'Personalised online Vedic astrology consultation across Andhra Pradesh including Visakhapatnam, Vijayawada, and Guntur for Kundli and marriage timing.',
    h1: 'Online Vedic Astrology Consultation in Andhra Pradesh',
    heroEyebrow: 'ONLINE CONSULTATION IN ANDHRA PRADESH',
    intro:
      'Individuals and families across Andhra Pradesh—including Visakhapatnam, Vijayawada, Guntur, and Tirupati—can connect online with Astro Naveen Sharma for confidential Vedic astrology guidance.',
    localContext:
      'Andhra Pradesh combines coastal cities with traditional towns, bringing questions about marriage matching, career moves, and family matters. Online sessions make Jyotish accessible statewide.',
    timezoneSummary: 'IST (UTC+5:30)',
    schedulingNote: SCHEDULING_24_7,
    languagesNote: 'Consultations are conducted in English and Hindi.',
    keyFocusAreas: [
      {
        title: 'Marriage & Kundli Matching',
        description: 'Compatibility and timing guidance for couples across Andhra Pradesh.',
      },
      {
        title: 'Career & Livelihood',
        description: 'Chart review for job changes and business decisions.',
      },
      {
        title: 'Family Peace',
        description: 'Spiritual guidance for household harmony.',
      },
    ],
    featuredServiceSlugs: [
      'marriage-problem-solution',
      'job-business-problem-solution',
      'family-problem-solution',
    ],
    relatedLocationSlugs: [
      'astrologer-in-hyderabad',
      'astrologer-in-india',
    ],
    faqs: [
      {
        question: 'Is online consultation available across Andhra Pradesh?',
        answer:
          'Yes. Residents anywhere in Andhra Pradesh can book an online session.',
      },
      {
        question: 'Can I consult in English?',
        answer:
          'Yes. English and Hindi are both available.',
      },
    ],
    published: true,
  },
  {
    slug: 'telangana',
    urlSlug: 'astrologer-in-telangana',
    name: 'Telangana',
    alternateNames: ['Hyderabad', 'Warangal', 'Nizamabad', 'Karimnagar'],
    kind: 'india-location',
    parentCountryName: 'India',
    parentCountryUrlSlug: 'astrologer-in-india',
    seoTitle: 'Vedic Astrologer in Telangana | Astro Naveen Sharma',
    seoDescription:
      'Online Vedic astrology consultation across Telangana including Hyderabad, Warangal, and Nizamabad for marriage compatibility, career, and family peace.',
    h1: 'Online Vedic Astrology Consultation in Telangana',
    heroEyebrow: 'ONLINE CONSULTATION IN TELANGANA',
    intro:
      'Residents across Telangana—including Hyderabad, Warangal, Nizamabad, and Karimnagar—can consult Astro Naveen Sharma online for personalised Vedic astrology guidance.',
    localContext:
      'Telangana blends Hyderabad’s tech sector with traditional family values across the state. Clients seek clarity on marriage, career, overseas plans, and family harmony through online consultations.',
    timezoneSummary: 'IST (UTC+5:30)',
    schedulingNote: SCHEDULING_24_7,
    languagesNote: 'Consultations are conducted in English and Hindi.',
    keyFocusAreas: [
      {
        title: 'Marriage & Family Alignment',
        description: 'Thoughtful Kundli matching and marriage timing guidance.',
      },
      {
        title: 'Global Career & Travel',
        description: 'Vedic chart perspective for professionals planning international assignments.',
      },
      {
        title: 'Business & Livelihood',
        description: 'Clear astrological review of favourable work cycles.',
      },
    ],
    featuredServiceSlugs: [
      'marriage-problem-solution',
      'visa-pr-problem-guidance',
      'job-business-problem-solution',
    ],
    relatedLocationSlugs: [
      'astrologer-in-hyderabad',
      'astrologer-in-india',
    ],
    faqs: [
      {
        question: 'Can parents in Telangana join a consultation with a child abroad?',
        answer:
          'Yes. Online video sessions make it simple for family members to connect together.',
      },
      {
        question: 'Which languages are available?',
        answer:
          'Consultations are available in English and Hindi.',
      },
    ],
    published: true,
  },
  {
    slug: 'uttar-pradesh',
    urlSlug: 'astrologer-in-uttar-pradesh',
    name: 'Uttar Pradesh',
    alternateNames: ['Lucknow', 'Kanpur', 'Varanasi', 'Agra', 'Allahabad', 'Prayagraj'],
    kind: 'india-location',
    parentCountryName: 'India',
    parentCountryUrlSlug: 'astrologer-in-india',
    seoTitle: 'Vedic Astrologer in Uttar Pradesh | Astro Naveen Sharma',
    seoDescription:
      'Online Vedic astrology consultation across Uttar Pradesh including Lucknow, Kanpur, Varanasi, and Agra for Kundli matching, marriage, and career.',
    h1: 'Online Vedic Astrology Consultation in Uttar Pradesh',
    heroEyebrow: 'ONLINE CONSULTATION IN UTTAR PRADESH',
    intro:
      'Individuals and families across Uttar Pradesh—including Lucknow, Kanpur, Varanasi, Agra, and Prayagraj—can connect online with Astro Naveen Sharma for authentic Vedic astrology guidance.',
    localContext:
      'Uttar Pradesh’s rich spiritual heritage combines with modern career and family questions. Online consultations offer private access without needing to travel to a metro.',
    timezoneSummary: 'IST (UTC+5:30)',
    schedulingNote: SCHEDULING_24_7,
    languagesNote: 'Hindi and English.',
    keyFocusAreas: [
      {
        title: 'Marriage & Family Traditions',
        description: 'Respectful Kundli analysis and guidance for family peace.',
      },
      {
        title: 'Business & Trade Guidance',
        description: 'Chart perspective on business cycles and steady decision-making.',
      },
      {
        title: 'Child & Educational Focus',
        description: 'Supportive Vedic perspective for parents and students.',
      },
    ],
    featuredServiceSlugs: [
      'family-problem-solution',
      'marriage-problem-solution',
      'job-business-problem-solution',
    ],
    relatedLocationSlugs: [
      'astrologer-in-kanpur',
      'astrologer-in-india',
    ],
    faqs: [
      {
        question: 'Is online consultation available in smaller towns across Uttar Pradesh?',
        answer:
          'Yes. Any resident in Uttar Pradesh with a phone or internet connection can book an online session.',
      },
      {
        question: 'Can I speak in Hindi during the consultation?',
        answer:
          'Yes, Hindi is warmly supported alongside English.',
      },
    ],
    published: true,
  },
];

export function getLocationByUrlSlug(urlSlug: string): LocationPageData | undefined {
  return LOCATIONS.find(
    (loc) => loc.published && loc.urlSlug.toLowerCase() === urlSlug.toLowerCase(),
  );
}

export function getCountryLocations(): LocationPageData[] {
  return LOCATIONS.filter((loc) => loc.published && loc.kind === 'country');
}

export function getIndiaLocations(): LocationPageData[] {
  return LOCATIONS.filter((loc) => loc.published && loc.kind === 'india-location');
}

export function getLocationsBySlugs(urlSlugs: string[]): LocationPageData[] {
  return urlSlugs
    .map((slug) => getLocationByUrlSlug(slug))
    .filter((item): item is LocationPageData => Boolean(item));
}

