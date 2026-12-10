import type { ContentSection, PageContent } from '@/types/content';
import type { FaqItem } from '@/types/site';

let counter = 0;
function id(prefix: string) { counter += 1; return prefix + '-' + counter; }

export function sec(heading: string, paragraphs: string[], extra?: Partial<ContentSection>): ContentSection {
  counter += 1;
  return { id: id('sec'), heading, paragraphs, ...(extra ?? {}) };
}

export function sub(heading: string, paragraphs: string[], extra?: Partial<ContentSection>): ContentSection {
  return { ...sec(heading, paragraphs, extra), level: 3 };
}

export function content(
  quickAnswer: string,
  keyTakeaways: string[],
  sections: ContentSection[],
  faqs: FaqItem[],
): PageContent {
  return { quickAnswer, keyTakeaways, sections, faqs, updatedAt: '2026-12-08' };
}

export const stdFaqs = {
  confidentiality: (topic: string): FaqItem => ({
    question: `Are my details and this ${topic} discussion kept completely confidential?`,
    answer: `Yes. Confidentiality covers everything you share on ${topic} — your birth date, time and place, relationship or family story, and every question you ask. Nothing is shared with family members, employers, or any third party, and sessions are private one-on-one calls with Astro Naveen Sharma only. You may use a first name or initials in your enquiry if you prefer.`,
  }),
  birthTime: (): FaqItem => ({
    question: 'What if I do not know my exact time of birth?',
    answer:
      'An accurate birth date, time, and place give the most precise Janam Kundli, Navamsha, and Dasha calculation. If your exact birth time is uncertain or unavailable, mention that clearly in your enquiry before booking. Astro Naveen Sharma will advise whether the available details still allow a meaningful reading from the date and place alone, or whether a birth-time rectification discussion is the better first step. Never guess a time to fill the form — an honest approximate window is far more useful than an invented exact time.',
  }),
  online: (topic: string): FaqItem => ({
    question: `How does an online ${topic} consultation actually work?`,
    answer:
      'You submit a private enquiry with your main question and birth details. Our coordinator replies with available slots in your time zone, then you connect by private voice or video call at the confirmed time. Astro Naveen Sharma has already studied your charts before the call, so session time goes to explanation and your questions rather than calculations. English and Hindi are both available.',
  }),
  fees: (): FaqItem => ({
    question: 'How are consultation fees and appointment confirmation handled?',
    answer:
      'Submitting the enquiry form does not charge anything. After reviewing your enquiry, our coordinator shares the consultation fee, available time slots, and payment details directly with you, and your appointment is confirmed only once you accept. No payment is taken through the website form itself, and there are no follow-up charges unless you choose to book another session.',
  }),
  ethics: (): FaqItem => ({
    question: 'Will I be given fear-based predictions or guaranteed outcomes?',
    answer:
      'No. Astro Naveen Sharma follows a clear ethical line: no fear-based catastrophe predictions, no guaranteed results, no pressure to buy rituals or objects, and no attempt to influence another person against their will. You receive an honest reading of chart patterns and timings, explained calmly, with practical reflection points you are free to accept or decline.',
  }),
  prepare: (topic: string): FaqItem => ({
    question: `How should I prepare for my ${topic} session?`,
    answer:
      'Keep your date, time, and place of birth ready (or the best information you genuinely have), note two or three priority questions in order of importance, and choose a quiet private place for the call. A notebook helps — most clients write down Dasha periods, dates mentioned, and follow-up thoughts. Arrive with your real situation described plainly; detail helps Astro Naveen Sharma far more than dramatic framing.',
  }),
};

export function wordsIn(text: string): number { return (text.match(/[A-Za-z][A-Za-z'-]*/g) ?? []).length; }
