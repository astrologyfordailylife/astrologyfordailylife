import type { ServiceItem } from '@/types/service';

export const SERVICE_CATEGORY_ARTWORK: Record<
  ServiceItem['category'],
  { src: string; alt: string }
> = {
  'Relationships & Marriage': {
    src: '/images/vedic-relationship-compatibility-kundli.svg',
    alt: 'Vedic birth chart compatibility diagram for relationship and marriage consultations',
  },
  'Family & Life': {
    src: '/images/vedic-family-guidance-north-star.svg',
    alt: 'North Star and home constellation artwork for family harmony and life guidance',
  },
  'Career & Global': {
    src: '/images/vedic-career-dashamsha-guidance.svg',
    alt: 'Ascending steps and Dashamsha chart illustration for career and global guidance',
  },
};

const SERVICE_ARTWORK_BY_SLUG: Record<string, { src: string; alt: string }> = {
  'love-problem-solution': {
    src: '/images/vedic-love-relationship-kundli-consultation.jpg',
    alt: 'Two traditional Vedic Kundli birth charts with red rose petals and brass diya for love problem solution and relationship compatibility',
  },
  'husband-wife-problem-solution': {
    src: '/images/vedic-husband-wife-harmony-astrology.jpg',
    alt: 'Two hammered brass chai cups, white jasmine blossoms, lit diya, and folded Kundli chart on teakwood for husband-wife harmony guidance',
  },
  'inter-caste-love-marriage-guidance': {
    src: '/images/vedic-inter-caste-marriage-harmony.svg',
    alt: 'Intertwined celestial rings and sacred lotus geometry representing inter-caste love marriage compatibility and family harmony',
  },
  'marriage-problem-solution': {
    src: '/images/vedic-marriage-timing-muhurat-astrology.jpg',
    alt: 'Sacred brass kalash, marigold flowers, and Vedic Kundli chart for marriage timing and Ashtakoota matching guidance',
  },
  'divorce-separation-guidance': {
    src: '/images/vedic-separation-clarity-counsel.svg',
    alt: 'Balanced scales and guiding star geometry representing calm divorce and separation clarity guidance',
  },
  'family-problem-solution': {
    src: '/images/vedic-journal-cover.jpg',
    alt: 'Sacred Vedic books, wooden prayer mala, and brass compass representing family harmony and domestic peace guidance',
  },
  'black-magic-spiritual-guidance': {
    src: '/images/vedic-spiritual-protection-yantra.svg',
    alt: 'Sacred geometric Sri Yantra and protective golden rings for ethical spiritual protection and peace of mind',
  },
  'child-family-guidance': {
    src: '/images/vedic-child-family-blessings.svg',
    alt: 'Radiant star and protective celestial arcs representing child birth timing and family blessings consultation',
  },
  'health-wellbeing-astrology-guidance': {
    src: '/images/vedic-health-wellbeing-ayurveda-jyotish.svg',
    alt: 'Harmonious planetary rings and central lotus symbolizing health and wellbeing planetary transit guidance',
  },
  'visa-pr-problem-guidance': {
    src: '/images/nri-global-online-vedic-astrology-consultation.jpg',
    alt: 'Laptop displaying a Vedic Kundli birth chart beside an antique globe and diya for foreign travel, visa, and PR astrology guidance',
  },
  'job-business-problem-solution': {
    src: '/images/vedic-career-business-dashamsha-astrology.jpg',
    alt: 'Gold-ink Vedic Dashamsha D-10 chart, brass compass, and fountain pen on a dark walnut desk for job and business astrology',
  },
};

export function getServiceArtwork(service: ServiceItem): {
  src: string;
  alt: string;
} {
  return (
    SERVICE_ARTWORK_BY_SLUG[service.slug] ??
    SERVICE_CATEGORY_ARTWORK[service.category]
  );
}

