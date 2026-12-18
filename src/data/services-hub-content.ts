import type { ContentSection } from '@/types/content';
import type { FaqItem } from '@/types/site';

export const SERVICES_HUB_SECTIONS: ContentSection[] = [
  {
    id: 'how-to-choose-a-service',
    heading: 'How to Choose the Right Consultation Area',
    paragraphs: [
      "Most people arrive knowing the feeling but not the label. They know something is wrong at home, or that a relationship has stalled, or that a decision cannot be delayed any longer. The consultation areas on this page exist to help you name the question accurately, because the accuracy of the question decides the usefulness of the answer.",
      "Start with the person at the centre of the situation. If the question is about a partner and the future of the relationship, the love and marriage areas apply. If it is about a marriage that has already happened, husband-wife and family areas are usually the better fit. If the question concerns a document, a move abroad or a job, the visa and career areas will read different houses entirely.",
      "It is also common to book one area and discover in the first ten minutes that another is the real subject. That is not a problem. The astrologer will say so and adjust the reading, because the fee is for the session, not for a fixed script. What matters is that you describe the situation honestly rather than choosing the service that sounds most dramatic.",
    ],
  },
  {
    id: 'love-and-marriage',
    heading: 'Love, Marriage and Relationship Consultations',
    paragraphs: [
      "Love problem solution is the most requested service. It covers relationships that are stuck in repeating conflict, trust that has eroded, distance caused by work or study, and the pain of a relationship that neither person can end or repair. The reading looks at the fifth house for romance, the seventh for partnership, Venus for affection, the Moon for emotional need, and the Dasha for timing. It does not promise to bring a specific person back. It explains the pattern and the season, then discusses what a realistic next step looks like.",
      "Husband-wife problem solution deals with marriages that are already established. The usual complaints are silence, criticism, interference from in-laws, disagreements about money or children, and the feeling that two people are living parallel lives. Here the seventh house is read with the fourth house, because a marriage is also a household. The reading examines both partners' charts where details are available, and the Dasha periods running for each, so the conversation can distinguish a difficult phase from a genuine incompatibility.",
      "Marriage problem solution covers delay, broken engagements and repeated proposals that collapse at the final stage. Families often arrive frustrated after years of matching and rematching. The reading looks at the seventh house and its lord, Saturn's role, the Navamsha, and the Dasha, and then explains why the delay is occurring and which windows are more favourable. Sometimes the honest answer is that the current period is not designed for marriage and the family is pushing against the chart rather than with it.",
      "Inter-caste love marriage guidance addresses the specific pressure that comes when two families do not accept the match. This is less a compatibility question than a conflict question. The reading considers both charts, the fourth house in each for family conditioning, and the timing of family conversations. It does not tell anyone to defy their parents. It helps the couple understand where the resistance is likely to soften, where it will not, and what a workable plan looks like over the next year or two.",
      "Divorce and separation guidance is for the point where the question has changed from whether to repair the marriage to whether to end it, and how. The reading focuses on the seventh and sixth houses, the Dasha at the time of separation, and the practical timing of legal steps. It does not push anyone toward divorce. It helps a person see whether reconciliation is genuinely available or whether they are postponing an ending that has already happened.",
    ],
  },
  {
    id: 'family-and-home',
    heading: 'Family, Children and Household Matters',
    paragraphs: [
      "Family problem solution covers the friction that builds inside a shared home: property disputes between siblings, parents who feel ignored, a daughter-in-law who feels judged, a household that has been tense since a death or a marriage. The fourth house, its lord, the Moon and the eighth house for shared resources are read together with the Dasha periods of the people involved. The aim is to locate the pressure accurately instead of blaming one person for a family weather system.",
      "Child and family guidance deals with questions about children: education, health, behaviour, delayed conception, and the anxiety parents carry about a child who seems to be struggling. The reading looks at the fifth house for children, the fifth house of the child's own chart where available, and the Dasha periods running for both parent and child. It stays carefully away from medical diagnosis and refers families to a doctor where that is the right step.",
      "Health and peace of mind guidance is offered as a reflective, complementary practice focused on lifestyle and emotional calm. It does not diagnose, treat or replace medical care; please consult a qualified doctor for medical problems.",
      "Black magic and spiritual guidance addresses a question that many clients are embarrassed to ask. The reading examines whether the chart actually supports the fear, what the Dasha is doing, and which practical steps are appropriate. Where the evidence points to a medical, legal or psychological issue, the client is told clearly. The practice does not sell protection rituals or claim to detect curses for a fee.",
    ],
  },
  {
    id: 'career-money-abroad',
    heading: 'Career, Business and Overseas Settlement',
    paragraphs: [
      "Job and business problem solution covers promotion delays, sudden job loss, a business that has stopped growing, partnership disputes and the decision to leave a stable role for something uncertain. The tenth house, its lord, the Dashamsha chart and the Dasha are read together. Clients often discover that the difficulty is not a lack of ability but a period that rewards consolidation rather than expansion.",
      "Visa and PR problem guidance is a distinctly modern service. Families ask about student visas, work permits, permanent residency applications, sponsorship delays and the emotional cost of waiting. The reading looks at the ninth house for long journeys and fortune, the twelfth for settlement abroad, the tenth for career in a new country, and the Dasha windows that favour applications and travel. It cannot guarantee an approval, and it does not pretend to understand immigration law. It helps with timing and with the decision of whether to stay, wait or return.",
      "Money and financial concerns guidance offers a Jyotish perspective on questions about money, financial pressure and the timing of personal decisions. It is not investment, tax, legal or financial advice, and no income, profit or debt-relief outcome is promised.",
    ],
  },
  {
    id: 'kundli-dasha-guidance',
    heading: 'Janam Kundli, Grah Dasha and Kaal Sarp Dosh',
    paragraphs: [
      "This consultation explains the structure of a Janam Kundli, the timing of Mahadasha and Antardasha periods, and the traditional interpretation of Kaal Sarp Dosh. Each placement is considered in the context of the whole chart rather than presented as a frightening verdict.",
      "The purpose is understanding, not fear. No prediction is guaranteed, and the practice does not pressure clients to buy gemstones, rituals or paid remedies.",
    ],
  },
  {
    id: 'what-happens-in-a-session',
    heading: 'What Happens in a Service Consultation',
    paragraphs: [
      "Every service follows the same structure. You can prepare an enquiry with your birth details and a description of the situation; the booking form opens WhatsApp and the practice receives the message only if you tap Send there. The coordinator can then discuss the fee and a slot in your time zone. The astrologer studies the chart before the call, so the session begins with understanding rather than calculation.",
      "During the call you describe the matter in your own words. The astrologer then explains what the chart shows, which houses and periods are involved, and where the reading is clear and where it is not. You are encouraged to ask questions and to correct anything that does not match your experience.",
      "The last part of the session is practical. You leave with a timeline, a small number of suggestions, and a clear sense of what is within your control. No service includes a guarantee, a promise to influence another person, or a recommendation to buy objects or rituals.",
      "If the enquiry suggests that a different service would serve you better, you will be told before you pay. It is better to lose a booking than to read the wrong chart for the right fee.",
    ],
  },
  {
    id: 'fees-and-privacy',
    heading: 'Fees, Confidentiality and Boundaries',
    paragraphs: [
      "Fees depend on session length and complexity and are shared after the enquiry is reviewed. Nothing is charged through the website form. There are no hidden add-ons, no mandatory rituals and no pressure to book repeatedly. A short clarification after a session is welcome at no charge. A new question is a new session.",
      "Confidentiality is absolute within the law. Your birth details, relationship history and family circumstances are not shared with relatives, employers or other clients. Sessions are not recorded without your consent. You may use a first name or initials in the enquiry if that feels safer.",
      "The practice does not provide medical, legal, financial or immigration advice. Astrology is offered as a traditional interpretive and spiritual practice, and it works best when it sits alongside qualified professional help rather than replacing it.",
    ],
  },
  {
    id: 'terms-explained',
    heading: 'Astrology Terms You Will Hear, Explained Simply',
    paragraphs: [
      "A first consultation can feel like learning a new language. These are the terms that come up most often, and what they mean in practice.",
      "Janam Kundli is the birth chart, drawn from the date, time and place of birth. Lagna is the ascendant, the sign rising at the moment of birth, and it describes the body and general direction of the life. Rashi is the Moon sign, which describes emotional habits and anchors the timing system.",
      "Nakshatra is the lunar mansion, one of twenty-seven divisions of the zodiac. It adds texture to the Moon sign and is used in matching and in timing. Navamsha, or D-9, is a divisional chart used mainly for marriage and inner strength. Dashamsha, or D-10, is used for career and public life.",
      "Dasha is the planetary period system. The Mahadasha is the long chapter, the Antardasha is the chapter inside it, and the Pratyantardasha narrows the timing to weeks. When a reading says a phase will ease in a particular season, it is usually referring to a change in these periods.",
      "Gun Milan is the eight-part compatibility score used in traditional matching. It is useful as a starting point, but a serious reading also examines both charts directly. A high score with weak Navamsha charts or incompatible family systems is not a safe match, and a modest score with steady charts is not a disaster.",
      "You do not need to memorise any of this. Ask for a term to be explained at any point. A good astrologer would rather repeat an explanation than leave you nodding at something you did not understand.",
    ],
  },
  {
    id: 'before-your-session',
    heading: 'What to Do While You Wait for Your Appointment',
    paragraphs: [
      "The gap between booking and consulting is useful if you use it well. Write a short timeline of the situation: when it began, what changed, and what you have already tried. Note the months in which things felt worse or better. This kind of detail helps the astrologer connect the chart to your actual experience rather than speaking in generalities.",
      "Collect the birth details of anyone central to the question, if you have them and if they are comfortable with it. A partner's date and place of birth, without an exact time, can still be useful for a broad reading, though the ascendant will be treated as uncertain. Never pressure a family member for details they do not want to share.",
      "Write down two or three questions in order of importance. If the session runs short, the first question will still be answered. Avoid framing questions as tests. Asking whether a specific prediction came true in the past is a reasonable way to check accuracy, but asking the astrologer to guess a detail you already know is not a productive use of the session.",
      "Finally, choose a quiet room and a reliable connection. Keep water and a notebook nearby. If you need to reschedule, tell the coordinator as early as possible so the slot can be offered to someone else.",
    ],
  },
  {
    id: 'fees-and-inclusions',
    heading: 'What the Fee Covers and What It Does Not',
    paragraphs: [
      "The fee covers preparation before the session, the live consultation itself, and one short follow-up question afterwards. Preparation is not a formality. The astrologer studies the birth chart, the relevant divisional charts and the running Dasha periods before the call, so that session time goes to explanation and your questions rather than to calculation.",
      "The fee does not cover ritual performance, gemstones, yantras, travel or any form of result guarantee. Those are not offered at any price. If a practitioner quotes a fee and then adds a second, larger fee for a remedy that is required for the prediction to work, that is a warning sign, not a package.",
      "Fees vary with complexity. A single focused question about marriage timing is shorter than a compatibility reading that examines two full charts and several divisional charts. A property or family dispute involving several relatives may need a longer slot again. The coordinator explains the difference before booking so there are no surprises.",
      "Payment is made after the slot and fee are confirmed, never through the website enquiry form. If a session has to be rescheduled for a genuine emergency, the fee is carried forward. Sessions missed without notice are treated as completed because the slot was reserved and the chart was prepared.",
    ],
  },
  {
    id: 'timelines',
    heading: 'How Long Different Consultations Usually Take',
    paragraphs: [
      "A focused love or marriage question usually fits in forty-five to sixty minutes. The chart reading itself takes about half that time, with the remainder spent on your questions and on practical planning.",
      "A full compatibility reading, where both charts are examined and the families' expectations are part of the discussion, usually needs seventy-five to ninety minutes. If only one birth time is known, the reading can still proceed but the ascendant is treated as uncertain and the session focuses more heavily on the Moon-based charts.",
      "Family and property questions often run longer than expected because several relatives' charts are involved. It is worth mentioning at the enquiry stage how many people are central to the dispute. In some cases two shorter sessions are more useful than one long one, especially when the family members need to be spoken to separately.",
      "Career, business, visa and settlement questions usually fit within sixty minutes. The exception is a decision that involves both a move abroad and a business or job change, which may need a second session once the documents or the offers are actually in hand.",
    ],
  },
  {
    id: 'service-red-flags',
    heading: 'Red Flags to Watch for in Any Astrology Service',
    paragraphs: [
      "The most common red flag is urgency created by fear. A practitioner who says something terrible will happen unless you pay today is not reading your chart. They are reading your anxiety. Genuine guidance can survive a delay of two days.",
      "The second is a promise to control another person. No chart gives anyone the power to make a specific person marry you, leave a spouse, or change their feelings. A service that offers to bind, attract or separate someone is making a claim that astrology cannot support.",
      "The third is an open-ended remedy ladder. If the first ritual does not work and the answer is a bigger ritual, and then a gemstone, and then a special yantra, you are not in a consultation. You are in a sales funnel. This practice does not sell any of those things.",
      "The fourth is vague accuracy. Statements that could apply to anyone, such as you have a sensitive mind or someone close to you has hurt you, are not readings. A real reading should reference specific houses, periods and dates, and should be willing to say when it is uncertain.",
      "The fifth is a refusal to discuss limits. Ask what the astrologer cannot help with. A practitioner who claims to solve every problem, including medical, legal and financial ones, is overstepping in a way that can cause real harm.",
    ],
  },
  {
    id: 'online-vs-offline-service',
    heading: 'Why These Services Are Delivered Online',
    paragraphs: [
      "Every service on this page is delivered by private voice or video call. That is a deliberate choice, not a limitation. Online delivery removes travel, protects privacy, and makes it possible to consult an astrologer whose method you have chosen rather than whoever happens to practise nearby.",
      "It also changes the quality of the conversation. Clients take the call from their own home, often in the evening, without a waiting room full of strangers. They can keep notes, pause, and ask for a date to be repeated. In practice, sessions conducted this way tend to be longer and more candid than office consultations.",
      "The only thing lost is physical presence, and that matters mainly for rituals and ceremonies. For a reading, a compatibility check or a timing discussion, the chart is the same whether it is studied in an office or across a video call.",
    ],
  },
];

