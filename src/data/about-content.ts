import type { ContentSection } from '@/types/content';
import type { FaqItem } from '@/types/site';

export const ABOUT_INTRO: string[] = [
  "Astro Naveen Sharma is a Vedic astrologer and spiritual consultant who works entirely online, speaking with clients in India, Canada, Australia, the United Kingdom, the United States and New Zealand. His practice, Astrology For Daily Life, exists for one practical reason: most people who contact an astrologer are not looking for a performance. They are stuck in a decision, tired of guessing, and want an honest reading of their situation.",
  "The work is grounded in classical Jyotish: the Janam Kundli, the Navamsha and Dashamsha divisional charts, the Nakshatras, and the Vimshottari Dasha timeline. Sessions are held by private voice or video call in English or Hindi. Nothing is dramatised, nothing is guaranteed, and nothing is sold afterwards as a cure.",
];

export const ABOUT_SECTIONS: ContentSection[] = [
  {
    id: 'background',
    heading: 'A Practice Built on Listening First',
    paragraphs: [
      "Most consultations begin the same way. A person describes a situation that has been repeating for months: a marriage proposal that keeps dissolving at the last stage, a husband who has grown silent, a family that argues every time property is mentioned, a visa file that has been pending long enough to affect a career. The first task is not to open the chart. It is to understand what is actually being asked.",
      "That sounds obvious, and it is where many readings go wrong. A client asks about marriage, but the real question is whether to move to another country. A parent asks about a child's education, but the tension in the house is about money. Listening carefully for ten minutes usually changes the chart being read, because it changes which houses and which periods matter.",
      "After the situation is clear, the birth details are checked, the chart is drawn, and the relevant layers are examined. The explanation is then given in ordinary language, with the technical terms introduced only where they help. Clients are encouraged to interrupt, ask for a date to be repeated, or say that something does not match their experience. A reading that cannot survive a question is not a reading worth trusting.",
    ],
  },
  {
    id: 'method',
    heading: 'The Method: Chart, Divisional Charts, Dasha, Transits',
    paragraphs: [
      "The Janam Kundli is read first. The Lagna and its lord describe the body, temperament and general direction of the life. The Moon and its Nakshatra describe the mind and emotional habits. The Sun describes authority, the father and public standing. Each house is then examined with its lord, its occupants and its aspects, because a house is only as strong as the planet that rules it.",
      "Divisional charts refine the picture. The Navamsha, or D-9, is the inner chart of marriage and dharma, and it is consulted for every relationship question. A seventh house that looks promising in the birth chart can lose much of its promise if the Navamsha disagrees. For career and business, the Dashamsha, or D-10, is read with the tenth house. For property and family resources, the fourth and eighth houses are examined together.",
      "Timing comes from the Vimshottari Dasha system. The Mahadasha sets the broad theme of a period, the Antardasha narrows it, and the Pratyantardasha can pinpoint a window of weeks. Clients often arrive convinced that nothing is happening. The Dasha frequently shows that a great deal is happening, but in a house they were not watching.",
      "Transits are the final layer, used as confirmation rather than prediction. Saturn's passage over a sensitive point, Jupiter's movement through a house of gain, or Rahu's transit through the seventh can explain why a particular month feels heavier or lighter. On their own, transits are noisy. Read alongside the Dasha and the divisional charts, they sharpen the timeline without pretending to control it.",
    ],
  },
  {
    id: 'session',
    heading: 'What a Session Looks Like, Minute by Minute',
    paragraphs: [
      "The first five to ten minutes are for your account of the situation. You do not need to prepare a speech. Speak plainly about what happened, when it started, and what you have already tried. If the matter involves another person, you may share their birth details if you have them, but it is not required and it is never assumed.",
      "The next twenty to thirty minutes are the reading. The astrologer explains what the chart shows, where it is clear and where it is ambiguous, and which periods are active. You will hear dates, house references and planetary names. Ask for anything to be repeated. The goal is that you leave understanding the reasoning, not merely accepting a conclusion.",
      "The final fifteen to twenty minutes are for your questions and for practical planning. This is where the session becomes useful: which month to submit an application, whether to delay a confrontation, how to raise a difficult subject at home, what to do while a difficult period finishes. You will not be told that a ritual will solve everything, and you will not be told that nothing can be done.",
      "Sessions usually run between forty-five and seventy-five minutes. Complex matters, such as a full compatibility reading for two families or a property dispute involving several relatives, may need a longer slot. The coordinator will tell you before booking if that is likely.",
    ],
  },
  {
    id: 'ethics',
    heading: 'Ethics: What This Practice Will Not Do',
    paragraphs: [
      "There are lines that do not move. This practice will not promise that a particular person will marry you, return to you, or leave someone else for you. It will not claim to reverse a medical condition, guarantee a visa, or ensure a financial outcome. It will not ask you to spend money on gemstones, yantras or elaborate rituals as a condition of results.",
      "It will also not use fear to keep you booked. Predictions of catastrophe, deadlines that exist only to create urgency, and claims that a curse or black magic is the cause of every difficulty are all refused. Where a client raises black magic or spiritual harm, the conversation stays grounded: what has actually happened, what the chart shows, what practical and spiritual steps are reasonable, and what belongs to a doctor, a lawyer or the police instead.",
      "Confidentiality is treated as a professional obligation, not a courtesy. Sessions are one-to-one. Details are not shared with family members who enquire later, are not used as marketing stories, and are not discussed with other clients. If you book under a first name or initials, that is respected without comment.",
      "Finally, free will is respected. The chart describes weather, not commands. You remain the person who decides, apologises, sets a boundary, signs the document or walks away. The reading is there to make those decisions better informed, not to remove them from your hands.",
    ],
  },
  {
    id: 'international',
    heading: 'Working With Clients Across India and Abroad',
    paragraphs: [
      "Roughly half the client list is in India, and the other half is spread across Canada, Australia, the UK, the USA and New Zealand. The questions differ in interesting ways. Indian clients often ask about family expectations, caste and community acceptance, and property within a joint family. Clients in Canada and Australia ask about permanent residency timelines, credential recognition, the pressure to return home, and marriages that were arranged across two countries.",
      "Consultation requests are accepted 24/7. Appointment times are coordinated in IST and confirmed in your local time zone, so clients in Toronto, Melbourne and elsewhere can request a time that suits their schedule. The booking form asks for your city and time zone to make scheduling clear.",
      "Language is handled simply. Sessions are available in English and Hindi, and clients are welcome to mix the two. If you think more clearly in Hindi but want the written follow-up in English, say so. The point is comprehension, not formality.",
      "For clients outside India, there is also the matter of credibility. It is reasonable to ask how a consultation works across borders, what happens if the connection drops, and how payment is handled. Those questions are answered directly before booking. A short first session is available for anyone who wants to test the fit before committing to a longer reading.",
    ],
  },
  {
    id: 'booking',
    heading: 'Booking, Fees and What Happens After',
    paragraphs: [
      "Booking begins with the enquiry form on this site or a message on WhatsApp. You share your birth details, your main question, your city and your time zone. Nothing is charged at that stage. The coordinator reviews the enquiry, confirms that the question is one this practice handles well, and replies with the fee, the available slots and the next step.",
      "The fee depends on the length and complexity of the session, not on the outcome. It is stated before you confirm. There is no charge for a follow-up question by message if it is a short clarification of what was already discussed. A new question, or a request to read another person's chart in detail, is a new session.",
      "After the call, you are encouraged to write down the dates and the practical suggestions while they are fresh. Many clients send a short thank-you note with a follow-up question a week later; that is welcome. What is not offered is a running consultation by text for weeks on end, because that is neither fair to other clients nor useful to you.",
      "If you are unsure whether a full consultation is right, say so in the enquiry. A short introductory session can be arranged to discuss the question and the method before you commit to a longer reading.",
    ],
  },
  {
    id: 'training',
    heading: 'Training, Influences and the Jyotish Tradition',
    paragraphs: [
      "Vedic astrology is an oral tradition as much as a textual one. The classical texts, from Brihat Parashara Hora Shastra to Phaladeepika and Saravali, provide the rules. A teacher provides the judgment about when a rule applies and when the chart is telling a different story. Much of the training behind this practice came through that slower route: reading charts under supervision, comparing predictions with outcomes, and learning to say I am not sure when the chart is genuinely ambiguous.",
      "The tradition is not a single monolith. North Indian and South Indian chart formats differ, house systems are debated, and practitioners place different weight on the Navamsha, the Ashtakavarga, or the Jaimini techniques. This practice draws mainly on the Parashari system, with the Navamsha and Dashamsha used consistently, and with transits treated as confirmation rather than the primary method.",
      "That choice matters for clients because it sets expectations. A Parashari reading is explanatory and timing-focused. It will not produce a single dramatic sentence about your future, and it will not pretend that every event is fixed. It will show the structure of a period and the choices that structure leaves open.",
      "Where a question falls outside the tradition, the honest answer is that it falls outside. Astrology has no reliable method for predicting lottery numbers, match scores or the exact date of a marriage. A practitioner who claims otherwise is not demonstrating depth; they are demonstrating salesmanship.",
    ],
  },
  {
    id: 'first-session-questions',
    heading: 'What Clients Usually Ask in a First Session',
    paragraphs: [
      "The first question is rarely the real question. Clients often open with a broad request such as tell me about my future, then narrow it once they feel heard. The pattern is consistent enough to be useful.",
      "A single client in her early thirties asks why every proposal reaches the engagement stage and then collapses. The chart shows a strong seventh house but an afflicted fourth, and the Dasha shows a family-pressure period. The real question turns out to be whether to accept a match her parents are pushing or wait for one she actually wants. The reading has to address both the timing and the family dynamic.",
      "A married client asks whether his wife will change. The honest answer is that the chart cannot make a person change, but it can show whether the current friction is a transit-driven phase or a long-standing mismatch. That distinction changes what he does next, and it is usually the most valuable part of the session.",
      "A parent asks about a child's career. The reading may show a strong tenth house but a weak period for immediate risk-taking. The practical advice might be to wait a year before a business launch, not because the child lacks ability but because the season favours preparation.",
      "A client abroad asks whether to return to India. The reading examines the ninth and twelfth houses, the Dasha, and the family situation back home. The answer is rarely a simple yes or no. More often it is a window: this period favours a visit, that period favours a decision, and the year after is better for a permanent move.",
    ],
  },
  {
    id: 'remedies',
    heading: 'A Note on Remedies and Spiritual Practice',
    paragraphs: [
      "Remedies are the most abused part of astrology. In the wrong hands, they become a second business: a gemstone, a yantra, an expensive ritual, repeated every few months. This practice does not work that way.",
      "Where a simple spiritual practice is appropriate, it is suggested as optional and free. A short daily prayer, a disciplined routine, a charitable habit on a particular weekday, or a period of silence before a difficult conversation are all traditional suggestions that cost nothing and harm no one. They are offered as ways to steady the mind, not as mechanisms that force an outcome.",
      "Clients are never told that a result depends on buying something. They are never told that a curse, an evil eye or a jealous relative is the cause of a problem without clear chart support and a careful, grounded discussion. Where the fear of black magic is present, the session addresses it honestly and, where appropriate, refers the client to medical or legal help.",
      "The test of a good remedy is simple. Does it make you calmer, kinder and more capable of acting? If it makes you more fearful, more dependent or more willing to spend money, it is not a remedy. It is a sales technique.",
    ],
  },
  {
    id: 'accuracy',
    heading: 'On Predictions, Accuracy and Honest Uncertainty',
    paragraphs: [
      "Astrology is an interpretive tradition, not an experimental science. Its predictions are probabilistic and contextual. A chart may show a strong possibility of a foreign move in a particular year; it cannot show whether you will accept the offer. Two people with similar charts can live very different lives because their choices, families and circumstances differ.",
      "This is why the practice avoids absolute language. You will hear likely, tends to, this period favours, and this is where the chart is unclear. You will not hear guaranteed, certain or hundred percent. The hedged language is not a marketing weakness. It is the honest description of what a chart can support.",
      "Clients sometimes test the astrologer by withholding information and waiting to see whether a detail is guessed. A good reading will often notice that something has been withheld, because the chart and the account do not match. But the purpose of a session is not to score points. It is to understand a situation and decide what to do next.",
      "The measure of a useful consultation is not whether every prediction came true. It is whether you left with a clearer question, a realistic timeline and a next step you could actually take. By that measure, a session that says I do not know, but here is what the chart does show is often more valuable than one full of confident certainties.",
    ],
  },
  {
    id: 'beyond-session',
    heading: 'After the Reading: Turning Insight Into Action',
    paragraphs: [
      "A reading is not the end of the work; it is a map handed over at the start of a journey. The most common mistake clients make is to treat the session as a verdict and then do nothing. The second most common is to do everything at once, following every suggestion in a single anxious week.",
      "A better approach is to choose one or two actions that fit the timeline discussed and leave the rest. If the chart suggests a favourable window three months away for a marriage conversation, the useful preparation is a calm family discussion now, not a confrontation tomorrow. If a difficult period has another year to run, the useful move is to protect health, savings and relationships rather than to force a breakthrough that the season will not support.",
      "Clients are welcome to send one short follow-up question after the session. Beyond that, a new question is a new appointment. This is deliberate. Unlimited text access sounds generous, but it encourages dependency and makes careful reading impossible. The aim is to make you more capable of deciding, not more reliant on being told.",
      "Finally, keep the notes. Months later, when a predicted window arrives, the written record is what turns a vague memory into a useful comparison. Many clients find that the most valuable part of the consultation is reading their own notes a year afterwards and recognising how much of the pattern had already been described.",
    ],
  },
];

