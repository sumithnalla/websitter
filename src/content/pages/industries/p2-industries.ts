import { PageData, PageSection } from '../../../types/page';

type IndustrySpec = {
  path: string; name: string; keyword: string; title: string; description: string;
  eyebrow: string; context: string; challenges: { title: string; body: string }[];
  planning: string[]; channel: string[]; review: string[]; faq: { q: string; a: string }[];
};

function industryPage(spec: IndustrySpec): PageData {
  const sections: PageSection[] = [
    { heading: `${spec.keyword}: start with the customer decision`, intro: spec.context, paragraphs: spec.planning },
    { type: 'industryChallenges', heading: `Planning considerations for ${spec.name.toLowerCase()}`, items: spec.challenges },
    { heading: 'Connect useful information to the right channel', paragraphs: spec.channel },
    { type: 'processSteps', heading: 'A practical planning sequence', steps: [
      { title: 'Confirm the offer', body: `Ask the responsible team to approve the current ${spec.name.toLowerCase()} services, availability, terms and claims before they appear in public copy.` },
      { title: 'Choose the audience question', body: 'Identify the decision a potential customer is trying to make and the information that helps them assess fit.' },
      { title: 'Prepare a clear destination', body: 'Match each campaign or referral with a page that answers the same question and makes the next action easy to understand.' },
      { title: 'Review the follow-up', body: 'Agree who responds, what information is recorded and how the team will use customer questions to improve the experience.' },
    ], paragraphs: spec.review.slice(0, 2) },
    { heading: 'Measure what the team can act on', paragraphs: [
      `A dashboard is useful when it supports a decision. Agree which actions matter to this ${spec.name.toLowerCase()} business: a relevant call, a completed request, a booked discussion or another observable step. Define each event plainly and check that it is recorded correctly before comparing periods. A click or view can show attention, but it does not by itself establish intent, fit or commercial value.`,
      `Use feedback from the people who speak with customers. They can explain whether enquiries contain enough context, which questions are repeated and where people pause. Read that feedback alongside traffic and form data, while accounting for seasonality, changing availability, sales follow-up and the limits of small samples. The purpose is to guide a next experiment, not to claim causation without evidence.`,
      `Keep account access and records under suitable business control. Limit personal information to what is needed for the enquiry, make the privacy notice easy to find and follow the organisation's approved handling and retention practices. Confirm who can see incoming requests and how a person can ask about the information they shared.`
    ] },
    { heading: 'Set realistic scope and responsibilities', paragraphs: [
      `A proposal should list the pages, campaign work, creative, measurement setup and review points that are included. It should also identify what depends on the client, such as service descriptions, current terms, images, approvals, account access or subject expertise. Advertising spend, subscriptions and other third-party charges should be identified separately from service fees.`,
      `No marketing plan can guarantee a specific number of leads, customers, revenue or other outcome. The response depends on the offer, audience, market conditions, competition, timing and follow-up. A responsible scope explains the work that will be delivered, the assumptions behind it, the evidence that can be reviewed and how the team will decide what to adjust.`,
      `Websitter can discuss website, campaign and content support around a confirmed ${spec.name.toLowerCase()} brief. The business remains the source for operational facts and approves claims about its services, qualifications, availability and customer outcomes. A short conversation can identify which inputs are ready and which need review before work begins.`
    ] },
  ];
  return {
    path: spec.path, template: 'IndustryPage',
    seo: { title: spec.title, description: spec.description, primaryKeyword: spec.keyword, secondaryKeywords: [`${spec.name} marketing`, 'industry marketing planning'], ogImage: '/images/generated/og/ss.webp' },
    hero: { eyebrow: spec.eyebrow, h1: `${spec.keyword[0].toUpperCase()}${spec.keyword.slice(1)}`, sub: spec.context, ctaLabel: 'Discuss an industry brief' },
    answer: `${spec.keyword} should begin with accurate information about the service, the customer decision and the next step the business can support. A useful website or campaign answers relevant questions, sets clear expectations and gives people an appropriate way to enquire. Scope and claims should be checked with the responsible business owner before publication.`,
    sections,
    faqs: spec.faq,
    related: ['/industries/', '/digital-marketing-agency-in-hyderabad/', '/google-ads-agency-in-hyderabad/', '/packages/google-ads-packages/'],
    images: [], updated: '2026-12-13',
  };
}

