import type { PageContent } from '@/types/content';
import type { LocationPageData } from '@/types/location';
import { sec, content, stdFaqs } from '@/lib/content-helpers';
import { getCitySections } from '@/data/location-sections';
import { LOCATION_PROFILES } from '@/data/location-profiles';

export function getLocationContent(data: LocationPageData): PageContent {
  const sections = getCitySections(
    data.name,
    data.localContext,
    data.timezoneSummary,
    LOCATION_PROFILES[data.urlSlug],
  );
  const faqs = [
    ...data.faqs,
    {
      question: `Is an online astrology consultation limited to people in ${data.name}?`,
      answer:
        `No. The consultation is online, so people in nearby cities or elsewhere can also enquire. This location page explains local context and scheduling; it does not restrict who may request a session.`,
    },
    {
      question: `What location details should I share when booking from ${data.name}?`,
      answer:
        'Share the city and time zone where you will take the call so the appointment can be confirmed locally. For chart preparation, provide your birthplace separately from your current location, along with your recorded birth date and time if known.',
    },
    stdFaqs.birthTime(),
    stdFaqs.confidentiality('this consultation'),
    stdFaqs.fees(),
  ];
  return content(
    data.intro,
    [
      'Private online Vedic astrology consultation for clients in ' + data.name + '.',
      'Sessions are scheduled in ' + data.timezoneSummary + ' and held by voice or video call.',
      'Love, marriage, family, career and settlement questions are covered using the Janam Kundli, Navamsha and Dasha timing.',
      'No guarantees, no fear-based predictions and no products sold after the reading.',
    ],
    [
      sec('Vedic astrology consultation in ' + data.name, [
        data.intro,
        'Every session begins with your account of the situation, not with the chart. Once the question is clear, the astrologer explains which houses, planets and Dasha periods are involved, where the reading is confident and where it is genuinely uncertain.',
      ]),
      ...sections,
    ],
    faqs,
  );
}
