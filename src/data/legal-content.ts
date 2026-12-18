import type { ContentSection } from '@/types/content';

export const PRIVACY_SECTIONS: ContentSection[] = [
  {
    id: 'what-we-collect',
    heading: 'What Information We Collect',
    paragraphs: [
      "Contact and booking form details stay in your browser while you complete the form. Submitting the form opens a prefilled WhatsApp message; the details are sent to the practice only if you choose Send in WhatsApp. The message may include your name, email, phone number, country or city, time zone, selected consultation area, question, and any birth details you choose to provide.",
      "We do not ask for identity documents, passports, bank statements, medical records or court papers. If you send them anyway, they are not needed for the reading and will be deleted rather than stored. The minimum information needed to read a chart is a birth date, a birth time and a birth place.",
      "Our web server records standard technical data such as the time of a request, the pages viewed and the browser type. This is used for security and for understanding which pages are useful. It is not linked to the content of your message, and it is not used to build a personal profile of your situation.",
      "Payment details are handled by the payment provider you use, not by this website. We do not store card numbers, bank credentials or wallet identifiers.",
    ],
  },
  {
    id: 'how-we-use-it',
    heading: 'How the Information Is Used',
    paragraphs: [
      "Your details are used to reply to your enquiry, to propose available slots in your own time zone, to confirm an appointment, to prepare the chart before the session, and to answer a follow-up question afterwards.",
      "If you provide an email address, it may be used to send a booking confirmation, a reminder the day before the session and, only where you have agreed, an occasional note about new articles or services. Every such email includes a way to unsubscribe, and unsubscribing does not affect any appointment you have booked.",
      "We do not sell, rent or trade your information, or share it with advertisers or data brokers. If you choose to send a form message through WhatsApp, WhatsApp and its provider process that message under their own privacy practices. The website does not send it automatically, and the practice receives it only after you tap Send. Other disclosures are limited to what is needed to deliver a service you request or what the law requires.",
      "Notes taken during preparation and during the session are kept solely to support follow-up questions. They are not used as case studies, testimonials or marketing material without explicit written permission from you.",
    ],
  },
  {
    id: 'consultation-confidentiality',
    heading: 'Confidentiality of the Consultation',
    paragraphs: [
      "Everything discussed in a consultation is confidential: your birth details, your relationship situation, your family circumstances, your health concerns, your finances and anything else you choose to share.",
      "Sessions are one-to-one. They are not recorded by default. If a recording is made at a client's request, it is made on the client's own device and only with the astrologer's agreement.",
      "If a family member contacts the practice asking about you, they are told only that no information can be shared. This applies to spouses, parents, siblings and adult children alike, because confidentiality belongs to the person who booked.",
      "You may book under a first name or initials. You do not have to give a reason. Providing a full legal name is never a condition of a reading.",
      "There are narrow legal limits to confidentiality. If there is a clear and immediate risk to life, or a legal obligation to disclose information, the practice may act on that. Those situations are rare and would be handled as narrowly as possible.",
    ],
  },
  {
    id: 'cookies-tracking',
    heading: 'Cookies, Analytics and Third Parties',
    paragraphs: [
      "The site uses only the cookies needed for it to function, such as remembering form state during a single visit. We do not use advertising cookies, cross-site tracking pixels or profile-building scripts.",
      "If analytics are used, they measure aggregate page views and referrers rather than individual behaviour. Analytics data does not include the content of your enquiry, and it is not combined with your contact details.",
      "Embedded content, such as fonts, is served from this domain where possible. Opening a WhatsApp link takes you to a third-party service; if you send a message there, WhatsApp handles it under its own privacy practices, which we do not control.",
      "You can block cookies in your browser settings. Blocking them may affect how forms behave, but it will not prevent you from contacting us by email or phone.",
    ],
  },
  {
    id: 'retention',
    heading: 'How Long Information Is Kept',
    paragraphs: [
      "Enquiries received by the practice that do not become appointments are kept for up to twelve months so that a returning client does not have to repeat themselves, then deleted. Copies in WhatsApp may also be subject to WhatsApp's own retention and privacy practices.",
      "Consultation records are kept for as long as is useful for follow-up questions, typically up to two years from the last session, and then deleted or archived in an anonymised form. Birth details alone, without a name or contact address, are retained only if you have agreed to be contacted about a future session.",
      "Email correspondence is kept in the mailbox for up to three years for continuity, then deleted. Technical server logs are rotated on a shorter cycle, usually within ninety days.",
      "You can ask for earlier deletion at any time. See the section on your rights below.",
    ],
  },
  {
    id: 'your-rights',
    heading: 'Your Rights and How to Use Them',
    paragraphs: [
      "You have the right to know what information is held about you, to receive a copy of it, to correct anything that is wrong, and to have it deleted. You also have the right to withdraw consent for marketing emails at any time, and to object to any use of your information that is not strictly necessary to deliver a service you requested.",
      "To exercise any of these rights, write to the contact email below with the request and enough detail to identify your record, such as the email address used for booking and the approximate date. Requests are acknowledged within a few working days and actioned within thirty days.",
      "If you are in a jurisdiction with specific data protection rules, such as the United Kingdom, the European Union, Canada, Australia or New Zealand, those rules apply in addition to this policy. We will make reasonable efforts to meet the requirements of the region you are writing from.",
      "If you are dissatisfied with the response, you may complain to the relevant supervisory authority in your country.",
    ],
  },
  {
    id: 'security',
    heading: 'Security and Storage',
    paragraphs: [
      "Form details are not posted to our web server. The form prepares a WhatsApp message in your browser, and no message is sent until you tap Send in WhatsApp. If you do, WhatsApp processes the message under its own security and privacy practices. Access to enquiry records received by the practice is limited to the astrologer and coordinator.",
      "No system is perfectly secure. We take reasonable technical and organisational measures to protect information, including limiting access, keeping software updated, and deleting records that are no longer needed. If a breach occurs that affects your information, you will be informed without undue delay.",
      "We do not store payment card details on this site. Payments are processed by a third-party provider whose own security controls apply.",
      "Because consultations involve personal matters, treat any email or message account you use as part of your own security. Where possible, use an account with two-factor authentication, and avoid sharing sensitive details in a shared or public device.",
    ],
  },
  {
    id: 'changes-contact',
    heading: 'Changes to This Policy and How to Contact Us',
    paragraphs: [
      "This policy may be updated when the way we handle information changes. The date at the top of the page indicates when it was last revised. Material changes affecting how your information is used will be communicated to clients with an active booking before they take effect.",
      "For any question about this policy, or to exercise your rights, write to the contact email listed on the contact page. Include the word privacy in the subject line so that the request is routed correctly.",
      "If your enquiry is urgent, use the phone number on the contact page. Privacy requests are handled in writing, but an urgent concern about a possible breach will be addressed immediately.",
    ],
  },
  {
    id: 'children',
    heading: 'Children and Family Members',
    paragraphs: [
      "This service is intended for adults. Consultations for a child are booked by a parent or guardian, who provides the details and takes part in the session.",
      "When a parent asks about an adult child's marriage, career or health, the session focuses on the parent's own chart and the family pattern. Reading another adult's chart in detail requires that person's knowledge and consent, and the practice will say so when the request crosses that line.",
      "Where a booking involves a family dispute, information shared by one family member is never passed to another. If two relatives book separately, each receives only their own reading.",
    ],
  },
  {
    id: 'third-party-details',
    heading: 'Details You Share About Other People',
    paragraphs: [
      "Many enquiries include a partner's, parent's or relative's birth details. Those details are used only to prepare the compatibility or family reading you requested, and are held under the same confidentiality rules as your own.",
      "You should share another person's birth details only if you have a reasonable basis for doing so, such as it being publicly known family information or a spouse's date recorded on a marriage certificate. Never share identity documents belonging to someone else.",
      "If the person concerned later asks for their details to be removed, that request will be honoured, even if it comes indirectly.",
    ],
  },
  {
    id: 'international-rights',
    heading: 'Regional Rights and Cross-Border Transfers',
    paragraphs: [
      "Information is stored on servers and services that may be located outside your country. Where a transfer crosses borders, it occurs for the purpose of delivering the service you requested and is limited to what is necessary.",
      "Clients in the European Union and United Kingdom have rights under the GDPR and UK GDPR, including access, rectification, erasure, restriction, portability and objection. Clients in Canada have rights under PIPEDA and applicable provincial laws, clients in Australia under the Privacy Act and the Australian Privacy Principles, and clients in New Zealand under the Privacy Act 2020.",
      "The practices described in this policy are designed to meet those standards generally. If a specific regional requirement applies to you and is not covered here, mention it in your request and it will be addressed.",
    ],
  },
  {
    id: 'automated-tools',
    heading: 'Automated Tools, AI and Human Review',
    paragraphs: [
      "Some parts of this website may use automated tools to filter spam, route enquiries or summarise a long message for the coordinator. These tools operate on the text you submit and are used only to make a reply faster and more accurate.",
      "No consultation is delivered by software. The chart is drawn and interpreted by the astrologer, and the reading you receive in a session is a human reading.",
      "Written guides on this site are prepared with editorial and research support, then reviewed for technical accuracy before publication. They are educational material, not personalised predictions.",
      "If you would prefer that your enquiry not be summarised by an automated tool, say so in the first line and it will be handled manually.",
    ],
  },
  {
    id: 'data-requests-timeline',
    heading: 'What Happens When You Make a Data Request',
    paragraphs: [
      "Send the request by email and include the address or phone number used at booking, the approximate date, and the specific right you are exercising: access, correction, deletion, restriction or objection.",
      "You will receive an acknowledgement within a few working days. The request is then verified, typically by confirming from the original contact channel, to ensure the information is not released to someone else.",
      "Most requests are completed within thirty days. Complex cases, or those involving archived records, may take longer, and you will be told why.",
      "Deletion is permanent. If you later return for a consultation, you will be asked to provide your birth details again rather than having them retrieved.",
    ],
  },
];