export const industryP2: PageData[] = [
  industryPage({
    path: '/digital-marketing-for-exim-businesses-in-india/', name: 'EXIM and export-import businesses', keyword: 'digital marketing for EXIM businesses in India', title: 'Digital Marketing for EXIM Businesses | Websitter', description: 'Plan EXIM business marketing around verified product, market and logistics information. Map useful website and campaign work with Websitter.', eyebrow: 'Industry · Export and trade', context: 'Export and import enquiries depend on clear product specifications, suitable markets and reliable operational information. Marketing should help a prospective trade partner understand fit without implying that a shipment, certification or regulatory outcome is assured.', challenges: [
      { title: 'Product and market fit', body: 'Describe products, specifications, minimum quantities and intended markets using information approved by the business.' },
      { title: 'Trade documentation', body: 'Have the responsible specialist confirm which certificates or records apply before making a compliance claim.' },
      { title: 'Logistics and terms', body: 'Keep lead times, delivery areas, payment terms and shipping assumptions current and clearly qualified.' },
      { title: 'Buyer qualification', body: 'Ask only for context needed to understand a trade enquiry and route it to a capable person.' },
    ], planning: [
      'A prospective buyer may need product details, production capacity, packaging information, origin, documentation and an explanation of how an initial conversation works. Present information in a clear order and label specifications accurately. If a capability depends on quantity, destination or current supplier arrangements, state that a confirmation is required instead of suggesting every request can be fulfilled.',
      'Separate confirmed facts from items that vary by order. Product dimensions, grades, origin, availability and samples should have a named source and review date. The business should also decide who approves translated copy and whether a technical or trade specialist must review an enquiry before a quotation is prepared.',
      'An EXIM website can serve distributors, procurement teams, manufacturers and other audiences with different questions. A page should identify who it is for and what information is relevant to that decision. Avoid broad statements about global reach, certifications or delivery capability unless the business can substantiate and maintain them.'
    ], channel: [
      'Search content can organise information by product, market, application and buyer question. Useful pages provide clear specifications and a suitable enquiry route. Search visibility varies and should not be promised. If a product line changes, assign an owner to review the page and update outdated details.',
      'Paid campaigns may support a defined product or market when the business can handle the resulting requests. Targeting and landing pages should reflect actual serviceable locations, languages, product terms and sales capacity. Confirm advertising platform rules and applicable trade requirements with qualified advisers when relevant.',
      'Email and direct outreach depend on permission, accurate contact information and relevant messages. Build a process for managing opt-outs and protecting business contacts. Marketing materials should present the approved product facts and avoid implying a pre-existing relationship where none exists.'
    ], review: [
      'A commercial team should help classify enquiries by product, market, quantity, destination and intended use where those details are necessary. Keep the form proportionate, protect sensitive commercial information and explain how a request will be handled. Do not request confidential documents through an unapproved form.',
      'If a campaign attracts unsuitable requests, investigate whether the product description, destination, offer or qualification questions were unclear. Avoid concluding that a channel has failed from a small number of interactions. Record what the team observed and agree one change to test next.'
    ], faq: [
      { q: 'What should an EXIM company include on its website?', a: 'Describe the products, specifications, intended markets, enquiry process and relevant business capabilities using facts the company can verify. Identify information that may vary by order and explain how a buyer can request confirmation. Avoid unsupported certifications, delivery claims or guarantees about customs and shipment outcomes.' },
      { q: 'Can digital marketing guarantee export enquiries?', a: 'No. Enquiry volume and suitability depend on product fit, market demand, pricing, competition, trade conditions and the company’s ability to respond. Marketing can improve how information is presented and measured, but it cannot responsibly promise a fixed number of buyers, orders or shipments.' },
      { q: 'Should the website publish every product specification?', a: 'Publish details that are accurate, useful and approved for public release. Some specifications may depend on grade, destination, quantity or current production. Label those conditions clearly and provide a route for the sales or technical team to confirm the right information for an individual request.' },
      { q: 'Who should review compliance or certification statements?', a: 'The business should identify a qualified trade, legal or technical reviewer for claims about export rules, certification, documentation and product compliance. Marketing copy should not substitute for that review. Keep a record of the evidence, scope and date behind statements that are approved for publication.' },
      { q: 'What should an enquiry form ask a trade buyer?', a: 'Ask only for details needed to route the request, such as the product of interest, destination market and a business contact. Explain what happens after submission and protect information appropriately. If quantity or technical documents are needed, request them through an approved process rather than an open public form.' },
    ]
  }),
  industryPage({
    path: '/digital-marketing-for-event-and-av-rental-companies-in-hyderabad/', name: 'AV equipment and event rental companies', keyword: 'digital marketing for AV rental companies in Hyderabad', title: 'Digital Marketing for AV Rental Companies | Websitter', description: 'Organise AV and event rental marketing around current equipment, event requirements and clear availability checks. Plan a practical brief with Websitter.', eyebrow: 'Industry · Event and AV rental', context: 'Event and AV rental customers need to know what equipment is available, what a rental includes and how venue, dates and technical requirements affect a request. Marketing can clarify the enquiry path, while the rental team confirms availability and suitability.', challenges: [
      { title: 'Availability by date', body: 'Keep inventory status connected to the team that confirms bookings so public material does not imply unverified availability.' },
      { title: 'Technical fit', body: 'Use accurate specifications and let qualified staff confirm compatibility with each venue and production brief.' },
      { title: 'Packages and exclusions', body: 'Explain what setup, transport, operators, power or accessories include only after the business approves its current terms.' },
      { title: 'Event timing', body: 'Make deadlines and response expectations clear for customers planning around fixed event dates.' },
    ], planning: [
      'An organiser may be comparing screens, projectors, sound systems, lighting, staging or a coordinated rental package. Product pages can explain the equipment category, intended use and information needed for a quote. They should avoid implying that a listed item is available for a specific date until the rental team confirms it.',
      'Event requirements vary by venue, audience size, room layout, schedule and technical plan. A marketing page can help a customer prepare these details, but an experienced operator should assess suitability. Explain what a request form asks for and how a person can talk with the team if the requirement is still being planned.',
      'Photographs and videos should represent equipment the company actually offers and should be approved for use. If an image is illustrative, label it appropriately. Avoid claims about venue experience, event scale or technical capability unless the business can verify them and keep them current.'
    ], channel: [
      'Local search pages can help customers discover rental categories and service coverage. A page should be useful to someone organising an event, with clear categories and an enquiry path. Area references should reflect actual service coverage and should not suggest a warehouse, office or local presence that does not exist.',
      'Paid search can target people actively seeking equipment or event support. Campaign copy and landing pages should align on the service offered and the details needed to check a date. Budget and management fees should be distinct, and advertising should be reviewed when inventory or seasonal capacity changes.',
      'Social content can show setup details, explain equipment differences and share approved examples. Obtain permission for identifiable guests, venues and client materials. A post should not imply endorsement or completed work for a customer without authorisation.'
    ], review: [
      'The sales or operations team can mark whether a request had a date, venue, event type, equipment need and enough lead time for review. Track the next action and outcome only where the business can do so consistently. An enquiry is not a booking, and a form alone does not indicate equipment suitability.',
      'Review recurring questions with technicians and booking staff. If people repeatedly ask about setup, delivery, operators or cancellation terms, improve the page with approved answers. Make sure changes to hire conditions are reviewed by the person responsible before they become public.'
    ], faq: [
      { q: 'What details should an AV rental enquiry provide?', a: 'A useful request may include the event date, venue, event type, audience or room context, equipment needs and any known technical requirements. Ask only for information needed for an initial review, and explain that the rental team must confirm availability, compatibility and final terms before a booking is agreed.' },
      { q: 'Can a website confirm equipment availability?', a: 'Only if availability information is connected to a reliable and current booking process. Otherwise, the page should invite a date check and make clear that the rental team confirms inventory. Do not treat a product listing or enquiry submission as a reservation or a guarantee that equipment is available.' },
      { q: 'Should AV equipment pages include technical specifications?', a: 'Include specifications that are current, approved and useful for comparing equipment. Explain that final suitability depends on venue, setup and production needs. A qualified team member should review compatibility questions, especially when a customer relies on the equipment for a time-sensitive event.' },
      { q: 'Can marketing promise a complete event setup?', a: 'Any promise depends on the company’s actual inventory, crew, venue access, schedule and agreed scope. Describe inclusions only after the rental owner approves them. A written quote should clarify equipment, transport, setup, operation, teardown, exclusions and who handles venue requirements.' },
      { q: 'How can rental companies use event photos?', a: 'Use images only when the business has the appropriate rights and permissions. Check whether people, venues, client branding or production details are identifiable. Confirm the image represents current services, and do not imply a client relationship or endorsement unless it is explicitly approved.' },
    ]
  }),
  industryPage({
    path: '/digital-marketing-for-event-planners-in-hyderabad/', name: 'event and wedding planners', keyword: 'digital marketing for event planners in Hyderabad', title: 'Digital Marketing for Event Planners | Websitter', description: 'Plan event planner marketing around service scope, dates, venue details and approved creative. Explore website and campaign support with Websitter.', eyebrow: 'Industry · Events and weddings', context: 'People choosing an event planner want to understand the service style, planning responsibilities, availability and how a conversation begins. Clear marketing can set expectations while leaving event details, dates and budgets for the planner to confirm.', challenges: [
      { title: 'Service boundaries', body: 'Explain whether planning, coordination, vendors, decor or on-site management are included only after confirming current scope.' },
      { title: 'Date and venue fit', body: 'Make it clear that availability, venue rules and event requirements need a direct check.' },
      { title: 'Visual permissions', body: 'Use portfolio images and client stories only with appropriate permission and accurate context.' },
      { title: 'Budget conversations', body: 'Describe the information needed for a useful discussion without inventing packages, minimums or prices.' },
    ], planning: [
      'An event planner’s website should explain the kinds of occasions supported, the role the planner takes and how responsibilities are agreed. Prospective clients may want to know whether they need full planning, coordination for selected tasks or help with one part of an event. Clear descriptions help them decide what to ask before discussing a date or budget.',
      'Event services can depend on the location, guest requirements, vendor availability, schedule and client priorities. Avoid representing a venue, vendor relationship or date as confirmed until the planner has checked it. If the business works across a particular area, describe its service coverage accurately instead of implying a local office or permanent on-site presence.',
      'Photography, testimonials and event details can include personal and commercial information. Get consent for public use, respect privacy requests and identify staged or illustrative work honestly. If a client’s name, budget, guest count or vendor is mentioned, confirm that the information can be published and is still accurate.'
    ], channel: [
      'Search pages can answer questions about planning services, event types and what happens during an initial consultation. The page should distinguish the planner’s role from the services supplied by venues, caterers, decorators and other vendors. This helps prevent a visitor from assuming that a separate supplier is included.',
      'Social media can showcase approved work and explain planning decisions. Use captions to give context and avoid implying that a photograph represents a standard result or a current vendor arrangement. Ask for permission from relevant clients and collaborators before using identifiable materials.',
      'Paid campaigns should point to a clear service page and a working enquiry path. If a seasonal date or promotion is mentioned, confirm its availability and terms. Lead forms should ask for a small amount of relevant context, with a privacy notice and an identified person responsible for follow-up.'
    ], review: [
      'A planner can review enquiry fit using the event type, date range, location and requested planning role, if those are appropriate to ask at the first step. Record how the team responds and which questions recur. Keep any personal event information private and limit access to the people handling the request.',
      'Review whether pages make the planning process understandable. If visitors misunderstand what is included, revise the service description and confirm the new wording with the planner. Marketing should support a realistic consultation, not create expectations that depend on unconfirmed vendors or unavailable dates.'
    ], faq: [
      { q: 'What should an event planner’s website explain?', a: 'Describe the event types served, the planner’s role, the decisions handled and how an initial enquiry works. Explain that dates, venues, vendors and final scope require confirmation. Share approved examples that accurately represent the work, with the necessary permissions from clients and collaborators.' },
      { q: 'Can marketing confirm a date or event vendor?', a: 'Marketing copy should not confirm a date, venue or vendor unless the planner has checked and approved that information. Availability can change, and some vendors contract directly with the client. Make the responsibilities clear and use a direct conversation to verify details before suggesting that anything is reserved.' },
      { q: 'How should planners show past events online?', a: 'Use images and descriptions only with appropriate permission. Check whether clients, guests, venues or vendor brands can be identified and whether those parties have agreed to publication. Describe the planner’s contribution accurately, and avoid implying that an example guarantees the same outcome for another event.' },
      { q: 'Should event planner packages show prices?', a: 'Publish a price only if the business has approved it and can explain what it covers, its conditions and any separate costs. If scope depends on event requirements, use a neutral invitation to discuss the brief and provide a written proposal. Do not imply a fixed package exists if it has not been confirmed.' },
      { q: 'What should an event enquiry form ask?', a: 'Ask for a contact method and a few details that help route the request, such as event type, approximate date and location. Explain how information will be used and who may respond. Avoid collecting sensitive guest or family details before they are needed for an agreed planning conversation.' },
    ]
  }),
  industryPage({
    path: '/digital-marketing-for-healthcare-in-hyderabad/', name: 'healthcare providers and clinics', keyword: 'digital marketing for healthcare in Hyderabad', title: 'Digital Marketing for Healthcare Clinics | Websitter', description: 'Plan healthcare marketing around accurate service information, patient privacy and responsible communication. Discuss a scoped website brief with Websitter.', eyebrow: 'Industry · Healthcare', context: 'People looking for healthcare information need clear service details, an appropriate way to contact a provider and realistic expectations. Marketing pages should be reviewed by the clinic and avoid unsupported claims about diagnosis, treatment or outcomes.', challenges: [
      { title: 'Clinical accuracy', body: 'Have a qualified healthcare professional review descriptions of services, clinicians, procedures and care pathways.' },
      { title: 'Patient privacy', body: 'Avoid collecting health details through a general marketing form and follow the clinic’s approved data handling process.' },
      { title: 'Care expectations', body: 'Explain how to contact the clinic without promising a diagnosis, treatment response or medical outcome.' },
      { title: 'Professional standards', body: 'Ask the responsible clinic owner to check applicable professional and advertising requirements before publication.' },
    ], planning: [
      'A clinic website should help a visitor understand which services are offered, where to find current contact information and what to expect when they make an appointment request. Clinical content must be accurate and understandable. A qualified clinician or designated reviewer should approve service explanations, credentials and any statement about a treatment or procedure.',
      'Marketing forms are not a substitute for clinical intake. Collect only basic contact and appointment context unless the clinic has approved a secure, appropriate process for sensitive information. Make emergency guidance clear using clinic-approved wording, and do not invite people to submit urgent medical questions through a general marketing channel.',
      'Information about clinicians, appointment availability, insurance, fees, facilities and operating hours should come from the clinic and have an update owner. If availability changes, the clinic should update the page promptly. Do not invent credentials, specialities, affiliations, patient volume, reviews or treatment outcomes.'
    ], channel: [
      'Search content can make clinic service information easier to find when it answers common non-emergency questions. It should not diagnose a reader or encourage self-treatment. Have clinical reviewers check medical statements and provide a route to the clinic for questions that need professional assessment.',
      'Local listings should use accurate clinic details and follow the relevant platform rules. The clinic is responsible for its profile information, patient communications and any review responses. Do not expose private patient information when replying publicly or use an individual case as promotional material without appropriate permission.',
      'Paid campaigns and social content need review before launch. Claims about services, practitioner qualifications and outcomes should be substantiated and approved by the clinic. Targeting and data collection should be reviewed for privacy and professional requirements, particularly where sensitive health interests may be inferred.'
    ], review: [
      'A clinic can review whether contact requests reached the right team and whether the page set expectations accurately. Reporting should use aggregate and appropriate information, not patient details, unless a compliant approved process allows otherwise. The clinic should decide who can access enquiry records and how long they are retained.',
      'If patients repeatedly ask questions that the page does not answer, route those questions to an authorised reviewer. Update the information only after approval. A marketing improvement can clarify navigation or contact steps, but it should not replace medical advice or clinical decision-making.'
    ], faq: [
      { q: 'Who should approve healthcare marketing content?', a: 'The clinic should name a qualified healthcare professional or authorised reviewer to approve medical descriptions, qualifications, treatment statements and patient guidance. Marketing teams can help organise the content and user journey, but clinical accuracy and professional compliance remain the responsibility of the healthcare provider.' },
      { q: 'Can a clinic marketing page promise treatment outcomes?', a: 'A page should not promise a diagnosis, recovery, treatment response or other medical outcome. Any permitted claims need evidence and review by the clinic’s responsible professional. Explain the service and provide an appropriate contact route while making clear that individual care decisions require a qualified clinical assessment.' },
      { q: 'Should a general marketing form ask about symptoms?', a: 'A general marketing form should not request sensitive health information unless the clinic has approved a suitable and secure process with clear purpose and access controls. Ask only for the minimum contact details needed to route an appointment request, and direct urgent matters through clinic-approved channels.' },
      { q: 'Can patient reviews be used in clinic advertising?', a: 'The clinic should review applicable rules, obtain appropriate permission and protect patient confidentiality before using any testimonial or review. Never reveal that someone received care without authorisation. Do not edit a statement in a way that changes its meaning or implies that an individual experience is typical.' },
      { q: 'What information should a clinic website keep current?', a: 'The clinic should confirm services, practitioner details, contact information, hours, appointment instructions and any published fees or affiliations. Assign an owner and review these details when operations change. Clinical content also needs a qualified reviewer and a process for updating statements that become inaccurate.' },
    ]
  }),
  industryPage({
    path: '/digital-marketing-for-education-in-hyderabad/', name: 'education and coaching institutes', keyword: 'digital marketing for education institutes in Hyderabad', title: 'Digital Marketing for Education Institutes | Websitter', description: 'Plan education marketing around accurate programme details, admissions information and learner questions. Discuss a clear institute brief with Websitter.', eyebrow: 'Industry · Education', context: 'Learners and families need reliable information about programmes, prerequisites, schedules, fees and the admissions process. Marketing should make those details easier to understand and avoid unsupported claims about results, placements or credentials.', challenges: [
      { title: 'Programme accuracy', body: 'Keep curriculum, level, schedule, eligibility and availability approved by the academic team.' },
      { title: 'Admissions clarity', body: 'Explain application steps, deadlines and selection details only when the institute confirms them.' },
      { title: 'Outcome claims', body: 'Do not promise exam scores, placements, scholarships or career outcomes without substantiated approval.' },
      { title: 'Student data', body: 'Collect only information needed for an enquiry and follow the organisation’s approved privacy practices.' },
    ], planning: [
      'A programme page can explain who a course is designed for, what the learner will study, what preparation is expected and how instruction is delivered. It should also state the next step for someone who wants to ask a question. The institute should review descriptions with the appropriate academic owner so that level and curriculum details stay accurate.',
      'Admissions information can change by intake, programme or eligibility. Confirm current dates, fees, scholarships, selection steps and required documents before publishing them. If a detail is not settled, say that the institute can confirm it rather than leaving an outdated claim on a page or advertisement.',
      'Education decisions can affect a learner’s time, money and future plans. Be careful with statements about accreditation, exam preparation, certification, placement, salaries and job assistance. Each claim should have an evidence source, clear conditions and approval from the responsible institute owner before it is promoted.'
    ], channel: [
      'Search pages can help prospective learners compare programme information and understand the application process. A page should answer the questions that are relevant to one course or audience, rather than using broad claims about every learner. Keep contact and admissions routes clear, especially when an intake is closed or not yet scheduled.',
      'Social content can introduce instructors, course topics and approved learning materials. Obtain permission before sharing student work, names, images or stories. Do not present a staged scene as a real student result or suggest a typical outcome from an individual example.',
      'Paid promotion should be linked to a programme that is available and supported by a team able to respond. The destination should show current details and an appropriate enquiry action. If a learner submits information, explain who handles it and what response they can expect.'
    ], review: [
      'The admissions team can review which enquiries relate to an available programme, whether the person received a response and which course questions recur. Collect only information the team needs and restrict access to appropriate staff. Use any learner information according to the institute’s approved privacy process.',
      'If enquiries do not fit a course, check whether prerequisites, schedule, fees or delivery format were hard to find. Changes should be approved by the programme owner. Review the page and campaign together so that the promise in an advertisement matches the information available to a prospective learner.'
    ], faq: [
      { q: 'What should an education programme page include?', a: 'Include the course level, topics, prerequisites, delivery format, current schedule, availability and the process for asking questions. Publish fees and admissions requirements only when confirmed. A programme owner should review the details and keep them current when the curriculum or intake changes.' },
      { q: 'Can an institute guarantee exam or career results?', a: 'Marketing should not guarantee exam scores, certification, employment, placement or salary outcomes. Results depend on individual circumstances and other factors. Any outcome claim needs a verifiable basis, clear conditions and approval from the institute’s responsible owner before publication. Explain any limitations plainly.' },
      { q: 'How should an institute promote an upcoming intake?', a: 'Confirm that the programme is available, dates and eligibility are current, and the admissions team can respond. Make the page and campaign consistent, explain the next step and update or pause promotions when details change. Do not imply that a place is secured by submitting an enquiry.' },
      { q: 'Can student work or testimonials appear in campaigns?', a: 'Use student work, images and testimonials only with appropriate permission and accurate context. Confirm that the material can be shared on the intended channel and does not reveal private information. Avoid implying that one person’s experience represents a typical or guaranteed outcome.' },
      { q: 'What learner information should an enquiry form collect?', a: 'Ask only for basic details needed to answer the enquiry and route it to the right team. Explain how information is used, restrict access and follow the institute’s approved retention process. Sensitive academic or personal records should use an appropriate process rather than a general marketing form.' },
    ]
  }),
];

