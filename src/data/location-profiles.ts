import type { LocationSectionProfile } from '@/data/location-sections';

const SCHEDULING_24_7 =
  'Consultation enquiries are welcome 24/7. Appointment options are coordinated in your local time zone and confirmed in writing before booking.';

/**
 * Hand-written, location-specific body copy.
 * Keyed by LocationPageData.urlSlug.
 *
 * Each entry must read as if written for that place: local family system,
 * migration pattern, professional pressure and scheduling reality.
 * No paragraph should be reusable in another city without rewriting.
 */
export const LOCATION_PROFILES: Record<string, LocationSectionProfile> = {
  'astrologer-in-india': {
    context:
      'India is not one consultation market. A client in a metro brings a question about a stalled marriage proposal, a client in a tier-two town brings the same question with a much larger cast of relatives, and a client in a village may be calling from a shared phone on a terrace. The reading has to hold all three.',
    commonQuestions:
      'The questions from India cluster around marriage timing and Kundli Milan, inter-caste and inter-religion love marriages, husband-wife friction in joint families, delays in a child, career shifts after a layoff, and property or ancestral matters that involve siblings. Visa and overseas settlement questions are also common, though they usually begin as a family question before they become a personal one.',
    readingFocus:
      'Family astrology runs deeper here than in most markets. The 4th house matters as much as the 7th in a marriage reading, because the marriage is often lived with parents nearby. Mangal Dosha, Kaal Sarp Dosha and Sade Sati come up constantly, and a large part of the session is spent restoring proportion to those labels rather than repeating them.',
    scheduling: SCHEDULING_24_7,
    localNuance:
      'A pressure worth naming: relatives often arrive at a reading with a verdict already prepared. A consultation is a private conversation between the astrologer and the person whose chart is being read, and family members are not briefed on what was discussed. That boundary is stated at the start and kept.',
    closing:
      'If you are in India and the question involves family expectations, an old obstruction or a timing decision, an online reading gives you the same privacy as an office visit without the travel, the queue or the chance of meeting a neighbour in the waiting room.',
  },

  'astrologer-in-canada': {
    context:
      'Canadian clients are usually balancing two calendars. Work here runs on one clock, family in India runs on another, and decisions about marriage, property, parents or a child’s future have to satisfy both. That double calendar is the actual subject of many readings.',
    commonQuestions:
      'The recurring questions from Canada are PR and immigration timing, marriage proposals that involve families in two countries, long-distance or arranged marriages, career and workplace shifts, and the strain of supporting ageing parents from abroad. A significant number arrive after a relationship has become a decision rather than a difficulty.',
    readingFocus:
      'For NRIs the reading leans on the 9th, 12th and 4th houses alongside the 7th, because migration, foreign residence and ties to the birthplace are chart matters in their own right. The Dasha timeline is often examined specifically for windows that suit travel, filing dates or a wedding that must fit around leave from work.',
    scheduling: SCHEDULING_24_7,
    localNuance:
      'A quiet pattern: many Canadian clients have already had a reading in India, usually arranged by a parent, and have never had one they asked for themselves. The questions in those two readings are rarely the same, and it is worth saying so at the start.',
    closing:
      'If you are in Canada and carrying a decision that affects people on both sides of the ocean, bring the decision rather than the background. The chart is more useful when it is asked a specific question.',
  },

  'astrologer-in-australia': {
    context:
      'Australia’s Indian diaspora is younger and more spread out than in North America, with heavy concentrations in Melbourne, Sydney, Perth and Brisbane. Many clients are students who arrived recently, early-career professionals on a visa clock, or young families whose parents are still in India.',
    commonQuestions:
      'Questions from Australia tend to be concrete and time-bound: student visa and PR pathways, a job offer that expires, a marriage proposal where one partner is in Australia and the other in India, homesickness that has become a relationship problem, and whether to settle here or return. Family conflict questions usually involve parents who have never visited.',
    readingFocus:
      'The 12th house and 9th house readings matter as much as the 7th for this group, since residence abroad and its emotional cost are central. The session also spends real time on the Saturn periods that often coincide with the first difficult years after migration, because those years get misread as a sign that the move was wrong.',
    scheduling: SCHEDULING_24_7,
    localNuance:
      'One thing worth saying plainly: distance from family does not remove family expectations, it only slows the conversation. Several sessions a month are essentially about how to have a difficult conversation with a parent across a nine-hour gap.',
    closing:
      'If you are in Australia and the question is about staying, returning, marrying or timing a filing, the reading works best when you bring the dates you are actually working with.',
  },

  'astrologer-in-uk': {
    context:
      'The UK diaspora is older and more settled than most, with clients who are second and third generation as well as recent arrivals. That mix produces two very different kinds of reading: one where family tradition is still the frame, and one where the client is asking whether the tradition applies to them at all.',
    commonQuestions:
      'Questions from the UK include marriage timing across two cultures, inter-caste and inter-faith relationships, family expectations after a divorce, career questions in a tighter job market, and the perennial question of whether to remain in the UK or move back. A steady share involve children of immigrants negotiating with parents.',
    readingFocus:
      'For second-generation clients the session often works on identity as much as prediction: which parts of the family chart are actually being lived, and which are being carried out of duty. The 4th house and Moon sign carry disproportionate weight in those conversations, and the Dasha timeline is used to distinguish a temporary family crisis from a long pattern.',
    scheduling: SCHEDULING_24_7,
    localNuance:
      'Privacy is often a bigger concern in the UK than in India, particularly for clients who know relatives in the same community. Sessions are private by default, nothing is shared with family, and clients are welcome to use a first name only.',
    closing:
      'If you are in the UK and the question sits between two cultures, say both out loud in the session. A reading that only honours one of them is usually not much use.',
  },

  'astrologer-in-usa': {
    context:
      'The United States has the largest Indian diaspora and the widest range of client situations, from H-1B holders on a renewal clock to second-generation clients who have never lived in India. Travel distance makes family decisions slower and more expensive here, and readings often carry that weight.',
    commonQuestions:
      'The most common US questions are visa and green-card timing, job changes and layoffs, arranged marriage introductions coordinated across continents, relationship conflicts intensified by distance, and decisions about ageing parents who may or may not move to the US. Business owners ask about partnerships and about the timing of a launch or exit.',
    readingFocus:
      'The reading frequently separates a career question from a family one that has been dressed up as career. A client saying “should I take this job” may really be asking whether they can afford a wedding. The 2nd, 6th, 7th and 10th houses are examined together in those cases, and the Navamsha is used to check whether the career promise is durable or just a good transit.',
    scheduling: SCHEDULING_24_7,
    localNuance:
      'Many US clients are paying for a reading themselves for the first time and have no family involvement at all. That freedom often produces more honest questions, and also more uncertainty about what to ask. Vague questions are fine at the start, and part of the session is spent sharpening them.',
    closing:
      'If you are in the US, bring the decision, the deadline and the people affected. That is usually enough to make the reading specific.',
  },

  'astrologer-in-new-zealand': {
    context:
      'New Zealand is a small market with a tight-knit diaspora, mostly in Auckland, Wellington and Christchurch. Clients are often recent migrants, skilled workers on a residence pathway, or families who moved for a quieter life and are now asking whether the quiet is what they wanted.',
    commonQuestions:
      'Questions from New Zealand commonly involve residence and work visa timing, a marriage proposal with one partner offshore, career isolation after migrating, children’s schooling and family decisions, and loneliness that has started to affect a relationship. Distance from relatives is a factor in almost every case.',
    readingFocus:
      'The reading gives real attention to the 4th house (home, roots, emotional base) and the 12th (foreign residence, loss, inner life), since clients here have usually made a decision that changed both. Saturn and Rahu periods are examined closely because they often govern the first hard years of settlement, and clients benefit from hearing that those years are a phase with a shape rather than proof of a mistake.',
    scheduling: SCHEDULING_24_7,
    localNuance:
      'Because the community is small, discretion matters more here than in larger diaspora centres. Clients sometimes prefer not to name their city in the booking form, which is entirely acceptable and does not affect the chart.',
    closing:
      'If you are in New Zealand and the question is whether to stay, build or move again, the reading can help you see which part of your difficulty is timing and which part is circumstance.',
  },

  'astrologer-in-delhi-ncr': {
    context:
      'Delhi NCR is a sprawl of very different lives: government service, corporate jobs, family businesses, students preparing for competitive exams, and a large migrant workforce from Bihar, Uttar Pradesh and beyond. A single city name hides all of it, which is why the first few minutes of a session are spent locating the actual situation.',
    commonQuestions:
      'Marriage timing is the single most common question, usually with a family deadline attached. Others include government exam and job selection results, court cases and property disputes, husband-wife conflict in a joint family, delayed conception, and decisions about moving abroad. Navigation of in-laws and household politics comes up constantly.',
    readingFocus:
      'In NCR readings the 10th and 6th houses often get as much attention as the 7th, because career and competition are tightly bound to marriage decisions. The session usually distinguishes between a family’s preferred timeline and the chart’s, and names the gap honestly rather than smoothing it over.',
    scheduling: SCHEDULING_24_7,
    localNuance:
      'A common pressure: a reading requested by a parent on behalf of an adult child, with the child not present. That is declined politely, because a chart read without the person’s participation tends to produce advice nobody can use.',
    closing:
      'If you are in Delhi NCR and the question has a deadline set by someone else, bring that deadline. Knowing the real clock is part of reading the chart.',
  },

  'astrologer-in-gurugram': {
    context:
      'Gurugram is the corporate edge of Delhi NCR: multinational offices, startups, gated housing, and a large service workforce commuting in from Faridabad, Delhi and beyond. Income levels are high, working hours are long, and many residents are migrants with family still elsewhere.',
    commonQuestions:
      'Career and salary questions, job changes and layoffs, marriage timing squeezed between work and family, husband-wife friction caused by schedules rather than by any dramatic event, and questions about moving abroad or settling in India. Couples often ask about a child’s timing alongside a promotion.',
    readingFocus:
      'The reading often separates a genuine relationship problem from simple exhaustion. The 6th and 10th houses get close attention in career matters, and the Navamsha is used to test whether a role is a good fit or merely a well-paid one. For marriage, the 7th is read with the 2nd, since money and in-law expectations are frequent sources of friction.',
    scheduling: SCHEDULING_24_7,
    localNuance:
      'A pattern here: decisions are often made quickly and regretted at leisure. The session is most useful when it slows a decision down by one Dasha season rather than adding urgency to it.',
    closing:
      'If you are in Gurugram and the question is whether to switch jobs, move abroad or marry now, bring the offers or dates you actually have. Specific inputs make for a specific reading.',
  },

  'astrologer-in-mumbai': {
    context:
      'Mumbai compresses wealth and precarity into the same street. Clients may be film and media professionals, finance workers, textile and diamond trade families, or migrants from Konkan, Gujarat and the Hindi belt living in shared housing. The city’s speed shows up in the questions, which tend to be urgent.',
    commonQuestions:
      'Mumbai clients most often ask about career timing in a volatile industry, love marriages across community lines, husband-wife problems complicated by long commutes and cramped housing, property and inheritance disputes, and visa or overseas plans. Marathi, Hindi and English mix freely in the same session.',
    readingFocus:
      'The reading often focuses on whether a period supports a bold move or a patient one, because Mumbai punishes bad timing more visibly than slower cities. The 7th house is read with real attention to living arrangements, since couples here frequently live with parents or long distances apart.',
    scheduling: SCHEDULING_24_7,
    localNuance:
      'Mumbai clients are unusually willing to say difficult things out loud, which makes readings more productive than average. The only recurring caution is that urgency is contagious: a decision made in panic is often relitigated a month later.',
    closing:
      'If you are in Mumbai and something has a deadline, say so early. The session can be structured around it.',
  },

  'astrologer-in-bangalore': {
    context:
      'Bangalore brings together the tech and startup workforce, a large student population, Kannada-speaking families who have lived here for generations, and migrants from every Indian state. The same city holds a client stuck in a visa queue and a family negotiating a traditional marriage.',
    commonQuestions:
      'Career and job switching questions dominate, often tied to layoffs or a startup’s uncertain runway. Marriage timing, inter-caste relationships, long-distance marriages, and questions about settling here versus returning home are common. Students ask about exams and about the first years away from family.',
    readingFocus:
      'Because so many clients are in technical and entrepreneurial work, the 10th, 6th and 11th houses are read with care, and the Navamsha is used to test whether a career promise is a phase or a foundation. For relationship questions the 7th is read alongside the 4th, since housing and family proximity are usually part of the decision.',
    scheduling: SCHEDULING_24_7,
    localNuance:
      'A pattern worth naming: many clients here are doing well professionally and unhappy privately, and they book a “career” reading when the real question is relational. The session usually discovers this within ten minutes, and the chart supports the shift.',
    closing:
      'If you are in Bangalore and the presentation of the problem does not match the feeling behind it, bring the feeling too. It usually points to the more useful question.',
  },

  'astrologer-in-hyderabad': {
    context:
      'Hyderabad mixes old city family networks, a booming IT and pharma sector, and a large student population from Andhra Pradesh, Telangana and beyond. Family astrology remains strong here, and many clients arrive with a chart already read by a local priest or relative.',
    commonQuestions:
      'Marriage matching and timing, job changes in IT and pharma, overseas migration to the US and UK, health questions about a parent, and property or courtroom matters are the recurring themes. Inter-religion and inter-caste marriages come up, though often framed more carefully than in some other cities.',
    readingFocus:
      'Telugu and Urdu-speaking clients sometimes have their own established Astro Naveen Sharma references, and a session that does not acknowledge that tends to lose trust. The reading therefore explains its method openly, compares where it agrees with the older reading and where it does not, and gives reasons rather than verdicts.',
    scheduling: SCHEDULING_24_7,
    localNuance:
      'A common request is a second opinion on a dosha that a family priest has already named. That is a legitimate reason to book, and the answer is often that the dosha exists but is cancelled, mitigated or simply less decisive than it was presented.',
    closing:
      'If you are in Hyderabad and already have a reading, bring its conclusions. It is easier to compare than to start again.',
  },

  'astrologer-in-chennai': {
    context:
      'Chennai is a city where tradition is worn lightly and kept firmly. Clients include Tamil-speaking families, students, healthcare and IT professionals, and a diaspora of people who grew up here and now live elsewhere but still consult for family matters back home.',
    commonQuestions:
      'The questions tend to involve marriage timing, horoscope matching with a reluctant family consensus, career decisions in a competitive job market, children’s education and overseas study, and health matters concerning elders. Devotional practice is often already part of the client’s life, which changes the tone of the conversation about remedies.',
    readingFocus:
      'Because many Chennai clients already have a temple or family priest relationship, the reading concentrates on explanation rather than ritual advice. The chart is read for the specific question, the reasoning is shown, and remedies are discussed only as optional and never as a condition for a favourable outcome.',
    scheduling: SCHEDULING_24_7,
    localNuance:
      'A recurring situation: an engagement has been informally agreed and someone in the family wants the chart to confirm it. The honest reading sometimes does not confirm it, and the session then has to handle disappointment carefully rather than flatter the expectation.',
    closing:
      'If you are in Chennai and the family is already deeply involved, decide in advance what you will share with them. The session is private, and you control that boundary.',
  },

  'astrologer-in-chandigarh': {
    context:
      'This page is for people in Chandigarh, Mohali, Panchkula, and nearby parts of the region who want an online Vedic astrology consultation. Sessions are held remotely, so clients can join from home without travelling to a local office.',
    commonQuestions:
      'People considering a consultation may want to discuss marriage and compatibility, family relationships, work, or a possible move abroad. A chart reading cannot determine an IELTS result, visa decision, court outcome, or another person’s choice; use the relevant official source or qualified professional for those decisions.',
    readingFocus:
      'The chart discussion depends on the client’s actual question. If relocation is relevant, a practitioner may explain the traditional factors they use and how uncertain timing should be understood. If the question concerns family or work, the reading should focus on those topics instead. No chart can guarantee a move, visa, job, or relationship outcome.',
    scheduling: SCHEDULING_24_7,
    localNuance:
      'Chandigarh, Mohali, and Panchkula use Indian Standard Time (IST). Share the city and time zone where you will join from when enquiring so an online appointment can be discussed clearly.',
    closing:
      'Before a session, write down your main question and the decision or time period you are considering. Share your own birth date, recorded local birth time if known, and birthplace; mention any uncertainty rather than guessing.',
  },

  'astrologer-in-gujarat': {
    context:
      'Gujarat carries a strong business and trading culture alongside a large diaspora in Canada, the UK, the US, Australia and East Africa. Family firms, partnership disputes and migration are woven into the same reading, and a client from Ahmedabad, Surat, Rajkot or Vadodara may have very different priorities from one another.',
    commonQuestions:
      'Business and partnership questions are unusually common: a new venture, a dispute with a partner or brother, the timing of an expansion, or whether to marry a business decision with a family one. Migration timing, marriage matching, and questions about a child’s career or overseas studies follow closely. Diamond, textile and trading families often ask about money matters directly.',
    readingFocus:
      'The 2nd, 7th, 10th and 11th houses receive particular attention in business queries, alongside the Dasha for timing of a launch or a settlement. Family money questions are read carefully and honestly, including when the chart suggests a partnership is a liability rather than an asset.',
    scheduling: SCHEDULING_24_7,
    localNuance:
      'One recurring pattern: a family business question that is really a succession question. Who will take over, and whether the eldest should. The chart does not decide that, but it often clarifies who is actually suited to it, which is a more useful answer than a prediction.',
    closing:
      'If you are in Gujarat and the question mixes family and money, say both. They are usually the same chart matter, and separating them too early makes the reading less useful.',
  },

  'astrologer-in-madhya-pradesh': {
    context:
      'Madhya Pradesh stretches from Indore, Bhopal and Jabalpur to small towns where a consultation may be the first one anyone in the family has had online. Government service, agriculture, education and a growing manufacturing base shape the questions.',
    commonQuestions:
      'Exam results and government job selection are among the most common topics, alongside marriage timing, dowry-related family tension, husband-wife problems, delayed children, and property matters between brothers. Students ask about competitive exams with a genuine emotional stake, not casually.',
    readingFocus:
      'The reading in MP often deals with long waiting periods, and the honest conversation is about what to do during them rather than when they end. Saturn and Rahu periods come up frequently, and the session explains what those periods actually demand rather than what they supposedly destroy.',
    scheduling: SCHEDULING_24_7,
    localNuance:
      'A caution worth stating: exam astrologers sometimes promise selection. No chart guarantees an exam result, and the reading here speaks about effort, preparation cycles and timing windows, never about assured outcomes.',
    closing:
      'If you are in Madhya Pradesh and waiting on something that feels out of your hands, bring what you have already done. A reading works better with your effort in front of it than with it omitted.',
  },

  'astrologer-in-chhattisgarh': {
    context:
      'Chhattisgarh combines mining and industrial towns, farming districts, a significant tribal population and the state capital Raipur. Distance from the big metros is real, and a good online consultation can be more accessible here than a good local one.',
    commonQuestions:
      'Marriage matching and timing, job questions in government and industry, family disputes over land and inheritance, husband-wife conflict, and health matters concerning children or parents. Migration to Raipur, Hyderabad, Pune or Delhi for work is a frequent background fact.',
    readingFocus:
      'The reading tends to be practical and family-centred. The 4th house and the Jupiter positions are examined closely for family harmony questions, and the Dasha is used to distinguish a passing disagreement from a structural problem in a household.',
    scheduling: SCHEDULING_24_7,
    localNuance:
      'Family members often participate in the call here more than in metro cities. That can be useful, but the session still keeps the chart discussion with the person whose chart it is, and other participants are heard without being given the private details of the reading.',
    closing:
      'If you are in Chhattisgarh and the family is involved in the question, it helps to say at the start who is taking part and who is not.',
  },

  'astrologer-in-france': {
    context:
      'France hosts one of Europe\'s largest and most established Vedic astrology communities, with significant populations of Indian immigrants, NRIs, and second-generation descendants who maintain deep cultural connections to Jyotish traditions. The French Indian community, particularly in Paris, Lyon, Marseille, Nice, and Toulouse, often bridges two worlds: the pragmatic, forward-looking culture of France and the ancient, tradition-bound wisdom of Vedic astrology. Many consult regularly not only for personal guidance but also to maintain family ties, arrange marriages across continents, and navigate the unique challenges of diaspora life. Online consultations have made Vedic astrology accessible even in smaller French cities and rural areas, though the majority of serious practitioners and clients remain concentrated in the major metropolitan areas where Indian cultural centers, temples, and community associations provide support networks. The community\'s relationship with astrology is nuanced—while some approach it as a spiritual tradition passed down through generations, others view it as a practical decision-making tool especially relevant during major life transitions such as marriage, career changes, or settlement questions. Seasonal festivals like Diwali, Holi, and Navratri often see spikes in consultation requests, as these times are traditionally considered auspicious for new beginnings, financial investments, and family ceremonies. The French timezone (CET/CEST) also means that scheduling sessions requires careful coordination, especially for those with family in India where IST (UTC+5:30) creates a significant time difference that often influences when calls can realistically take place.',
    commonQuestions:
      'Clients based in France frequently raise marriage‑ and compatibility‑related questions, especially those involving partners in India or cross‑border unions.',
    readingFocus:
      'In a French‑based consultation the seventh house and its lord receive prominent attention, especially where marriage, long‑term partnership, or cross‑border relationships are concerned. The ninth house—luck, higher learning, and foreign travel—is also examined, since many clients have ties to India or are considering relocation. The tenth house and its lord reflect career, public reputation, and professional mobility, which is particularly relevant for clients navigating the French job market or considering a move abroad. The Dasha system is carefully mapped to the client\'s current period, looking for planetary periods that activate marriage‑related houses, career‑shifting influences, or family‑focused themes. Navamsha (D‑9) chart analysis is standard, especially for marriage‑related questions, as it provides a deeper layer of compatibility assessment. Transits of Jupiter (the great benefic) and Saturn (the taskmaster) are monitored for timing, as Jupiter often signals expansion, opportunity, and favourable windows, while Saturn may indicate delays, karmic lessons, or necessary restrictions. The astrologer will typically highlight periods that “favor” certain actions rather than guaranteeing outcomes, honoring the method\'s ethical language of tendencies and probabilities. For clients in France, the practical question is often “when is a good time to initiate this conversation, file this application, or have this difficult family discussion,” and the reading aims to provide a realistic window based on the chart rather than a deterministic prediction.',
    scheduling: SCHEDULING_24_7,
    localNuance:
      'For clients balancing family expectations in India with an independent life in France, the reading keeps both contexts in view without assuming that one should take priority.',
    closing:
      'If you are in France and the question involves a decision across borders, bring the dates and people affected. That gives the reading a practical starting point.',
  },

  'astrologer-in-germany': {
    context:
      'Germany’s Indian diaspora is concentrated in Berlin, Munich, Frankfurt, Hamburg, and Stuttgart.',
    commonQuestions:
      'Recurring questions from Germany include marriage proposals involving families in two countries and long-distance relationships.',
    readingFocus:
      'For German clients the 7th house is read with attention to cross-border ties, and the Dasha is examined for timing windows.',
    scheduling: SCHEDULING_24_7,
    localNuance:
      'Clients often appreciate sessions confirmed in their local German time zone.',
    closing:
      'If you are in Germany and carrying a decision that affects people on both sides of the ocean, bring the decision.',
  },

  'astrologer-in-uae': {
    context:
      'The UAE Indian community in Dubai, Abu Dhabi, Sharjah, and Al Ain frequently consults on marriage timing and career moves.',
    commonQuestions:
      'Questions from the UAE commonly involve marriage timing, job changes, and family matters while managing expatriate life.',
    readingFocus:
      'The reading often examines the 9th and 12th houses alongside the 7th, since residence abroad is central.',
    scheduling: SCHEDULING_24_7,
    localNuance:
      'Expatriate life often means decisions are made quickly and revisited later.',
    closing:
      'If you are in the UAE and the question involves a visa, a wedding, or both, bring the dates you are working with.',
  },

  'astrologer-in-kanpur': {
    context:
      'Kanpur’s mix of industrial, trading, and traditional families brings questions about marriage and business.',
    commonQuestions:
      'Marriage timing and Kundli matching are the most common questions, often with family deadlines attached.',
    readingFocus:
      'In Kanpur readings the 7th and 2nd houses are examined for marriage and money, with Mangal Dosha and family pressure coming up often.',
    scheduling: SCHEDULING_24_7,
    localNuance:
      'A common pressure: a reading requested by a parent on behalf of an adult child, with the child not present.',
    closing:
      'If you are in Kanpur and the question has a deadline set by someone else, bring that deadline.',
  },

  'astrologer-in-nashik': {
    context:
      'Nashik’s blend of spiritual heritage and growing urban life produces questions about marriage and family.',
    commonQuestions:
      'Questions from Nashik commonly involve marriage matching and timing, family disputes, and children\'s education.',
    readingFocus:
      'Because many Nashik clients already have a priest relationship, the reading concentrates on explanation rather than ritual advice.',
    scheduling: SCHEDULING_24_7,
    localNuance:
      'Family members often participate in the call here more than in metros, but the session keeps the chart discussion with the person whose chart it is.',
    closing:
      'If you are in Nashik and the family is involved in the question, say at the start who is taking part and who is not.',
  },

  'astrologer-in-karnataka': {
    context:
      'Karnataka combines a tech-driven Bangalore with traditional towns across the state.',
    commonQuestions:
      'Career and job switching questions dominate, often tied to layoffs or a startup\'s uncertain runway.',
    readingFocus:
      'Because so many clients are in technical and entrepreneurial work, the 10th, 6th and 11th houses are read with care.',
    scheduling: SCHEDULING_24_7,
    localNuance:
      'Many clients here are doing well professionally and unhappy privately, and they book a "career" reading when the real question is relational.',
    closing:
      'If you are in Karnataka and the presentation of the problem does not match the feeling behind it, bring the feeling too.',
  },

  'astrologer-in-tamil-nadu': {
    context:
      'Tamil Nadu deep respect for tradition combines with modern career and family questions.',
    commonQuestions:
      'Marriage timing and horoscope matching with family consensus, career decisions, and children\'s education.',
    readingFocus:
      'Because many Tamil Nadu clients already have a temple or family priest relationship, the reading concentrates on explanation rather than ritual advice.',
    scheduling: SCHEDULING_24_7,
    localNuance:
      'An engagement may be informally agreed and someone in the family wants the chart to confirm it.',
    closing:
      'If you are in Tamil Nadu and the family is already deeply involved, decide in advance what you will share with them.',
  },

  'astrologer-in-kolkata': {
    context:
      'Kolkata cultural richness and family-centred society bring questions about marriage and household harmony.',
    commonQuestions:
      'Marriage timing and Kundli matching are the most common questions, usually with family expectations attached.',
    readingFocus:
      'In Kolkata readings the 7th and 4th houses are read together, since marriage is often lived with family nearby.',
    scheduling: SCHEDULING_24_7,
    localNuance:
      'Relatives often arrive at a reading with a verdict already prepared.',
    closing:
      'If you are in Kolkata and the question involves family expectations, an online reading gives you privacy without travel.',
  },

  'astrologer-in-andhra-pradesh': {
    context:
      'Andhra Pradesh combines coastal cities with traditional towns, bringing questions about marriage and family.',
    commonQuestions:
      'Marriage matching and timing, job changes, and overseas migration are recurring themes.',
    readingFocus:
      'The reading explains its method openly and gives reasons rather than verdicts. A second opinion on a dosha already named by a family priest is a legitimate reason to book.',
    scheduling: SCHEDULING_24_7,
    localNuance:
      'A common request is a second opinion on a dosha that a family priest has already named.',
    closing:
      'If you are in Andhra Pradesh and already have a reading, bring its conclusions. It is easier to compare than to start again.',
  },

  'astrologer-in-telangana': {
    context:
      'Telangana blends Hyderabad tech sector with traditional family values across the state.',
    commonQuestions:
      'Marriage matching and timing, job changes in IT and pharma, and overseas migration are recurring themes.',
    readingFocus:
      'Telugu and Urdu-speaking clients sometimes have established references, and a session that does not acknowledge that tends to lose trust.',
    scheduling: SCHEDULING_24_7,
    localNuance:
      'A common request is a second opinion on a dosha already named by a family priest.',
    closing:
      'If you are in Telangana and already have a reading, bring its conclusions. It is easier to compare than to start again.',
  },

  'astrologer-in-uttar-pradesh': {
    context:
      'Uttar Pradesh rich spiritual heritage combines with modern career and family questions.',
    commonQuestions:
      'Exam results and government job selection are among the most common topics, alongside marriage timing and property matters between brothers.',
    readingFocus:
      'The reading often deals with long waiting periods, and the honest conversation is about what to do during them rather than when they end.',
    scheduling: SCHEDULING_24_7,
    localNuance:
      'A caution: exam astrologers sometimes promise selection. No chart guarantees an exam result.',
    closing:
      'If you are in Uttar Pradesh and waiting on something that feels out of your hands, bring what you have already done.',
  },
};
