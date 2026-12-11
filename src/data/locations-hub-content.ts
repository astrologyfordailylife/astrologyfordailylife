import type { ContentSection } from '@/types/content';
import type { FaqItem } from '@/types/site';

export const LOCATIONS_HUB_SECTIONS: ContentSection[] = [
  {
    id: 'astrologer-near-me',
    heading: 'Astrologer Near Me: What Local Search Gets Right and Wrong',
    paragraphs: [
      "The phrase astrologer near me is one of the most common searches in this field, and it is worth unpacking. Sometimes it means a physical office within driving distance. More often it means a practitioner who understands the searcher's city, community and family expectations, and who can be reached without a long journey.",
      "For most questions asked in a consultation, physical proximity adds very little. A birth chart does not change at a city boundary. What matters is whether the astrologer can read the chart competently, explain it clearly, and relate the timing to the client's actual circumstances. Those requirements are met equally well over a video call.",
      "There are situations where a local practitioner is the better choice: when you want a ritual performed at a specific temple, when language or dialect matters more than astrology, or when you need someone physically present for a family ceremony. For a reading, a compatibility check or a timing discussion, online access is usually enough.",
      "What you should not accept from any astrologer, local or online, is a vague reading that could apply to anyone. If the guidance does not mention your specific houses, periods or dates, proximity is irrelevant.",
    ],
  },
  {
    id: 'time-zones',
    heading: 'Time Zones, Scheduling and International Slots',
    paragraphs: [
      "Consultation requests are accepted 24/7. Appointment times are coordinated in Indian Standard Time (UTC+5:30), converted to your local time zone, and confirmed in writing before booking.",
      "Share your preferred date, time and city. The coordinator will confirm current availability and provide the appointment time in both your local time zone and IST.",
      "If you are booking from a country with daylight saving, mention the exact city rather than only the country. The coordinator will confirm the offset on the date of the appointment, because it changes twice a year in several of the countries served.",
      "Rescheduling is possible with reasonable notice. Sessions missed without notice are treated as completed, because the slot was reserved and the chart was prepared.",
    ],
  },
  {
    id: 'india-cities',
    heading: 'Consulting From India: Cities We Serve Most',
    paragraphs: [
      "Clients consult from across India, with the largest numbers in Mumbai, Delhi NCR, Gurugram, Bangalore, Hyderabad, Chennai, Chandigarh, Gujarat, Madhya Pradesh and Chhattisgarh.",
      "The questions have a regional texture. In Delhi NCR and Gurugram, clients often ask about marriage timing alongside property and career decisions in a fast-moving professional environment. In Mumbai, the mix leans toward relationship stress, work pressure and family property. In Bangalore and Hyderabad, the audience is younger on average, with more questions about love, inter-caste marriage and overseas moves. In Chandigarh, families frequently ask about matching and about children settling abroad. In Gujarat and Madhya Pradesh, joint family expectations and business decisions come up often.",
      "Language matters here. Sessions are available in Hindi and English, and clients are welcome to mix the two. Being able to describe a family conflict in the language it actually happens in makes a real difference to the quality of the reading.",
      "Nothing about an online session requires you to travel, dress a certain way or sit in a public waiting room. Most clients take the call from home after work, which is one reason the discussions tend to be more candid than they would be in a crowded office.",
    ],
  },
  {
    id: 'international-clients',
    heading: 'From Canada, Australia, the UK, the USA and New Zealand',
    paragraphs: [
      "International clients bring a different set of questions. In Canada and Australia, permanent residency timelines, credential recognition and the decision to stay or return are recurring themes. In the United Kingdom, clients often ask about marriage across communities, family expectations and the pressure of maintaining two households. In the United States, work visa uncertainty and long-distance relationships dominate. In New Zealand, the questions are quieter and often concern settlement, children's education and the loneliness of a small city after a busy life in India.",
      "The reading handles these questions through the ninth house for long journeys, the twelfth for settlement abroad, the tenth for career in the new country, and the fourth for home and belonging. The Dasha often explains why the first two or three years feel disproportionately hard, and when that pressure is scheduled to loosen.",
      "It is important to say what astrology cannot do here. It cannot influence an immigration officer, guarantee a visa, or predict a government policy. What it can do is help a client choose when to file, when to wait, and whether a difficult period is a reason to change course or simply a season to endure.",
      "For families split between countries, the session can also address the emotional side: ageing parents alone in India, a spouse waiting for a dependent visa, children adjusting to a new school system. These are not small matters, and they deserve time in the consultation rather than a rushed answer at the end.",
    ],
  },
  {
    id: 'local-vs-online',
    heading: 'Choosing Between a Local Astrologer and an Online One',
    paragraphs: [
      "The honest answer is that both can be good and both can be poor. A local astrologer offers the comfort of presence and, in some communities, a shared cultural shorthand. An online astrologer offers choice: you are not limited to whoever practises on your street, and you can choose someone whose method and ethics you have had a chance to assess.",
      "Use the same checklist for either. Ask which charts and periods will be read. Ask what happens if the birth time is uncertain. Ask whether anything will be sold after the reading. Ask how privacy is handled. A practitioner who answers these questions plainly is likely to be careful. One who deflects them, or who leads with fear and urgency, is not.",
      "Online consultations have one practical advantage that is easy to underestimate: you can take notes, pause, and ask for a date to be repeated without a room full of waiting people. That alone tends to produce a more useful session.",
      "If you prefer to meet in person once before committing, look for a practitioner who offers a short introductory call. This practice offers that option on request.",
    ],
  },
  {
    id: 'how-to-book',
    heading: 'How to Book From Your City',
    paragraphs: [
      "The process is the same everywhere. Choose your country or city page and submit the enquiry form with your birth details, your main question, your city and your time zone. Consultation enquiries are accepted 24/7, and nothing is charged at that stage.",
      "The coordinator reviews the enquiry, confirms that the question suits this practice, and replies with the fee and two or three available slots in your local time. You confirm one, complete the payment, and receive the call details.",
      "Before the session, keep your birth details and a short timeline of the situation ready. Choose a quiet room. If you are in a country with daylight saving, mention the city rather than only the country so the slot is converted correctly.",
      "After the session, you are welcome to send one short follow-up question by message at no charge. A new question, or a request to read another person's chart in detail, is booked as a new session.",
    ],
  },
  {
    id: 'regional-questions',
    heading: 'What Clients Ask in Each Country',
    paragraphs: [
      "The questions change with the migration story. In Canada, the dominant themes are permanent residency, credential recognition and the decision to stay after a difficult first winter. Clients often describe two or three years of professional rejection followed by a sudden opening. The chart usually shows a Saturn-heavy settlement period with a Jupiter or Mercury transition ahead, and the practical work is to survive the thin years without destroying the marriage or the savings.",
      "In Australia, clients ask about regional sponsorship, the cost of housing, and the loneliness of cities where the Indian community is small. The reading often focuses on the fourth house, because the question is less about career than about whether a place can become home.",
      "In the United Kingdom, the recurring questions concern marriage across communities, the pressure of maintaining two households, and ageing parents in India. The reading frequently involves the ninth house for the parents and the seventh for the marriage, and the session becomes a discussion about obligation rather than prediction.",
      "In the United States, work visa uncertainty dominates. Clients ask whether to accept a transfer, whether to start a business on a dependent visa, or whether a long-distance relationship can survive another year. The chart can show timing windows, but it cannot change immigration policy, and the session is honest about that.",
      "In New Zealand, the questions are quieter. Clients ask about settlement, children's schooling, and the strange guilt of doing well far from family. The reading often becomes a conversation about belonging, which is a fourth-house matter as much as an emotional one.",
    ],
  },
  {
    id: 'privacy-abroad',
    heading: 'Privacy When Your Community Is Small',
    paragraphs: [
      "Privacy matters more abroad than many clients expect. In a small diaspora community, a consultation can feel risky: a friend might know the astrologer, a relative might work at the same temple, or a WhatsApp message might circulate. This practice is built to reduce that exposure.",
      "Sessions are one-to-one and are not recorded without consent. You may book under a first name or initials. Your city is used only for scheduling and local context, never published. Details are not shared with family members who enquire later, and no client story is used in marketing without explicit permission.",
      "If you are in a community where even a booking might be noticed, use the enquiry form rather than a public review or social media message. If you need to reschedule, a short message is enough. You never have to explain why.",
      "For clients in the same city as the astrologer, the same rules apply. Sessions remain online by default, which means you are not seen entering an office and you do not meet other clients in a waiting room.",
    ],
  },
  {
    id: 'booking-calendar',
    heading: 'A Practical Booking Calendar Across Time Zones',
    paragraphs: [
      "Indian Standard Time is UTC+5:30. Time differences vary by city and may shift with daylight saving, which is why the coordinator confirms the exact time rather than relying on a fixed rule.",
      "Consultation requests are accepted 24/7. Share your city, time zone and preferred date and time; current appointment availability is confirmed in both local time and IST before booking.",
      "If your question has a deadline, include it in your enquiry. Appointment options depend on current availability, and the coordinator will confirm a suitable time rather than promise an unverified slot.",
      "If you are travelling, give the city you will be in on the day of the session, not your home city. A slot confirmed for Delhi and taken in Dubai will be wrong by an hour and a half, which is exactly the kind of avoidable confusion the confirmation step is meant to prevent.",
    ],
  },
  {
    id: 'nri-family',
    heading: 'For NRIs: Family Back Home and the Guilt of Distance',
    paragraphs: [
      "A large share of international consultations are not really about the client's own chart. They are about a parent who is unwell, a sibling who is struggling, a family property that is being sold without consultation, or a marriage that is being arranged while the client is thousands of miles away.",
      "The chart can be read for the client's own experience of these events, and, where birth details are available, for the relative involved. It cannot make decisions for the family. What it can do is clarify timing, identify which period is driving the pressure, and help the client decide whether to travel, intervene, or wait.",
      "The emotional dimension deserves time. Many clients describe guilt about not being present, frustration at being consulted only for money, and grief about a family life they can no longer participate in. A reading that ignores those feelings and offers only dates is not doing its job.",
      "Practical suggestions usually involve communication rather than ritual: a scheduled call with a sibling, a clear conversation about property, a visit timed to a difficult period rather than a convenient one. The chart provides the timing; the client provides the courage.",
    ],
  },
  {
    id: 'city-context',
    heading: 'Why Your City Changes the Reading',
    paragraphs: [
      "The chart does not change at a city boundary, but the life around it does. A marriage question in a metro city often involves two working professionals negotiating relocation and career timing. The same question in a smaller town may involve three generations in one house, a family business, and a community that watches every engagement.",
      "That context shapes which houses matter most in the conversation. In a metro household, the seventh house is read with the tenth, because a marriage has to survive two careers. In a joint family, the seventh is read with the fourth, because the couple does not live alone. In a family with property, the eighth house and the terms of inheritance become part of the marriage discussion whether anyone names them or not.",
      "Local context also affects the practical advice. A suggestion to take a holiday before a difficult conversation is more useful to a client in Bangalore than to a client caring for an elderly parent in a small town. A suggestion to involve a neutral elder works in some families and would be inflammatory in others. The chart provides the timing; the city and family provide the constraints.",
      "This is why the enquiry form asks for your city. It is not used to sell a local service. It helps the astrologer understand the environment in which the chart is being lived.",
    ],
  },
  {
    id: 'near-me-checklist',
    heading: 'A Checklist Before You Book Anywhere',
    paragraphs: [
      "Before booking with any astrologer, local or online, ask four questions. Which charts and periods will be read? What happens if my birth time is uncertain? Will anything be sold to me after the reading? How is my privacy protected?",
      "A careful practitioner answers all four plainly. A defensive or evasive answer is itself information. So is a price that changes after the session begins, or a sudden discovery of a serious problem that requires an immediate additional payment.",
      "It also helps to ask what the astrologer will not do. A practitioner who can name their limits, including medical, legal and financial questions they will not answer, is usually more trustworthy than one who claims to solve everything.",
      "Finally, check that the appointment is confirmed in writing with the date, the time in your zone, and the fee. Verbal arrangements across time zones are where most misunderstandings begin.",
    ],
  },
  {
    id: 'what-to-prepare-region',
    heading: 'Preparing for a Session in Your Region',
    paragraphs: [
      "The preparation is the same everywhere, with a few regional differences. Everyone should have the date, time and place of birth ready, a short timeline of the situation, and two or three priority questions written down.",
      "Clients in India should note whether the birth time was recorded on a hospital certificate or remembered from family accounts. The two often differ by ten or fifteen minutes, which is usually harmless, but occasionally matters. If a birth took place before 1956, historical time zone variations can shift the recorded clock time, and the coordinator will ask for the city so that the conversion is handled properly.",
      "Clients abroad should add one more item: their current immigration or professional status if the question involves a move, a job or a visa. The chart does not care about status, but the conversation does. Knowing whether you are on a work permit, a student visa or permanent residency changes what sort of timing advice is realistic.",
      "Clients in the United Kingdom and Canada should mention the daylight saving status on the day of the appointment. Clients in Australia and New Zealand should mention whether they are in a state or region with a different offset from the rest of the country. Small details like these prevent the most common scheduling errors.",
      "Finally, every client, everywhere, should choose a room where they can speak freely. A consultation conducted in an office corridor or a shared apartment does not produce honest answers, and the reading suffers.",
    ],
  },
  {
    id: 'fees-across-regions',
    heading: 'Fees, Payment and Currency for International Clients',
    paragraphs: [
      "The consultation fee is quoted in Indian rupees and does not change based on where the client lives. International clients are given the equivalent in a method their bank supports at the time of confirmation. The coordinator explains the options before payment, because exchange fees and card processing vary by country.",
      "Nothing is charged on the website. No card details are stored, and no payment is taken before a slot is confirmed in writing. If you are asked for payment to a personal account, a QR code or a wallet by anyone claiming to represent this practice, treat it as fraud and report it to the contact address on this site.",
      "The fee is based on session length and complexity, not on where you are calling from or the appointment time. A longer session costs more because it takes more time, not because of geography.",
      "If a payment fails or a transaction is reversed by your bank, the slot is held for two working days while the issue is resolved. After that it is released to the next client on the waiting list.",
    ],
  },
  {
    id: 'language-region',
    heading: 'Language and Dialect in Consultations',
    paragraphs: [
      "Sessions are offered in English and Hindi. For many clients, Hindi is the language in which family matters are actually discussed, and switching to it changes how candid the conversation becomes. Clients who think in English but live in a Hindi-speaking household often use both within a single session.",
      "Regional dialect is welcome. You are not required to translate Punjabi, Marathi, Gujarati, Telugu or Bengali terms into formal Hindi. If a word does not have a clean equivalent, use the word your family uses and the astrologer will follow.",
      "For international clients, code-switching is normal. A client in Melbourne may describe a visa issue in English and a family conflict in Hindi within the same hour. That is the natural way to talk and it is the way the practice expects.",
      "If you would prefer written follow-up in a particular language, say so. Short notes can usually be provided in the language you find easiest to read.",
    ],
  },
  {
    id: 'seasonal-availability',
    heading: 'Peak Periods and When to Book Early',
    paragraphs: [
      "Demand rises predictably. The weeks before a marriage season, the period after Diwali, the start of the academic year in India, and the holiday weeks in North America and Europe are all busy.",
      "If your question is tied to a deadline, such as a visa filing window, a court date or a family conversation before a wedding, include that date in your enquiry so it can be considered when appointment options are confirmed.",
      "Consultation enquiries are accepted 24/7. Appointment availability varies, and the coordinator confirms current options and the correct local time before booking.",
      "For international clients, include the city where you will take the call. This helps the coordinator confirm the time zone and daylight-saving offset for the appointment date.",
    ],
  },
];