export const industriesHub: PageData = {
  path: '/industries/', template: 'HubPage',
  seo: { title: 'Industries We Serve | Websitter', description: 'Explore website and digital marketing support for selected business sectors. Start with the audience, service details and proof your team can confirm.', primaryKeyword: 'industries we serve', secondaryKeywords: ['industry marketing', 'sector-specific digital marketing'], ogImage: '/images/generated/og/ss.webp' },
  hero: { eyebrow: 'Industries · Websitter', h1: 'Industries We Serve', sub: 'Explore sector pages that frame practical website and campaign questions around the details each business needs to verify.', ctaLabel: 'Discuss your business context' },
  answer: 'Industries we serve include selected sectors such as real estate, education, healthcare, export and event services. These pages describe planning questions and start a business brief; they do not claim specialist credentials or guaranteed outcomes. The business owner should confirm service facts, compliance requirements and sector-specific statements before publication.',
  sections: [
    { type: 'featureGrid', heading: 'Industries we serve: choose a sector to explore', intro: 'Each page focuses on the information and decisions that can shape a useful website or campaign brief.', items: [
      { title: 'Real estate', body: 'Plan around approved property information, current inventory and enquiry follow-up.', },
      { title: 'IT and SAP training', body: 'Clarify programme details, prerequisites and realistic learner expectations.' },
      { title: 'Export and import', body: 'Organise product specifications, intended markets and trade enquiries.' },
      { title: 'AV and event rental', body: 'Help customers prepare date, venue and technical requirements for a quote.' },
      { title: 'Event and wedding planning', body: 'Explain planning roles, portfolio permissions and how availability is checked.' },
      { title: 'Healthcare and clinics', body: 'Prioritise accurate clinic information, privacy and professional review.' },
      { title: 'Education and coaching', body: 'Keep programme, admissions and learner details approved and current.' },
    ] },
    { heading: 'A sector page is a starting point', paragraphs: [
      'A business may operate across more than one sector or serve a specific niche within one. A useful brief identifies the actual offer, audience, geography, operational constraints and the information that can be made public. The page can then be shaped around those facts rather than relying on a generic industry label.',
      'Websitter can discuss website, search, paid campaign and creative work based on the confirmed brief. Before an engagement begins, agree the deliverables, assumptions, client inputs, ownership and review process in writing. Advertising spend, software subscriptions and other third-party costs should remain clear and separate from service work.',
      'Industry content must not imply approvals, specialist qualifications, client results or compliance expertise that have not been supplied and verified. The business owner remains responsible for approving its operational details, professional claims and any regulated statements. A qualified reviewer should check material that requires specialist judgement.'
    ] },
    { type: 'processSteps', heading: 'Move from sector context to a useful scope', steps: [
      { title: 'Describe the offer', body: 'List what the business provides and what it does not provide, with current owner-approved facts.' },
      { title: 'Identify the customer question', body: 'Choose the decision the page or campaign should help a prospective customer make.' },
      { title: 'Confirm the review owner', body: 'Name the person who can approve service, compliance, pricing and customer outcome claims.' },
      { title: 'Agree a measurable next step', body: 'Define the work, responsibilities and evidence that can guide a later review.' },
    ] },
  ],
  faqs: [
    { q: 'Does a sector page mean Websitter has specialist certification?', a: 'No. These pages provide planning context for selected sectors and do not claim certifications, regulated expertise or a particular client track record. Ask about the specific project team and scope. Any professional or compliance requirement should be reviewed by the appropriately qualified person.' },
    { q: 'Can Websitter guarantee results for an industry?', a: 'No. Business outcomes depend on the offer, audience, competition, operations, timing and follow-up, among other factors. A proposal can define the work and review process, but should not promise a fixed number of leads, sales or other results that the work cannot control.' },
    { q: 'How should a business choose the right sector page?', a: 'Start with the business’s actual service and audience. If more than one page seems relevant, identify the customer question and operational details that matter most. A short discussion can clarify which assumptions need checking before a tailored scope is prepared.' },
    { q: 'Who approves sector-specific claims?', a: 'The business owner or designated subject expert should approve service facts, qualifications, availability, terms and customer outcome statements. A qualified professional should review regulated or technical information. Marketing teams should not invent proof or replace an expert review. Keep approvals on record.' },
    { q: 'What does an industry marketing proposal include?', a: 'A proposal should state deliverables, timing assumptions, client inputs, review responsibilities, account and asset ownership, exclusions and any separate third-party costs. It should explain how the work relates to the brief and how progress will be assessed without guaranteeing an outcome.' },
  ],
  related: ['/services/', '/digital-marketing-agency-in-hyderabad/', '/about-us/', '/contact-us/'], images: [], updated: '2026-12-13',
};
