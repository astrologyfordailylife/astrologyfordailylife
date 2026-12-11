import type { FaqItem } from '@/types/site';

export const HOMEPAGE_FAQS: FaqItem[] = [
  {
    question: 'How does an online astrology consultation work?',
    answer:
      'Submit an appointment enquiry with your birth details (date, time, and place of birth, if known) and your main question. Our coordinator schedules a private voice or video session suited to your time zone, during which Astro Naveen Sharma analyses your Janam Kundli, Navamsha, and planetary Dasha periods and shares clear, practical spiritual guidance.',
  },
  {
    question: 'Can I consult an astrologer near me online from any city or country?',
    answer:
      'Yes. Whether you are searching for a trusted astrologer near you in Mumbai, Delhi NCR, Gurugram, Chandigarh, Bangalore, Hyderabad, or Chennai, or living abroad in Canada, Australia, the UK, the USA, or New Zealand, you can connect directly online with Astro Naveen Sharma at Astrology For Daily Life without travelling.',
  },
  {
    question: 'What is included in a Kundli reading and marriage compatibility check?',
    answer:
      'A Kundli and marriage compatibility consultation evaluates both birth charts holistically—reviewing the 7th house, Venus and Moon placements, Navamsha (D-9) strength, Ashtakoota Guna Milan, and active Dasha timelines—to give balanced clarity on temperament, timing, and relationship harmony.',
  },
  {
    question: 'Can astrology help with love and marriage problems?',
    answer:
      'Astrology does not control another person’s choices, but it can show compatibility patterns, emotional tendencies, and the planetary timing behind recurring friction or delay. Many clients use a session to understand what is happening in their relationship before deciding how to move forward.',
  },
  {
    question: 'Are my personal details and discussions kept confidential?',
    answer:
      'Yes. Confidentiality is central to every consultation. Your birth particulars, relationship or family concerns, and personal questions are treated with strict privacy and are never shared with third parties.',
  },
  {
    question: 'What areas of life can I discuss during a session?',
    answer:
      'Consultations cover love and relationship concerns, husband-wife harmony, marriage timing and Kundli matching, inter-caste love marriage discussions, family peace, career and business decisions, foreign settlement or visa timing perspectives, and holistic spiritual wellbeing.',
  },
  {
    question: 'How are consultation fees and appointment confirmations handled?',
    answer:
      'Submitting the online form registers your consultation enquiry. Consultation fees, available time slots, and confirmed appointment details are shared directly once your enquiry is reviewed and matched with an open session.',
  },
  {
    question: 'Does astrology replace medical, legal, or immigration advice?',
    answer:
      'No. Astrology consultations from Astro Naveen Sharma offer traditional spiritual and belief-based guidance for personal reflection and clarity. They do not replace licensed medical care, legal counsel, financial advisory, or official immigration services.',
  },
  {
    question: 'How long does a first online astrology consultation usually take?',
    answer:
      'A first session commonly takes about 45 to 75 minutes, depending on the question and whether one or more charts need discussion. The coordinator confirms the expected session length with the fee and available appointment options before you book.',
  },
  {
    question: 'Can an astrologer predict an exact date for marriage, a job, or a move?',
    answer:
      'A chart can be used to discuss broader timing periods and the factors influencing a decision, but it cannot guarantee an exact event date or outcome. Decisions, other people, and institutions remain outside anyone’s control.',
  },
  {
    question: 'Is it free to ask about a consultation before booking?',
    answer:
      'Yes. A short WhatsApp or contact-form enquiry about the process, fees, or scheduling is free. A personalised chart reading requires a booked consultation, and you are not pressured to book after making an enquiry.',
  },
];

export interface AeoQuickAnswer {
  question: string;
  answer: string;
  tag: string;
}

export const HOMEPAGE_AEO_ANSWERS: AeoQuickAnswer[] = [
  {
    tag: 'Online Consultation',
    question: 'What happens during an astrology consultation?',
    answer:
      'Astro Naveen Sharma reviews your Janam Kundli (birth chart), divisional charts (Navamsha D-9 and Dashamsha D-10), and active Mahadasha periods in a private 1-on-1 call, explaining planetary influences in plain English or Hindi.',
  },
  {
    tag: 'Local & Global Access',
    question: 'How can I connect with Astro Naveen Sharma near me?',
    answer:
      'All sessions are conducted online via private voice or video call, making consultations immediately accessible from any Indian city (Mumbai, Delhi NCR, Bangalore, Hyderabad, Chennai, Chandigarh) and across Canada, Australia, the UK, USA, and New Zealand.',
  },
  {
    tag: 'Preparation',
    question: 'What details should I prepare before booking?',
    answer:
      'Keep your date of birth, exact birth time (or approximate window), and birthplace ready along with two or three priority questions about love, marriage, family, or career.',
  },
  {
    tag: 'Ethical Guidance',
    question: 'Are remedies practical for modern households?',
    answer:
      'Yes. Guidance emphasises simple, non-intrusive spiritual routines, mindfulness, and clear communication—never fear-based claims, forced rituals, or unrealistic guarantees.',
  },
];