export const LOCATIONS_HUB_FAQS: FaqItem[] = [
  {
    question: 'Is there a physical office I can visit?',
    answer:
      'No. All consultations are conducted online by private voice or video call. This keeps the schedule flexible for international clients and protects privacy, since you never have to sit in a public waiting room or be recognised by neighbours.',
  },
  {
    question: 'Which countries do you serve?',
    answer:
      'India, Canada, Australia, the United Kingdom, the United States and New Zealand. Consultation enquiries are accepted 24/7, and appointment times are confirmed in the client\u2019s local time zone.',
  },
  {
    question: 'How do I know which time zone to select?',
    answer:
      'Select the city you will be in on the day of the appointment, not your home city if you are travelling. Mention daylight saving if it applies. The coordinator confirms the exact offset in writing before the session.',
  },
  {
    question: 'Can I consult in Hindi if I live abroad?',
    answer:
      'Yes. Sessions are available in English and Hindi, and you are welcome to mix the two. Many international clients prefer Hindi for family and relationship questions and English for career or visa questions.',
  },
  {
    question: 'Do you offer consultations in other Indian cities?',
    answer:
      'Yes. The city pages cover the most requested locations, but clients from any Indian city can book. The consultation is online, so your location only affects scheduling and the local context discussed in the reading.',
  },
  {
    question: 'Can I request an online consultation at any time of day?',
    answer:
      'You can send an enquiry at any time. The coordinator confirms an appointment option in your local time zone before booking; a request does not mean that a particular time is already reserved.',
  },
  {
    question: 'What birth-place details should I provide if I live abroad?',
    answer:
      'Provide the city and country where you were born, along with your birth date and the local time recorded at birth if available. Do not convert the birth time yourself; share the original details and mention if the time is approximate.',
  },
  {
    question: 'Can I book from a city that is not listed on the locations page?',
    answer:
      'Yes. The listed city and country pages are examples of the locations served, not a complete list of eligible clients. You can enquire from elsewhere and the coordinator will confirm whether a suitable online appointment can be arranged.',
  },
];