export const DISCLAIMER_SECTIONS: ContentSection[] = [
  {
    id: 'nature-of-service',
    heading: 'The Nature of This Service',
    paragraphs: [
      "Vedic astrology consultations offered through this website are a traditional, belief-based advisory practice. They are intended for personal reflection, for understanding patterns of temperament and timing, and for thinking through decisions with a different perspective.",
      "A consultation is not a prediction service in the commercial sense. The astrologer describes what a chart shows, where it is clear and where it is ambiguous, and what the current periods suggest. You are free to accept, question or disregard any part of that.",
      "Nothing on this website should be read as a promise about your future. Charts describe conditions; they do not determine outcomes, and they cannot account for the choices made by other people.",
    ],
  },
  {
    id: 'medical',
    heading: 'Medical: Not a Substitute for Healthcare',
    paragraphs: [
      "Astrology cannot diagnose, treat, cure or prevent any illness. It is not a medical device, a therapy and not a substitute for a qualified doctor.",
      "If you have symptoms, get them investigated by a medical professional. Do not delay an appointment, stop a prescribed medication or change a treatment plan because of anything said in a consultation.",
      "Where a reading touches on health, it is confined to stress, routine, rest and the emotional load of a period. Any suggestion in that area is complementary and optional, and it never replaces clinical care.",
      "If you are experiencing a medical emergency, contact emergency services immediately.",
    ],
  },
  {
    id: 'mental-health',
    heading: 'Mental Health and Distress',
    paragraphs: [
      "Astrology can be a meaningful reflective practice for some people, but it is not therapy. A consultation is not a crisis service and cannot provide the support that a trained mental health professional can.",
      "If you are experiencing persistent low mood, anxiety, intrusive thoughts or thoughts of self-harm, please speak to a doctor or a mental health professional. In an emergency, contact your local emergency number or a crisis line in your country.",
      "Clients sometimes come to astrology when they are already in distress. The practice will not add to it. If a conversation suggests that professional support is the right next step, you will be told that plainly rather than being given more predictions.",
    ],
  },
  {
    id: 'legal-financial-immigration',
    heading: 'Legal, Financial and Immigration Matters',
    paragraphs: [
      "Astrology cannot interpret a statute, value a claim, advise on an investment or influence an immigration decision. Those questions belong to qualified lawyers, accountants, financial advisers and registered immigration consultants.",
      "A reading may discuss timing, emotional cost and the personal pressure surrounding such matters. It will not advise you on what to file, how to appeal or where to invest.",
      "Never make a legal, financial or immigration decision solely on the basis of a consultation. Treat any guidance in these areas as a prompt for a conversation with a professional, not as a conclusion.",
      "If someone claiming to represent this practice offers to guarantee a visa, a settlement or a financial outcome, it is not from this practice. Report it using the contact page.",
    ],
  },
  {
    id: 'no-guarantees',
    heading: 'No Guarantees and No Influence Over Others',
    paragraphs: [
      "This practice does not guarantee that a person will marry, that a marriage will be repaired, that a job will be offered, that a visa will be approved or that a dispute will be resolved.",
      "It also does not offer to influence another person's feelings, decisions or actions. No chart gives anyone that power, and any practitioner who claims it is making a claim that astrology cannot support.",
      "Where a client asks for such an outcome, the response will be honest: the reading can describe your side of the situation, the timing and the patterns, but it cannot move another person. Where that answer is unwelcome, it is still the answer.",
      "Remedies offered here, if any, are simple, free and optional. Nothing is sold as a condition of a result.",
    ],
  },
  {
    id: 'accuracy',
    heading: 'Accuracy, Interpretation and Free Will',
    paragraphs: [
      "A chart depends on the accuracy of the birth details. If the recorded time is wrong, the ascendant and house structure may be wrong, and the reading may describe a different life. Clients are told this before booking.",
      "Even with accurate details, astrology is an interpretive tradition. Two competent astrologers can read the same chart differently, particularly on timing. Where interpretations differ, the difference is part of the method rather than evidence of fraud.",
      "Free will remains central. A favourable period does not produce an event without action, and a difficult period does not force a disaster. The chart describes the terrain; the walking is yours.",
      "If a prediction does not come true, that is information. It may mean the timing was misjudged, the birth details were wrong, or the chart was read too confidently. Clients are encouraged to say so, because it makes the next reading better.",
    ],
  },
  {
    id: 'external-links',
    heading: 'External Links and Third-Party Content',
    paragraphs: [
      "This website may link to external sources for further reading. Those sites are not under our control, and their content, accuracy and privacy practices are their own responsibility.",
      "Blog articles are educational. They explain methods and principles in general terms and are not personalised predictions. Do not act on a general article as though it were a reading of your chart.",
      "Where an article references classical texts or traditional rules, it is doing so for explanation. No article on this site is a complete treatment of a technique, and none replaces formal training.",
    ],
  },
  {
    id: 'fees-and-expectations',
    heading: 'Fees, Expectations and What Is Not Sold',
    paragraphs: [
      "The fee pays for time and preparation. It does not buy a result. No payment increases the likelihood that a particular event will occur, and no additional payment will be requested to make a prediction come true.",
      "This practice does not sell gemstones, yantras, talismans, protection amulets, sacrificial rituals or remote puja services. If a suggestion is offered, it is free, simple and optional, such as a disciplined routine or a charitable habit.",
      "Consultation fees are quoted before payment and do not change afterwards. A client who believes a fee was misrepresented should raise it directly using the contact page.",
    ],
  },
  {
    id: 'testimonials-and-cases',
    heading: 'Client Stories, Testimonials and Privacy',
    paragraphs: [
      "Any client story published on this site or in marketing material is shared only with explicit written consent, with identifying details removed. Stories without such consent are never published, even in shortened form.",
      "Composite examples used in guidance articles are clearly constructed illustrations, not records of real consultations.",
      "Feedback you send voluntarily may be summarised in aggregate, such as common questions received, without attribution or personal detail.",
    ],
  },
  {
    id: 'relationship-guidance',
    heading: 'Relationship Guidance and Other People',
    paragraphs: [
      "Many consultations concern a relationship with another person. In those sessions, the reading describes your chart, the shared pattern, and the timing. It does not claim to know what the other person will decide, and it does not offer to make them decide differently.",
      "If the other person's chart is available and consent is clear, it can be read to understand the dynamic. If consent is not clear, the session stays with your chart and the pattern between the two.",
      "Where a client asks for a result that depends entirely on another person, such as a reunion with a former partner, the answer given is honest: the chart can help you understand and prepare, but it cannot move another person's free will.",
    ],
  },
  {
    id: 'commercial-transparency',
    heading: 'Transparency About Business Relationships',
    paragraphs: [
      "This is a commercial practice. Consultations are paid, and the site exists in part to attract clients. That does not change the standard of honesty in a reading, but it should be known plainly.",
      "The practice earns nothing from recommending a gemstone, a ritual, a temple, a travel agency or a legal firm. Where a client is referred to a professional, it is a referral without commission.",
      "Any affiliate link, sponsored placement or paid partnership, if it ever appears, will be labelled as such. None exists on this site at the time of writing.",
    ],
  },
];