export const SERVICES: ServiceItem[] = [
  {
    slug: 'love-problem-solution',
    title: 'Love Problem Solution & Relationship Guidance',
    shortTitle: 'Love Problem Solution',
    category: 'Relationships & Marriage',
    icon: 'Heart',
    seoTitle: 'Love Problem Astrology Guidance | Astro Naveen Sharma',
    seoDescription:
      'Personalised online Vedic astrology consultation for love relationship misunderstandings, emotional distance, and compatibility clarity.',
    shortSummary:
      'Thoughtful Vedic horoscope perspective for misunderstandings, emotional distance, and relationship compatibility.',
    overview:
      'Relationships go through seasons of closeness and moments of uncertainty. When recurring misunderstandings, communication gaps, or sudden emotional distance create distress, a personalised Vedic astrology consultation offers a calm space to reflect on planetary timings, compatibility patterns, and constructive ways forward.',
    concernsAddressed: [
      'Recurring arguments or unspoken communication barriers between partners',
      'Emotional distance, trust uncertainty, or shifting priorities',
      'Assessing long-term compatibility before making a commitment',
      'Understanding challenging planetary periods (Dasha) affecting harmony',
    ],
    consultationApproach:
      'Astro Naveen Sharma examines the 5th, 7th, and 11th houses along with Venus, Moon, and active Dasha periods in both partners’ birth charts (when available) to explain emotional tendencies and timing.',
    whatToExpect: [
      'A confidential, judgement-free one-on-one discussion of your relationship situation',
      'Clear explanation of compatibility dynamics without fear-based predictions',
      'Practical reflection and traditional spiritual practices focused on inner calm and patience',
    ],
    ethicalBoundary:
      'Vedic astrology provides spiritual perspective and personal clarity. It does not claim to control another person’s free will or guarantee specific romantic outcomes.',
    relatedSlugs: [
      'inter-caste-love-marriage-guidance',
      'husband-wife-problem-solution',
      'marriage-problem-solution',
    ],
    faqs: [
      {
        question: 'Do I need my partner’s birth details for a love consultation?',
        answer:
          'Having both birth charts helps with compatibility analysis, but if you only have your own birth details, Astro Naveen Sharma can still review your chart and relationship timing.',
      },
      {
        question: 'Is my relationship discussion kept private?',
        answer:
          'Yes. Every relationship consultation is strictly confidential and conducted privately online.',
      },
    ],
  },
  {
    slug: 'husband-wife-problem-solution',
    title: 'Husband Wife Problem Solution & Married Life Guidance',
    shortTitle: 'Husband Wife Problems',
    category: 'Relationships & Marriage',
    icon: 'Users',
    seoTitle: 'Husband Wife Problem Solution | Astro Naveen Sharma',
    seoDescription:
      'Confidential Vedic astrology consultation for married couples navigating communication gaps, trust concerns, and household harmony.',
    shortSummary:
      'Calm, respectful Vedic guidance for married couples seeking better understanding, patience, and household peace.',
    overview:
      'Marriage brings two individuals, families, and life rhythms together. Over time, career stress, extended-family expectations, or differing temperaments can strain daily harmony. A married life consultation looks at the deeper planetary influences shaping communication and mutual respect.',
    concernsAddressed: [
      'Frequent disagreements over daily responsibilities or finances',
      'Growing emotional silence or feeling unheard in marriage',
      'External family pressures affecting spousal closeness',
      'Navigating difficult transit phases such as Saturn or Rahu-Ketu periods',
    ],
    consultationApproach:
      'By analysing the 7th house, Navamsha (D-9) chart, and Moon-Mercury communication indicators, Astro Naveen Sharma helps identify why friction arises during certain periods and how patience and mindful dialogue can be supported.',
    whatToExpect: [
      'Balanced, respectful insights that honour both partners’ dignity',
      'Understanding of favourable and sensitive time windows in married life',
      'Simple, non-disruptive spiritual remedies aligned with daily routine',
    ],
    ethicalBoundary:
      'Consultations offer traditional spiritual perspective. In situations involving severe conflict or safety concerns, seeking qualified family counselling or legal support is always encouraged.',
    relatedSlugs: [
      'love-problem-solution',
      'family-problem-solution',
      'divorce-separation-guidance',
    ],
    faqs: [
      {
        question: 'Can one spouse book a consultation individually?',
        answer:
          'Yes. Many individuals book a private session on their own to gain clarity and perspective before speaking with their spouse.',
      },
      {
        question: 'Are the suggested spiritual practices difficult to follow abroad?',
        answer:
          'No. Astro Naveen Sharma recommends simple, practical observances suitable for modern households in India and overseas.',
      },
    ],
  },
  {
    slug: 'inter-caste-love-marriage-guidance',
    title: 'Inter-Caste Love Marriage Guidance',
    shortTitle: 'Inter-Caste Love Marriage',
    category: 'Relationships & Marriage',
    icon: 'Sparkles',
    seoTitle: 'Inter-Caste Love Marriage Guidance | Astro Naveen Sharma',
    seoDescription:
      'Vedic astrology consultation for couples facing family opposition or timing concerns around inter-caste or inter-community love marriage.',
    shortSummary:
      'Supportive astrological perspective for couples navigating family acceptance, timing, and marriage compatibility.',
    overview:
      'Choosing a life partner across different communities or backgrounds often brings emotional strain when family expectations differ. This consultation helps couples assess compatibility calmly and understand planetary timings for constructive family conversations.',
    concernsAddressed: [
      'Parental or extended-family hesitation around love marriage',
      'Uncertainty over the right time to initiate family discussions',
      'Kundli compatibility questions raised by elders',
      'Maintaining emotional steadiness while awaiting family consensus',
    ],
    consultationApproach:
      'Astro Naveen Sharma reviews the 5th-7th house connection, 9th house (elders and dharma), and Ashtakoota/Navamsha compatibility to provide a clear, grounded overview of strengths and sensitivities.',
    whatToExpect: [
      'Honest compatibility review beyond superficial score-matching',
      'Guidance on auspicious timing windows for family dialogue',
      'Respectful spiritual guidance focused on harmony and patience',
    ],
    ethicalBoundary:
      'Astrology cannot force family members’ decisions or guarantee parental approval, but it helps you prepare with clarity, patience, and respectful timing.',
    relatedSlugs: [
      'love-problem-solution',
      'marriage-problem-solution',
      'family-problem-solution',
    ],
    faqs: [
      {
        question: 'Can Kundli matching still be done for inter-caste couples?',
        answer:
          'Yes. Vedic chart compatibility evaluates planetary harmony, temperament, and life-path alignment regardless of community or background.',
      },
      {
        question: 'What if our families have differing opinions on astrology?',
        answer:
          'Astro Naveen Sharma explains chart insights in plain, respectful language so you can understand the core compatibility factors without unnecessary fear.',
      },
    ],
  },
  {
    slug: 'family-problem-solution',
    title: 'Family Problem Solution & Household Harmony',
    shortTitle: 'Family Problems',
    category: 'Family & Life',
    icon: 'Home',
    seoTitle: 'Family Problem Astrology Guidance | Astro Naveen Sharma',
    seoDescription:
      'Online Vedic astrology consultation for family disputes, generational misunderstandings, and restoring peace at home.',
    shortSummary:
      'Compassionate Vedic guidance for household disputes, generational gaps, and restoring calm within the family.',
    overview:
      'Extended-family dynamics, property or responsibility disagreements, and generational differences can weigh heavily on peace of mind. A family consultation looks at the broader planetary influences affecting the 2nd and 4th houses of home and lineage.',
    concernsAddressed: [
      'Ongoing tension between parents, siblings, or in-laws',
      'Restlessness or lack of peace within the household environment',
      'Communication breakdowns across generations',
      'Stress during major family transitions or shared decisions',
    ],
    consultationApproach:
      'By reviewing the 2nd house (kutumba/family), 4th house (home peace), and Moon placements, Astro Naveen Sharma offers perspective on why tensions peak during specific transits and how calm can be cultivated.',
    whatToExpect: [
      'A thoughtful, non-judgemental listening ear for complex family dynamics',
      'Clarity on planetary cycles influencing household stress',
      'Peace-oriented traditional remedies easy to practice at home',
    ],
    ethicalBoundary:
      'For legal property disputes or severe interpersonal conflict, qualified legal or mediation professionals should always be consulted alongside personal spiritual reflection.',
    relatedSlugs: [
      'husband-wife-problem-solution',
      'child-family-guidance',
      'marriage-problem-solution',
    ],
    faqs: [
      {
        question: 'Can I ask about multiple family members in one session?',
        answer:
          'Yes. You may share birth details for key family members when booking so Astro Naveen Sharma can review the household context.',
      },
      {
        question: 'Is this service available for NRIs living away from parents?',
        answer:
          'Yes. Many overseas clients consult regarding family harmony across time zones and long-distance responsibilities.',
      },
    ],
  },
  {
    slug: 'black-magic-spiritual-guidance',
    title: 'Black Magic Concerns & Spiritual Protection Guidance',
    shortTitle: 'Black Magic Concerns',
    category: 'Family & Life',
    icon: 'ShieldCheck',
    seoTitle: 'Black Magic Concerns & Spiritual Guidance | Astro Naveen Sharma',
    seoDescription:
      'Ethical, grounded Vedic spiritual guidance for individuals feeling unsettled by negative energy concerns or unexplained heaviness.',
    shortSummary:
      'Grounded, ethical spiritual guidance for overcoming fear, restlessness, and concerns about negative influences.',
    overview:
      'When multiple areas of life feel unsettled at once, some people worry about negative energy or ill-intent. Astro Naveen Sharma addresses these concerns with calm, ethical clarity—never using fear, superstition, or dramatic claims.',
    concernsAddressed: [
      'Persistent anxiety or feeling weighed down by negative surroundings',
      'Worry about envy, conflict, or unsettling experiences at home',
      'Desire for traditional Vedic prayers, mantra discipline, and mental peace',
      'Understanding challenging Rahu, Ketu, or Saturn transits calmly',
    ],
    consultationApproach:
      'Rather than jumping to supernatural conclusions, Astro Naveen Sharma first examines your horoscope for stressful planetary periods (such as Sade Sati or Rahu-Ketu dashas) and offers uplifting, traditional Vedic spiritual practices.',
    whatToExpect: [
      'Calm, rational, and reassuring conversation free from fear-mongering',
      'Clear distinction between planetary stress periods and personal wellbeing needs',
      'Simple, ethical spiritual practices focused on positivity and inner strength',
    ],
    ethicalBoundary:
      'We never diagnose curses, frighten clients, guarantee removal of supernatural forces, or pressure anyone into expensive rituals. Persistent distress should also be discussed with a qualified healthcare or mental-health professional.',
    relatedSlugs: [
      'health-wellbeing-astrology-guidance',
      'family-problem-solution',
      'job-business-problem-solution',
    ],
    faqs: [
      {
        question: 'Will I be asked to pay for expensive rituals?',
        answer:
          'No. Astro Naveen Sharma believes in transparent, ethical guidance and never pressures clients into costly or fear-driven rituals.',
      },
      {
        question: 'How does Vedic astrology view negative energy concerns?',
        answer:
          'Often, intense planetary transits create mental heaviness or obstacles. Understanding these cycles alongside calming spiritual habits helps restore confidence and clarity.',
      },
    ],
  },
  {
    slug: 'visa-pr-problem-guidance',
    title: 'Visa, PR & Foreign Settlement Astrology Guidance',
    shortTitle: 'Visa & PR Guidance',
    category: 'Career & Global',
    icon: 'Plane',
    seoTitle: 'Visa & PR Astrology Guidance | Astro Naveen Sharma',
    seoDescription:
      'Vedic astrology consultation for foreign travel, overseas relocation timing, and permanent residency reflection—presented honestly without legal claims.',
    shortSummary:
      'Vedic chart perspective on overseas relocation timing, 9th and 12th house indicators, and career transitions abroad.',
    overview:
      'Planning to study, work, or settle abroad involves patience, documentation, and emotional resilience. Many individuals seek a Vedic astrology perspective on their 9th and 12th houses to understand favourable periods for relocation and international opportunities.',
    concernsAddressed: [
      'Understanding planetary combinations linked with overseas travel (9th & 12th houses)',
      'Timing perspectives while awaiting international career or study transitions',
      'Adjusting emotionally to life in Canada, Australia, the UK, USA, or New Zealand',
      'Balancing family expectations in India with overseas settlement plans',
    ],
    consultationApproach:
      'Astro Naveen Sharma analyses the 4th, 9th, and 12th houses along with Rahu and Dasha transitions to discuss periods traditionally associated with travel, distance from birthplace, and adaptability.',
    whatToExpect: [
      'Honest astrological timing perspective on foreign travel indicators',
      'Supportive spiritual guidance for patience during lengthy administrative waits',
      'Clear explanation of chart factors without false promises',
    ],
    ethicalBoundary:
      'Important: Vedic astrology consultation is NOT immigration, legal, or visa advice. Astro Naveen Sharma never guarantees visa approval, PR approval, or immigration outcomes. Always consult a licensed immigration lawyer or registered consultant for official applications.',
    relatedSlugs: [
      'job-business-problem-solution',
      'family-problem-solution',
      'marriage-problem-solution',
    ],
    faqs: [
      {
        question: 'Can astrology guarantee my visa or PR approval?',
        answer:
          'No. No astrologer can guarantee visa or permanent residency outcomes. Official decisions depend strictly on government criteria and your legal documentation.',
      },
      {
        question: 'What does a foreign settlement reading actually cover?',
        answer:
          'It explores traditional planetary indicators for travel, overseas work, and timing cycles so you can reflect on your plans with calm and preparedness.',
      },
    ],
  },
  {
    slug: 'marriage-problem-solution',
    title: 'Marriage Problem Solution & Compatibility Consultation',
    shortTitle: 'Marriage Problems',
    category: 'Relationships & Marriage',
    icon: 'Gem',
    seoTitle: 'Marriage Problem Solution & Compatibility | Astro Naveen Sharma',
    seoDescription:
      'Online Vedic astrology consultation for marriage delays, Kundli matching, and pre-marital compatibility clarity.',
    shortSummary:
      'Detailed Janam Kundli and Navamsha analysis for marriage delays, partner compatibility, and timing clarity.',
    overview:
      'Whether you are experiencing unexpected delays in finding a suitable partner or evaluating a marriage proposal, Vedic astrology offers a structured framework for understanding readiness, temperament, and compatibility.',
    concernsAddressed: [
      'Prolonged delays in marriage despite sincere efforts',
      'Comprehensive Kundli Milan beyond basic Guna scores',
      'Clarifying Manglik (Kuja Dosha) concerns without unnecessary alarm',
      'Understanding favourable planetary windows for marriage',
    ],
    consultationApproach:
      'Astro Naveen Sharma looks closely at the 7th house, Jupiter/Venus strength, Navamsha chart, and current Mahadasha-Antardasha periods to give a balanced, modern interpretation of marriage timing and compatibility.',
    whatToExpect: [
      'Clear, demystified explanation of Kundli matching and Manglik factors',
      'Realistic timing perspectives based on planetary periods',
      'Respectful guidance for both individuals and their families',
    ],
    ethicalBoundary:
      'Astrological compatibility is a reflective guide, not a rigid verdict. Mutual respect, shared values, and open communication remain essential to any marriage.',
    relatedSlugs: [
      'inter-caste-love-marriage-guidance',
      'husband-wife-problem-solution',
      'love-problem-solution',
    ],
    faqs: [
      {
        question: 'Does a low Guna Milan score mean marriage is impossible?',
        answer:
          'Not necessarily. Guna Milan is only one part of Vedic compatibility; Navamsha strength, planetary placements, and temperament must also be evaluated.',
      },
      {
        question: 'Can you clarify Manglik Dosha fears?',
        answer:
          'Yes. Many people worry unnecessarily about Manglik indications. Astro Naveen Sharma explains whether a placement is truly active or naturally balanced in the chart.',
      },
    ],
  },
  {
    slug: 'child-family-guidance',
    title: 'Child & Family Wellbeing Guidance',
    shortTitle: 'Child & Family Concerns',
    category: 'Family & Life',
    icon: 'Baby',
    seoTitle: 'Child & Family Astrology Guidance | Astro Naveen Sharma',
    seoDescription:
      'Supportive Vedic astrology consultation for parents seeking perspective on family planning timing, education focus, and household harmony.',
    shortSummary:
      'Warm, supportive Vedic perspective for parents on family harmony, educational focus, and generational understanding.',
    overview:
      'Parents naturally care deeply about their children’s happiness, focus, and peaceful upbringing. This consultation offers traditional Vedic perspective on the 5th house, family harmony, and supportive spiritual routines at home.',
    concernsAddressed: [
      'Understanding planetary timing around family expansion',
      'Supporting a calm, encouraging study and home environment',
      'Bridging communication gaps between parents and growing children',
      'Creating peaceful daily spiritual habits for the family',
    ],
    consultationApproach:
      'Astro Naveen Sharma reviews the 5th house, Jupiter, and Mercury placements to discuss temperament, learning styles, and supportive family timing in a calm, reassuring manner.',
    whatToExpect: [
      'Respectful, parent-friendly guidance without alarming predictions',
      'Insights into temperament and supportive communication approaches',
      'Simple, uplifting family spiritual practices',
    ],
    ethicalBoundary:
      'Important: Astrology does not provide medical, fertility, psychological, or developmental diagnoses. Always consult qualified paediatricians, educators, or healthcare specialists for any health or developmental concerns.',
    relatedSlugs: [
      'family-problem-solution',
      'husband-wife-problem-solution',
      'health-wellbeing-astrology-guidance',
    ],
    faqs: [
      {
        question: 'Can astrology tell me my child’s exact future career?',
        answer:
          'Astrology highlights natural inclinations and strengths, which can complement—never replace—a child’s own interests and educational guidance.',
      },
      {
        question: 'Should we rely on astrology for child health or fertility?',
        answer:
          'No. Medical and developmental matters must always be guided by qualified healthcare professionals.',
      },
    ],
  },
  {
    slug: 'divorce-separation-guidance',
    title: 'Divorce & Separation Guidance',
    shortTitle: 'Divorce & Separation Astrology',
    category: 'Relationships & Marriage',
    icon: 'Scale',
    seoTitle: 'Divorce & Separation Astrology Guidance | Astro Naveen Sharma',
    seoDescription:
      'Sensitive, confidential Vedic astrology consultation for individuals navigating separation, marital crossroads, or post-separation clarity.',
    shortSummary:
      'Sensitive, non-judgemental consultation for individuals navigating marital crossroads, separation, or emotional healing.',
    overview:
      'Facing separation or divorce is one of life’s most emotionally demanding transitions. Whether you are seeking clarity during a period of estrangement or looking for steadiness as you rebuild your life, Astro Naveen Sharma offers a compassionate, confidential space.',
    concernsAddressed: [
      'Emotional uncertainty during marital separation or legal proceedings',
      'Understanding planetary periods behind sudden relationship strain',
      'Finding inner calm and clarity for future life decisions',
      'Reflective guidance before considering a fresh chapter in life',
    ],
    consultationApproach:
      'With utmost sensitivity, Astro Naveen Sharma reviews the 7th, 8th, and 12th houses alongside current Dasha cycles to help you understand emotional patterns and upcoming phases of stability.',
    whatToExpect: [
      'Deeply respectful, confidential conversation without judgement',
      'Honest perspective without false promises or emotional pressure',
      'Grounding spiritual practices to support emotional resilience',
    ],
    ethicalBoundary:
      'We do not promise to prevent divorce, force reconciliation, or influence another person’s legal or personal decisions. Always work with a qualified family lawyer for legal matters.',
    relatedSlugs: [
      'husband-wife-problem-solution',
      'family-problem-solution',
      'health-wellbeing-astrology-guidance',
    ],
    faqs: [
      {
        question: 'Will my privacy be protected if I am going through a separation?',
        answer:
          'Absolutely. All consultations are strictly private, and your personal circumstances are never disclosed.',
      },
      {
        question: 'Can you advise on legal divorce proceedings?',
        answer:
          'No. Legal rights, custody, and settlements must always be handled by a qualified family law attorney.',
      },
    ],
  },
  {
    slug: 'health-wellbeing-astrology-guidance',
    title: 'Health & Wellbeing Astrology Guidance',
    shortTitle: 'Health & Wellbeing Guidance',
    category: 'Family & Life',
    icon: 'Sun',
    seoTitle: 'Health & Wellbeing Astrology Guidance | Astro Naveen Sharma',
    seoDescription:
      'Holistic Vedic astrology perspective on mental peace, stress cycles, and lifestyle balance—complementing professional healthcare.',
    shortSummary:
      'Reflective Vedic perspective on stress cycles, inner balance, and mindful daily routines alongside medical care.',
    overview:
      'Periods of intense work pressure or emotional strain often affect sleep, energy, and peace of mind. Vedic astrology looks at the Lagna (ascendant), Moon, and 6th house cycles to encourage mindful routines and spiritual calm.',
    concernsAddressed: [
      'Recurring periods of mental restlessness or low motivation',
      'Understanding stressful planetary transits affecting daily rhythm',
      'Cultivating spiritual discipline, meditation, and emotional balance',
      'Aligning daily habits with calmer, more grounded routines',
    ],
    consultationApproach:
      'Astro Naveen Sharma examines the Ascendant, Moon strength, and planetary transits to highlight periods where rest, mindfulness, and steady routines are especially beneficial.',
    whatToExpect: [
      'Calm discussion focused on holistic wellbeing and peace of mind',
      'Simple lifestyle and spiritual mindfulness suggestions',
      'Respectful, grounded perspective free of medical claims',
    ],
    ethicalBoundary:
      'Important: Vedic astrology is NOT a medical diagnosis, treatment, or substitute for professional healthcare. Never stop prescribed medication or delay seeing a qualified doctor.',
    relatedSlugs: [
      'black-magic-spiritual-guidance',
      'family-problem-solution',
      'job-business-problem-solution',
    ],
    faqs: [
      {
        question: 'Can astrology diagnose an illness or replace my doctor?',
        answer:
          'No. Always consult licensed physicians or mental-health professionals for diagnosis, treatment, and medical advice.',
      },
      {
        question: 'How does an astrology wellbeing session help?',
        answer:
          'It offers reflective insight into stressful life phases and encourages calming spiritual routines that support emotional steadiness.',
      },
    ],
  },
  {
    slug: 'job-business-problem-solution',
    title: 'Job & Business Problem Solution',
    shortTitle: 'Job & Business Guidance',
    category: 'Career & Global',
    icon: 'Briefcase',
    seoTitle: 'Job & Business Astrology Guidance | Astro Naveen Sharma',
    seoDescription:
      'Online Vedic astrology consultation for career crossroads, workplace stability, and business timing clarity.',
    shortSummary:
      'Strategic Vedic chart insight for career transitions, workplace stability, and entrepreneurial timing.',
    overview:
      'Whether you are weighing a career change, navigating workplace uncertainty, or planning a new business venture, timing and clarity matter. A career and business consultation examines the 10th house of profession, 2nd and 11th houses of livelihood, and active planetary periods.',
    concernsAddressed: [
      'Feeling stagnant in your current role or considering a career pivot',
      'Workplace friction or uncertainty during organisational changes',
      'Evaluating timing for starting or restructuring a business',
      'Understanding partnership compatibility in business ventures',
    ],
    consultationApproach:
      'Astro Naveen Sharma analyses the Dashamsha (D-10) career chart, 10th house lord, and Saturn/Mercury/Jupiter transits to discuss favourable phases for effort, skill-building, and measured decisions.',
    whatToExpect: [
      'Structured review of your career and business planetary indicators',
      'Clarity on timing windows for new initiatives or patience',
      'Grounded spiritual guidance to support focus and confidence',
    ],
    ethicalBoundary:
      'Astrology does not guarantee job offers, promotions, investment returns, or business profits. Professional financial, legal, and market due diligence remain essential.',
    relatedSlugs: [
      'visa-pr-problem-guidance',
      'family-problem-solution',
      'health-wellbeing-astrology-guidance',
    ],
    faqs: [
      {
        question: 'Can this consultation help me choose between two career paths?',
        answer:
          'Astro Naveen Sharma can highlight natural strengths and planetary alignments in your chart to complement your own skills and professional research.',
      },
      {
        question: 'Do you give stock market or investment tips?',
        answer:
          'No. We do not provide financial or investment advice. Consultations focus on personal career timing and spiritual clarity.',
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}

export function getRelatedServices(slugs: string[]): ServiceItem[] {
  return slugs
    .map((slug) => getServiceBySlug(slug))
    .filter((item): item is ServiceItem => Boolean(item));
}