export const SERVICES_HUB_FAQS: FaqItem[] = [
  {
    question: 'Which astrology service should I choose for a relationship problem?',
    answer:
      'If you are not yet married, start with love problem solution or inter-caste love marriage guidance. If you are married and the conflict is inside the marriage, choose husband-wife problem solution. If the issue is delay or a broken engagement, choose marriage problem solution. If you are separated and deciding whether to end the marriage, choose divorce and separation guidance.',
  },
  {
    question: 'Can I combine two services in one consultation?',
    answer:
      'Often yes, because real situations rarely fit a single label. Tell the coordinator both concerns when you enquire and the session length will be adjusted if needed. A very broad enquiry may be split into two sessions so that neither question is rushed.',
  },
  {
    question: 'Do consultation fees differ by service?',
    answer:
      'No. Fees depend on the length and complexity of the reading. A single focused question costs less than a full compatibility reading involving two charts and several divisional charts. The fee is always stated before you confirm the appointment.',
  },
  {
    question: 'Are services available outside India?',
    answer:
      'Yes. Consultations are delivered online by voice or video call, and clients in Canada, Australia, the UK, the USA and New Zealand are scheduled in their local time zone wherever possible.',
  },
  {
    question: 'Will I be asked to buy gemstones or rituals?',
    answer:
      'No. The practice does not sell gemstones, yantras, talismans or paid rituals, and does not make results conditional on buying anything. Any spiritual suggestion offered is simple, optional and free to practise at home.',
  },
  {
    question: 'Can one consultation cover concerns from more than one service area?',
    answer:
      'Often, yes. Tell the coordinator the main concern and any connected questions when you enquire. The session can then be scoped appropriately; if several topics need detailed chart analysis, the coordinator will explain whether more time or a separate session is advisable.',
  },
  {
    question: 'What birth information helps the astrologer prepare for a service?',
    answer:
      'Your birth date, recorded birth time if known, and birthplace help prepare the chart. For compatibility topics, the other person’s details can also help when they are genuinely available and shared with their knowledge. An uncertain time should be identified as uncertain.',
  },
  {
    question: 'Are the service descriptions a promise of a particular result?',
    answer:
      'No. Each description explains the chart factors and questions a consultation may cover. Astrology is offered as belief-based perspective for reflection; it cannot guarantee a marriage, reconciliation, visa, job, health outcome, or another person’s choices.',
  },
];