export const ABOUT_FAQS: FaqItem[] = [
  {
    question: 'Who is Astro Naveen Sharma?',
    answer:
      'Astro Naveen Sharma is a Vedic astrologer and spiritual consultant based in India who offers private online consultations in English and Hindi. Through Astrology For Daily Life he focuses on love, marriage, family, career and settlement questions using classical Jyotish methods including the Janam Kundli, Navamsha, Dashamsha and Vimshottari Dasha.',
  },
  {
    question: 'Does Astro Naveen Sharma consult clients outside India?',
    answer:
      'Yes. A significant part of the practice is with clients in Canada, Australia, the United Kingdom, the United States and New Zealand. Sessions are scheduled in the client\u2019s local time zone wherever possible, so you do not have to wake at odd hours for a reading.',
  },
  {
    question: 'Is the consultation genuinely private?',
    answer:
      'Yes. Sessions are one-to-one, are not recorded without your permission, and are not shared with family members or third parties. You may book using a first name or initials if you prefer. The confidentiality commitment is explained in full on the privacy policy page.',
  },
  {
    question: 'Can a consultation guarantee marriage, a visa or a job?',
    answer:
      'No, and any astrologer who promises that should be avoided. A reading can describe timing, tendencies and likely pressure points, and can help you plan around them. The decision and the action remain yours, and official outcomes depend on institutions and people outside anyone\u2019s chart.',
  },
  {
    question: 'How do I prepare for my first session?',
    answer:
      'Bring your date, time and place of birth, or the most honest information you have. Write down two or three priority questions in order. Keep a notebook handy. Choose a quiet room with a stable connection. If your birth time is uncertain, mention it before booking so the astrologer can advise on the best approach.',
  },
  {
    question: 'What if I do not know my exact birth time?',
    answer:
      'Tell the coordinator before booking. Many readings can proceed from the date and place alone, with the ascendant treated as uncertain and the Moon-based Dasha used as the anchor. In some cases a birth-time rectification discussion is the better first step. Never invent a time to complete a form.',
  },
  {
    question: 'Which Vedic astrology methods are used in a consultation?',
    answer:
      'The reading starts with the Janam Kundli and the question you bring. Navamsha (D-9), Dashamsha (D-10), and Vimshottari Dasha periods are considered when they are relevant to the topic and the accuracy of the birth details supports that level of analysis.',
  },
  {
    question: 'Do I have to purchase gemstones or rituals after a reading?',
    answer:
      'No. The practice does not sell gemstones, yantras, or paid rituals, and a consultation is not conditional on buying a product. Any optional spiritual practices are discussed for reflection and are not presented as guaranteed fixes.',
  },
  {
    question: 'Can I choose Hindi or English for my appointment?',
    answer:
      'Yes. Consultations are available in Hindi and English, and you may mix the two if that is more comfortable. Mention your preference when you enquire so the appointment can be arranged accordingly.',
  },
];