export const TERMS_SECTIONS: ContentSection[] = [
  {
    id: 'nature-of-services',
    heading: 'Nature of the Services',
    paragraphs: [
      "Astrology consultation services provided through this website consist of a private online session in which a Vedic astrologer reads a birth chart and discusses the client's questions. The service is advisory, traditional and belief-based.",
      "The service does not include medical, legal, financial, psychological or immigration advice, and no statement made during a consultation should be relied on as such.",
      "By submitting an enquiry or booking a session, you confirm that you understand the nature of the service described here and in the disclaimer.",
    ],
  },
  {
    id: 'enquiries-appointments',
    heading: 'Enquiries, Appointments and Confirmation',
    paragraphs: [
      "Submitting a form on this website registers an enquiry. It does not create a confirmed appointment and does not oblige either party to proceed.",
      "An appointment is confirmed only when the coordinator has confirmed availability in writing, the fee has been agreed and payment has been completed. Until then, no slot is held.",
      "The client is responsible for providing accurate birth details and for confirming the appointment time in their own time zone. Where a booking was made for a different city from the one the client is in on the day, the client should notify the coordinator immediately.",
    ],
  },
  {
    id: 'fees-payment',
    heading: 'Fees and Payment',
    paragraphs: [
      "Fees depend on the length and complexity of the session and are stated before payment. The fee quoted at confirmation does not change after the session.",
      "Payment is made only through the method instructed in writing by the coordinator. This practice does not request payment through social media messages, personal wallets or QR codes sent by unverified accounts.",
      "The fee covers preparation, the live session and one short follow-up question. It does not cover gemstones, rituals, travel or any guaranteed outcome, none of which are offered.",
    ],
  },
  {
    id: 'cancellation',
    heading: 'Rescheduling, Cancellation and Refunds',
    paragraphs: [
      "If the client needs to reschedule, a message with reasonable notice allows the fee to be carried forward to another slot without penalty.",
      "Sessions missed without any notice are treated as completed, because the slot is reserved exclusively and the chart is prepared in advance.",
      "If the astrologer must reschedule, the client may choose the next available slot or a full refund.",
      "If a session is interrupted by a technical failure, the remaining time is rescheduled at no additional cost.",
    ],
  },
  {
    id: 'client-responsibilities',
    heading: 'Client Responsibilities',
    paragraphs: [
      "The client agrees to provide honest birth details and to indicate clearly where the birth time is uncertain. Invented details produce a reading of the wrong chart.",
      "Decisions about relationships, marriage, health, finances, employment and immigration remain solely the client's responsibility.",
      "The client agrees not to record a session without the astrologer's consent, and not to publish or share the astrologer's private contact details or any confidential material from the session.",
      "The client agrees to behave respectfully. Abusive, threatening or harassing behaviour ends the session without refund.",
    ],
  },
  {
    id: 'astrologer-responsibilities',
    heading: 'Responsibilities of the Practice',
    paragraphs: [
      "The practice agrees to read the chart prepared from the details provided, to explain the reasoning where possible, and to answer questions honestly, including where the answer is that the chart is unclear.",
      "The practice agrees not to make claims it cannot support, not to create unnecessary urgency, and not to sell remedies, gemstones or rituals.",
      "The practice agrees to keep client information confidential as described in the privacy policy, and to recommend a qualified professional where a question falls outside the scope of astrology.",
    ],
  },
  {
    id: 'intellectual-property',
    heading: 'Intellectual Property and Website Use',
    paragraphs: [
      "The text, structure and design of this website are the property of the practice. You may read, share and quote short excerpts with attribution. Republishing substantial portions, scraping the content or reusing it to train another service is not permitted without written consent.",
      "Images and logos on this site may not be reused without permission.",
      "You may not attempt to interfere with the site's operation, submit automated bulk enquiries or use the contact forms to send unsolicited commercial messages. Automated spam filters are applied, and abusive use is blocked.",
    ],
  },
  {
    id: 'liability-governing-law',
    heading: 'Limitation of Liability, Governing Law and Changes',
    paragraphs: [
      "To the extent permitted by law, the practice is not liable for decisions made by a client in reliance on a consultation. The service is advisory and the client retains full responsibility for their choices.",
      "Nothing in these terms excludes liability that cannot lawfully be excluded under applicable consumer protection law.",
      "These terms are governed by the laws of India, without prejudice to any mandatory consumer protections available in the client's own country of residence.",
      "These terms may be updated from time to time. The version in force at the time of a booking applies to that booking. Continued use of the website after an update constitutes acceptance of the revised terms.",
    ],
  },
  {
    id: 'communications',
    heading: 'Communications and Marketing',
    paragraphs: [
      "If you choose to send an enquiry through WhatsApp, you ask the practice to reply about that enquiry using the contact details you provided. Appointment confirmations and reminders are sent as part of an active booking through an agreed contact channel.",
      "Marketing emails are sent only with your consent and can be stopped at any time using the unsubscribe link or by writing to the contact address. Unsubscribing does not affect an existing appointment.",
      "The practice does not send unsolicited bulk messages and does not purchase contact lists.",
    ],
  },
  {
    id: 'disputes',
    heading: 'Complaints and Dispute Resolution',
    paragraphs: [
      "If you are unhappy with a session, raise it first with the coordinator in writing and explain specifically what went wrong. Most issues, such as a misheard detail or an unanswered question, can be resolved with a short follow-up call at no charge.",
      "Unresolved disputes are addressed case by case, with the aim of a fair outcome rather than a legal argument. Where the law of your country provides mandatory consumer rights, those rights take precedence over anything written in these terms.",
      "Claims are not a substitute for the discussion that usually resolves them. In the practice's experience, a client who explains exactly what was expected is almost always better served than one who sends a formal notice.",
    ],
  },
  {
    id: 'termination',
    heading: 'Ending a Session or Refusing a Booking',
    paragraphs: [
      "The practice may decline an enquiry, or end a session, where the request falls outside the scope of astrology, where a client seeks help to harm another person, or where behaviour becomes abusive.",
      "Where a session is ended for abusive behaviour, the fee is not refunded. Where a booking is declined before payment, no fee is due.",
      "A client may end a session at any time. Where a substantial part of the session has already been delivered, the fee is not refunded; where the session has barely begun, a fair partial refund is considered.",
    ],
  },
  {
    id: 'website-availability',
    heading: 'Website Availability and Accuracy',
    paragraphs: [
      "The website is provided as is. It may be unavailable during maintenance or due to hosting issues. Where a scheduled appointment is affected, the coordinator will contact you directly rather than relying on the site.",
      "Every effort is made to keep contact details, prices and schedules accurate. Where a typographical error causes a price to be displayed incorrectly, the practice will not hold the client to that error and will offer the correct price before proceeding.",
      "Links to external websites are provided for convenience. The practice is not responsible for their content or their privacy practices.",
    ],
  },
  {
    id: 'entire-agreement',
    heading: 'Entire Agreement and Severability',
    paragraphs: [
      "These terms, together with the privacy policy and the disclaimer, form the entire agreement between the client and the practice regarding consultations purchased through this website.",
      "If any provision is found to be unenforceable, it will be read down to the minimum extent necessary and the remaining provisions will continue in force.",
      "A failure to enforce a provision on one occasion does not constitute a waiver of that provision on later occasions.",
    ],
  },
];
