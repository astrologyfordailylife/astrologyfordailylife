import type { ContentSection } from '@/types/content';
import type { FaqItem } from '@/types/site';

export const BOOKING_SECTIONS: ContentSection[] = [
  {
    id: 'five-steps',
    heading: 'The Five Steps, Explained',
    paragraphs: [
      "The form is deliberately short, but each step has a purpose. Understanding why the information is asked for makes the process less tedious and reduces the chance of a booking error.",
      "Step one is the service. Choosing an area such as love, marriage, family, career or overseas settlement tells the astrologer which houses and periods to prepare. If you are unsure, choose the closest option and describe the situation in the notes. The service can be adjusted before the session.",
      "Step two is your birth details. Date, time and place of birth are the foundation of the chart. The time matters because it fixes the ascendant and the house structure. The place matters because it converts local clock time into the sidereal positions used in Vedic astrology.",
      "Step three is your location and time zone. This is not marketing information. It determines which slot can be offered and helps the astrologer understand the family and cultural context of the question.",
      "Step four is your preferred date or window. Consultation enquiries are accepted 24/7. Share a date and time that works for you, and the coordinator will confirm current availability before booking.",
      "Step five is your question and contact details. Two or three sentences are enough. The form does not ask for documents, and payment is not collected here.",
    ],
  },
  {
    id: 'birth-details',
    heading: 'Birth Details: Why Time and Place Matter',
    paragraphs: [
      "A Vedic chart is a snapshot of the sky at a particular moment seen from a particular place. The date fixes the slow-moving planets. The time fixes the ascendant, the Moon's exact degree and the division of the chart into houses. A difference of twenty minutes can change the ascendant in some cases, which changes the entire reading.",
      "The place of birth matters for two reasons. It converts the recorded clock time into the correct universal time, including historical time zone quirks, and it sets the latitude and longitude used for the ascendant calculation. A birth in a small town and a birth in a nearby city may produce slightly different house cusps.",
      "If your birth time is uncertain, say so. Do not invent a time to complete the form. There are three honest options. If you know the approximate hour, the reading can proceed with the ascendant treated as uncertain and the Moon-based Dasha used as the anchor. If you know only the date, a Moon-sign reading is still possible. If the time is completely unknown and the question is sensitive, a birth-time rectification discussion may be the better first step.",
      "If your birth certificate has a time that contradicts your family's memory, mention both. Experienced astrologers can often tell which is more consistent with major life events, though this is a judgment rather than a certainty.",
    ],
  },
  {
    id: 'choosing-service',
    heading: 'Choosing a Service and the Right Session Length',
    paragraphs: [
      "The service areas on this site are starting points, not rigid categories. Real situations overlap. A client asking about a delayed marriage may also be asking about a family property dispute, because the two are connected in the household. Mention both and the session will be shaped around the actual question.",
      "As a rough guide, a single focused question fits in forty-five to sixty minutes. A compatibility reading involving two charts needs seventy-five to ninety minutes. Family or property matters involving several relatives may need longer again, or two sessions spaced a few weeks apart.",
      "If you are unsure, book the shorter option and describe the situation fully. The coordinator will tell you if the session needs to be extended before payment. It is better to adjust upward at the booking stage than to run out of time in the middle of an important question.",
      "Do not book multiple services for the same session unless the questions are genuinely connected. A session split between five unrelated questions is shallow for all five. Two focused sessions are usually better value than one crowded one.",
    ],
  },
  {
    id: 'time-zones',
    heading: 'Scheduling Across Time Zones Without Confusion',
    paragraphs: [
      "All scheduling is coordinated in Indian Standard Time, UTC+5:30. The coordinator converts your requested window into IST, finds an available slot, and confirms the time back to you in both zones. If the two do not match, the confirmation is wrong and should be queried before payment.",
      "Daylight saving is the most common source of error. The United Kingdom, Canada, the United States, Australia and New Zealand all change their clocks at different dates. A slot that worked in March may be an hour off in April. Mention your city rather than only your country so the offset can be checked for the actual date.",
      "If you are travelling, give the city you will be in on the day of the session. A booking made for Delhi and taken in Dubai will be wrong by an hour and a half.",
      "Consultation enquiries are accepted 24/7, and appointment options depend on current availability. If your question has a deadline, mention it in the form so the coordinator can take it into account when confirming a time.",
    ],
  },
  {
    id: 'fees',
    heading: 'What the Fee Covers and When It Is Paid',
    paragraphs: [
      "Nothing is charged on this form. After your enquiry is reviewed, you receive the fee, the available slots and a short note on what to prepare. You confirm a slot, complete the payment through the instructed method, and receive the call details.",
      "The fee covers preparation, the live session and one short follow-up question. Preparation includes studying the birth chart, the relevant divisional charts and the running Dasha periods before the call. This is why the session can begin with understanding rather than calculation.",
      "The fee does not cover gemstones, yantras, rituals, travel or any guarantee of an outcome. None of those are offered. If anyone claiming to represent this practice asks for an additional payment for a remedy that is required for the prediction to work, treat it as fraud and report it.",
      "Fees vary with complexity. A single question is shorter than a two-chart compatibility reading. A family dispute involving several relatives may need a longer session. The coordinator explains the difference before you confirm, and the amount does not change afterwards.",
    ],
  },
  {
    id: 'preparation',
    heading: 'How to Prepare for the Call',
    paragraphs: [
      "Choose a quiet room and a stable connection. A session conducted in a moving car or a crowded café is difficult for both people. If you can, use headphones and keep water nearby.",
      "Keep your birth details in front of you, along with the birth details of anyone central to the question if you have them and they are comfortable with it. Have a notebook and pen ready. Writing down dates during the call is far more reliable than trying to remember them afterwards.",
      "Write two or three priority questions in order. If time runs short, the first question will still be answered. Avoid preparing a long speech. A short timeline of the situation, with the months things changed, is more useful than a detailed narrative.",
      "Finally, decide in advance what you want from the session. Some clients want a prediction. Others want a plan. The astrologer will ask, and an honest answer makes the session considerably more useful.",
    ],
  },
  {
    id: 'after-session',
    heading: 'After the Session: Notes, Follow-Ups and Next Steps',
    paragraphs: [
      "Within a day, write up the key dates and suggestions while they are fresh. Clients who keep notes consistently report getting more from a single session than from several consultations they did not record.",
      "One short follow-up question by message is included. It should be a clarification of something already discussed, such as a date that was unclear or a suggestion you did not fully understand. A new question, or a request to read another person's chart in detail, is a new session.",
      "If a predicted window arrives and the outcome differs, that is worth mentioning. It helps the astrologer understand where the reading was accurate and where it was not, and it makes any future session better informed.",
      "Do not treat the reading as a substitute for action. The chart describes the weather; you still have to decide whether to travel.",
    ],
  },
  {
    id: 'cancellations',
    heading: 'Cancellations, Rescheduling and Refunds',
    paragraphs: [
      "Plans change, and genuine emergencies are understood. If you need to reschedule, send a message as early as possible. With reasonable notice, the fee is carried forward to another slot without penalty.",
      "Sessions missed without any notice are treated as completed. The slot was reserved exclusively and the chart was prepared in advance, so the fee cannot be refunded. This is stated clearly before booking so there is no ambiguity later.",
      "If the astrologer has to reschedule, you will be offered the next available slot or a full refund, whichever you prefer.",
      "If you are dissatisfied with a session, say so directly. A specific complaint about a factual error, a misheard detail or a missed question can usually be addressed with a short follow-up. A general request for a refund after a full session has been delivered is considered case by case, but the default is that the service has been provided.",
    ],
  },
  {
    id: 'partner-details',
    heading: 'Booking for a Couple or a Family Member',
    paragraphs: [
      "Compatibility and family readings often involve more than one person. When you book, add the second person's birth date and place, and their time if you have it, in the notes. Their consent matters: reading an adult's chart in detail without their knowledge is discouraged, and the session will focus on your own chart and the shared pattern if consent is unclear.",
      "For a compatibility reading, mention the question behind the booking. Are you deciding whether to marry? Are you already engaged and want to understand the pressure ahead? Are the families in conflict? The same two charts can be read quite differently depending on the question.",
      "For a family or property dispute, it helps to list the relationships involved, such as father, elder brother and sister-in-law, and which decision is in dispute. You do not need to describe the entire history in the form, but naming the people makes the preparation far more useful.",
      "If the second person later wants to attend, that is possible on most sessions, provided both are comfortable speaking in front of each other. Where they are not, two separate sessions are usually more productive than one crowded call.",
    ],
  },
  {
    id: 'confirmation-checklist',
    heading: 'A Confirmation Checklist Before Payment',
    paragraphs: [
      "Before you pay, check four things. The date and time of the session, confirmed in both your time zone and IST, and the named zone rather than only a clock time. The fee and what it includes. The name of the astrologer you are booking. The method by which payment is being requested.",
      "If any of these is unclear, ask before paying rather than after. A good coordinator would rather answer three questions than process a refund.",
      "Keep the written confirmation. It is the reference point for a reschedule, a follow-up question, or a dispute about what was agreed.",
      "Finally, add the appointment to your own calendar with a reminder the day before, including the time zone. The most common missed session is not a cancellation but a time conversion error that nobody noticed.",
    ],
  },
];

export const BOOKING_FAQS: FaqItem[] = [
  {
    question: 'Is payment required to submit the booking form?',
    answer:
      'No. The form registers your enquiry only. The coordinator replies with the fee and available slots, and payment is made after you confirm a time. No card details are collected on this site.',
  },
  {
    question: 'How soon can I get an appointment?',
    answer:
      'You can submit an enquiry at any time. The coordinator will reply with current appointment options and confirm the selected time in your local time zone before booking.',
  },
  {
    question: 'What if I do not know my birth time?',
    answer:
      'Say so in the notes. The reading can often proceed using the date and place with the ascendant treated as uncertain, or a birth-time rectification discussion can be arranged first. Never invent a time to complete the form.',
  },
  {
    question: 'Can I book for someone else, such as my spouse or child?',
    answer:
      'Yes, with their knowledge and consent. Add their birth details and relationship to you in the notes. Reading another adult\u2019s chart without their knowledge is discouraged, because the session works best when the person concerned is part of the conversation.',
  },
  {
    question: 'What happens if the connection drops during the session?',
    answer:
      'The astrologer will attempt to reconnect immediately and the remaining time is honoured. If the call cannot be restored, the missed portion is rescheduled at no additional cost.',
  },
  {
    question: 'Can I get a recording of the session?',
    answer:
      'Sessions are not recorded by default for privacy reasons. You are welcome to take notes or record on your own device with the astrologer\u2019s consent, which is usually given.',
  },
  {
    question: 'Do you offer a shorter introductory session?',
    answer:
      'Yes, on request. A short call can be arranged to discuss the question and the method before committing to a full reading, which is useful if you are booking a consultation for the first time.',
  },
  {
    question: 'What should I include in a consultation booking enquiry?',
    answer:
      'Share the topic you want to discuss, your date and place of birth, and your birth time if you know it. Add your preferred language and local time zone, plus two or three priority questions. Do not guess missing birth details.',
  },
  {
    question: 'How is my appointment time confirmed if I live in another time zone?',
    answer:
      'Mention the city and time zone where you will be on the appointment date. The coordinator will send the proposed time in your local zone for confirmation before payment, so you can check it against your calendar.',
  },
  {
    question: 'What should I do if I need to change a confirmed appointment?',
    answer:
      'Contact the coordinator as early as possible and include your confirmed appointment details. A change is not final until a new time is agreed in writing; any applicable rescheduling arrangements will be explained before it is changed.',
  },
];
