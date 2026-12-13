import { PageData, PageSection } from '../../../types/page';

export type ServiceSpec = {
  path: string; title: string; keyword: string; seoTitle: string; description: string;
  sub: string; answer: string; intent: string; work: string; creative: string; measurement: string;
  related: string[]; cta?: string;
};

export function buildService(spec: ServiceSpec): PageData {
  const name = spec.title;
  const sections: PageSection[] = [
    { type: 'featureGrid', heading: `${spec.keyword}: strategy before activity`, intro: `A useful ${name.toLowerCase()} plan begins with the business offer, the audience and the action a person can take. The channel comes after those choices, because a campaign cannot make an unclear offer easier to evaluate.`, paragraphs: [
      `Start by writing down the service or product the business wants to discuss, who it is designed for and where it is available. State what is known about customer needs and what still needs research. This brief keeps the ${name.toLowerCase()} work connected to a real decision rather than a volume target chosen without context.`,
      'Agree the role of the channel in the wider customer journey. A person may see a message, compare options, visit a site, ask a question and speak with a team before making a decision. The plan should explain which parts are in scope and which depend on the business, its website or another supplier.'
    ], items: [
      { title: 'Offer', body: 'Describe what is available, who it is for and which claims have been approved for public use.' },
      { title: 'Audience', body: 'Use evidence and a clear service area to define who the message is intended to reach.' },
      { title: 'Destination', body: 'Make the next step clear and ensure the page answers the questions raised by the message.' },
      { title: 'Follow-up', body: 'Agree who responds to an enquiry, how quickly and what information is needed to continue the conversation.' },
    ] },
    { heading: 'Understand audience intent and campaign fit', paragraphs: [
      spec.intent,
      `Audience selection should be as specific as the available evidence allows. A narrow definition can make the message more relevant, but a team should avoid using sensitive personal information or unsupported audience assumptions. Confirm the location, language, service availability and any restrictions that affect who can reasonably be served.`,
      'Plan for the questions people may have before taking action. Useful copy states the service, explains the next step and avoids claims that the business cannot substantiate. If details such as availability, eligibility, timing or price vary, say what needs to be confirmed instead of implying a universal offer.'
    ] },
    { type: 'processSteps', heading: 'Build a manageable delivery process', steps: [
      { title: 'Brief and approve', body: `Confirm the business goal, audience, offer, service area and message before preparing ${name.toLowerCase()} assets.` },
      { title: 'Prepare the destination', body: 'Check that the page, enquiry action and privacy information are ready for the traffic or audience.' },
      { title: 'Review before launch', body: 'Check copy, creative, links, targeting, budget ownership and measurement with the responsible owner.' },
      { title: 'Learn and decide', body: 'Review relevant evidence at agreed intervals and document what should continue, change or pause.' },
    ], paragraphs: [
      spec.work,
      'A written approval checkpoint helps keep campaign changes understandable. Record who can approve new creative, adjust targeting or change the budget. Separate platform media spend from management and production costs, and ensure the account is owned or appropriately accessible by the business.'
    ] },
    { type: 'mockupShowcase', heading: 'Create messages that match the destination', paragraphs: [
      spec.creative,
      'Every message should connect with its destination. If an advertisement introduces an offer, the landing page should explain the same offer and make the next action easy to find. If a social post invites a conversation, the response process should be clear. This consistency helps visitors understand the business and lets the team evaluate the actual journey.',
      'Use approved brand materials and real information. Conceptual examples, stock assets or AI-assisted visuals should be identified appropriately and checked for accuracy, permissions and accessibility. Do not imply that a fictional illustration is a client result or a live account screen.'
    ] },
    { heading: 'Measure what the evidence can show', paragraphs: [
      spec.measurement,
      'Define the conversion action before launch and test it from the visitor’s point of view. A form event should fire only when the form succeeds; a click event alone does not establish that a conversation occurred. Keep a record of the page, campaign and follow-up status where the business has an appropriate process and permission to do so.',
      'Reports need context. A small number of observations may not support a confident conclusion, and changes in offer, season, competition, budget or website can affect what is observed. Present the period, measurement limits and decisions together so a reader does not mistake activity for a guaranteed result.'
    ] },
    { heading: 'Set responsibilities and the next review', paragraphs: [
      `A scoped ${name.toLowerCase()} engagement should describe setup, messaging, creative, review frequency and handoff. It should also state what the business supplies, who approves changes and whether landing page or analytics work is part of the scope. If a dependency is missing, identify it before setting an expectation about timing.`,
      'At review, compare the observed activity with the agreed goal and ask what needs checking next. The right decision may be to continue, revise the message, improve the destination, verify measurement or pause. Keep the reasoning visible, especially when evidence is incomplete. No channel can guarantee a particular lead count, ranking or return.'
    ] },
  ];
  return {
    path: spec.path, template: 'ServicePage',
    seo: { title: spec.seoTitle, description: spec.description, primaryKeyword: spec.keyword, secondaryKeywords: [name, 'digital marketing Hyderabad', 'campaign planning'], ogImage: '/images/generated/og/ss.webp' },
    hero: { eyebrow: 'Digital Marketing · Hyderabad', h1: name, sub: spec.sub, ctaLabel: 'Discuss campaign scope' },
    answer: spec.answer, sections,
    faqs: [
      { q: `What does a ${name.toLowerCase()} engagement include?`, a: `The scope depends on the brief and should be written down before work begins. It may cover planning, setup, content or creative coordination, review and reporting, but the proposal must say which tasks are included. Confirm whether landing pages, media spend, production and analytics work are separate.` },
      { q: `How will ${name.toLowerCase()} work be measured?`, a: 'Agree on the meaningful action before work begins, such as a successfully submitted enquiry, and verify the measurement. Report the period, source and known limitations. Clicks, views and form starts describe activity; they do not by themselves prove lead quality, sales or return.' },
      { q: 'Can this work guarantee enquiries, rankings or sales?', a: 'No. Audience response, competition, offer quality, budget, website experience and follow-up all affect outcomes. A proposal should describe the work and measurement process it controls, make assumptions visible and avoid guaranteeing a lead count, ranking or return. Review the limits before approving a scope.' },
      { q: 'Who controls the accounts and ongoing costs?', a: 'The business should retain appropriate access to its website, domain, analytics and relevant platform accounts. Confirm who manages access, how subscriptions or media costs are billed and which work is included in the service fee. Document administrator access and handoff before the engagement starts.' },
      { q: 'What should be ready before work begins?', a: 'Confirm the offer, service availability, approved claims, destination, response owner and measurement approach. Check that links and forms work on mobile. If any legal, pricing or customer information is uncertain, have the responsible owner review it before publication and note who approved each input.' },
    ],
    related: spec.related, images: [], updated: '2026-12-13',
  };
}

export const digitalMarketingP1: PageData[] = [
  buildService({
    path: '/meta-ads-agency-in-hyderabad/', title: 'Meta Ads Agency in Hyderabad', keyword: 'Meta Ads agency in Hyderabad', seoTitle: 'Meta Ads Agency in Hyderabad | Websitter',
    description: 'Plan Meta Ads for Facebook and Instagram with a clear offer, audience, creative review and enquiry path. Discuss campaign scope and measurement with Websitter.',
    sub: 'Plan Facebook and Instagram advertising around a clear offer, relevant creative, a useful destination and an agreed way to review activity.',
    answer: 'A Meta Ads agency in Hyderabad can help a business plan and manage advertising across Facebook and Instagram. Work should begin with the offer, intended audience, approved creative and destination. Confirm account ownership, media budget, enquiry follow-up and measurement before launch; campaign outcomes depend on audience response and other factors.',
    intent: 'Meta placements can introduce a business to people who may not be actively searching for it at that moment. The message therefore needs to make the offer and relevance clear without relying on a visitor already knowing the brand. Think about what a person can understand in a brief view, what proof is approved and which next step feels useful rather than forced.',
    work: 'For Facebook and Instagram campaigns, the plan should identify which placements and formats are in scope, who supplies creative, how variations are approved and what happens when an asset needs revision. Keep account access, billing and budget controls with the business, and document any audience or location assumptions before activation.',
    creative: 'Meta creative should be designed for the placement and the time a person gives it. Short video, image and carousel concepts can each serve a different message, but every format needs a clear subject, readable copy and a relevant call to action. Review captions, cropping, sound assumptions and destination links on common mobile screens before launch.',
    measurement: 'Separate delivery indicators such as reach, impressions and clicks from completed enquiries and later sales. Confirm which events are recorded, whether forms and calls can be attributed consistently and how a human will judge enquiry relevance. Platform reporting is one source of evidence; it should be interpreted with the business’s follow-up records and the limits of available tracking.',
    related: ['/digital-marketing-agency-in-hyderabad/', '/google-ads-agency-in-hyderabad/', '/best-lead-generation-company-in-hyderabad/', '/packages/meta-ads-packages/'],
  }),
  buildService({
    path: '/best-lead-generation-company-in-hyderabad/', title: 'Lead Generation Company in Hyderabad', keyword: 'lead generation company in Hyderabad', seoTitle: 'Lead Generation Company in Hyderabad | Websitter',
    description: 'Plan lead generation around a clear offer, relevant channels, useful landing pages and timely follow-up. Discuss a campaign scope with Websitter.',
    sub: 'Connect the offer, discovery channel, enquiry experience and follow-up process so a business can learn which parts need attention.',
    answer: 'A lead generation company in Hyderabad can help plan how a business attracts and responds to prospective customers. Useful work connects an approved offer with relevant channels, a clear enquiry path and timely follow-up. Agree what qualifies as an enquiry and how it will be measured; no provider can guarantee a particular lead count or sale.',
    intent: 'Lead generation is not a single advertising tactic. It includes how people discover an offer, decide whether it fits, share their information and receive a response. Before choosing a channel, define what the business considers a useful enquiry, which service it can deliver and how much response capacity is available. This keeps volume from becoming the only measure of progress.',
    work: 'A practical plan maps the route from first contact to the next business conversation. Note which questions the page should answer, what information a form should collect and who receives the enquiry. Collect only the details needed for follow-up, explain how they will be used and verify that submissions reach the intended team.',
    creative: 'Messages should help the right person recognise the offer and make an informed choice about taking the next step. Avoid broad claims such as guaranteed growth or instant results. Use a specific service description, relevant evidence that the business can substantiate and an honest explanation of what happens after someone enquires.',
    measurement: 'Count completed and reachable enquiries separately from clicks, form views and duplicate submissions. Where suitable, record source and follow-up status so the team can learn whether contacts match the service. Establish appropriate privacy handling, access and retention practices before collecting personal information, and do not treat attribution as proof that a channel caused a sale.',
    related: ['/digital-marketing-agency-in-hyderabad/', '/meta-ads-agency-in-hyderabad/', '/google-ads-agency-in-hyderabad/', '/packages/meta-ads-packages/'],
  }),
  buildService({
    path: '/social-media-marketing-agency-in-hyderabad/', title: 'Social Media Marketing Agency in Hyderabad', keyword: 'social media marketing agency in Hyderabad', seoTitle: 'Social Media Marketing Agency in Hyderabad',
    description: 'Plan social media marketing with an audience, useful content themes, channel roles and a review process. Discuss a Hyderabad campaign with Websitter.',
    sub: 'Build a social presence around useful content, a consistent voice and a realistic plan for creating, reviewing and learning from posts.',
    answer: 'A social media marketing agency in Hyderabad can help a business plan its social channels, content themes and publishing workflow. Start with the audience, purpose and resources available to create and review content. Agree how the team will measure useful engagement and enquiries without treating reach or follower growth as a guaranteed business outcome.',
    intent: 'Social media can help a business explain what it does, share useful information and take part in conversations. Its role differs by audience and channel. Decide whether the priority is education, discovery, community, customer questions or a campaign launch. A smaller set of relevant themes is often easier to maintain than a calendar filled only to meet a posting target.',
    work: 'A content plan can name themes, formats, owners and review dates without pretending every post needs the same production effort. Establish how the business approves factual claims, who responds to questions and what should be escalated. Check that images, music, quotes and customer materials have appropriate permission before publication.',
    creative: 'Useful social content can answer a common question, show how a process works, explain a product choice or introduce the people behind a business when they have agreed to appear. Adapt the treatment to the channel, keep text readable on mobile and add captions or descriptions where they help people access the message.',
    measurement: 'Review content in context: which topics received thoughtful responses, whether people visited the intended page and whether enquiries could be connected to a relevant action. Reach and reactions are useful distribution signals but do not establish sales. Compare periods carefully and note changes in cadence, creative, audience or offer that could affect the observations.',
    related: ['/digital-marketing-agency-in-hyderabad/', '/social-media-management-company-in-hyderabad/', '/meta-ads-agency-in-hyderabad/', '/packages/meta-ads-packages/'],
  }),
  buildService({
    path: '/social-media-management-company-in-hyderabad/', title: 'Social Media Management Company in Hyderabad', keyword: 'social media management company in Hyderabad', seoTitle: 'Social Media Management Company in Hyderabad',
    description: 'Organise social media management with a workable calendar, approval roles, response guidance and clear reporting. Plan support with Websitter.',
    sub: 'Create a manageable publishing and response routine that fits the business, its available material and the people responsible for review.',
    answer: 'A social media management company in Hyderabad can organise planning, publishing and response workflows for a business’s social channels. Define platforms, content responsibilities, approval timing and escalation rules first. The service should fit the team’s capacity and explain what is included, how reporting works and what remains the client’s responsibility.',
    intent: 'Management is most useful when the business needs a dependable process for its channels, not just more posts. Map who has platform access, who approves information and who can respond to customer questions. Set boundaries for comments, complaints and private messages so that routine publishing does not become an informal promise to provide customer support at all hours.',
    work: 'A clear workflow distinguishes content planning, asset preparation, copy review, scheduling, moderation and reporting. Some tasks may be included while photography, video, paid advertising or customer service may sit outside the scope. State those boundaries and confirm the response window, approval turnaround and escalation contact before responsibilities are shared.',
    creative: 'A consistent presence does not require every post to look or sound identical. Establish a small set of visual and editorial rules, then adapt them to the content. Review account details and links regularly, use approved materials and make sure any announcement about availability or pricing is current when it is published.',
    measurement: 'Management reports can show whether planned activity was published, which themes prompted useful interaction and what questions people asked. Add website visits or enquiry information only when tracking is set up and the data is handled appropriately. Report missed approvals and delays as process context rather than hiding them inside a monthly total.',
    related: ['/digital-marketing-agency-in-hyderabad/', '/social-media-marketing-agency-in-hyderabad/', '/meta-ads-agency-in-hyderabad/', '/packages/meta-ads-packages/'],
  }),
];

export default digitalMarketingP1;

export const seoP1: PageData[] = [
  buildService({
    path: '/best-seo-agency-in-hyderabad/', title: 'Best SEO Agency in Hyderabad', keyword: 'SEO agency in Hyderabad', seoTitle: 'SEO Agency in Hyderabad | Websitter',
    description: 'SEO agency in Hyderabad: review research, technical priorities, content planning and reporting. Compare scope and evidence before choosing a partner.',
    sub: 'A search strategy shaped by the site, the business and the questions potential customers need answered.',
    answer: 'An SEO agency in Hyderabad can review how a website is discovered, understood and maintained in organic search. Useful work may include technical checks, content planning, local visibility and measurement. Ask for a clear scope, evidence behind recommendations and a realistic review process; rankings and traffic cannot be guaranteed.',
    intent: 'Search work starts by understanding what people mean when they use a query, not by repeating a phrase across a page. Review the service, audience, geography and the questions a visitor needs answered. Search intent can differ even when phrases look similar, so group topics around useful information and a genuine business offering.',
    work: 'An SEO engagement should separate diagnosis from implementation. A review may identify crawl, indexing, page experience or information architecture questions, while actual changes can require access, developer time or owner approval. Record the issue, its evidence, its likely scope and the person who can make the change before treating a recommendation as completed work.',
    creative: 'Search-focused content should help a person make sense of the topic and the business’s point of view. Use clear headings, answer the question directly and link to useful related information. Avoid creating near-identical pages for every wording variation. A page deserves to exist when it serves a distinct need and provides accurate, substantial value.',
    measurement: 'Review organic impressions, clicks, indexed pages, relevant landing activity and qualified enquiries together where tracking permits. Search Console and analytics describe different parts of the journey, and neither alone proves that SEO caused a sale. Note the comparison period, site changes and known tracking gaps so a report remains honest about what the data can establish.',
    related: ['/digital-marketing-agency-in-hyderabad/', '/best-local-seo-services-in-hyderabad/', '/ai-seo-agency-in-hyderabad/', '/answer-engine-optimization-aeo-services/'],
  }),
  buildService({
    path: '/best-local-seo-services-in-hyderabad/', title: 'Best Local SEO Services in Hyderabad', keyword: 'local SEO services in Hyderabad', seoTitle: 'Local SEO Services in Hyderabad | Websitter',
    description: 'Plan local SEO services in Hyderabad around accurate business details, useful location pages and a clear review process for local search visibility.',
    sub: 'Help nearby customers find accurate, useful information about a business and the services it actually provides.',
    answer: 'Local SEO services in Hyderabad help a business make its service information easier to discover for relevant local searches. Work can include accurate business details, useful location content, technical checks and review of local visibility. Confirm service areas and profile access before changes; no agency can promise a local ranking.',
    intent: 'Local search combines a person’s need with geography and the information available about a business. First confirm where the business actually serves customers, which locations have a real operational connection and what details must be kept current. Do not create location pages or profiles that imply an office, staff presence or service capability that the business cannot substantiate.',
    work: 'Review public business details for consistency and accuracy, including the name, contact method, service description and approved area information. Profile changes may require owner access and verification. A plan should document what can be updated, what requires confirmation and how the business will maintain details when hours, locations or services change.',
    creative: 'A location page should explain what is genuinely relevant to people in that area: service availability, useful access information, local questions and the next step. Avoid swapping place names into generic text. If no area-specific fact is confirmed, say what the business can verify and keep unsupported geographic claims out of the copy.',
    measurement: 'Review local search visibility alongside accurate profile interactions, relevant page visits and enquiries when those events are measured. Keep the tracking setup clear and do not treat a profile view or direction action as a completed sale. Changes to coverage, listing status, competition and search behaviour can affect observations, so note those limits in reporting.',
    related: ['/digital-marketing-agency-in-hyderabad/', '/best-seo-agency-in-hyderabad/', '/digital-marketing-agency-in-hitech-city/', '/digital-marketing-agency-in-gachibowli/'],
  }),
  buildService({
    path: '/ai-seo-agency-in-hyderabad/', title: 'AI SEO Agency in Hyderabad', keyword: 'AI SEO agency in Hyderabad', seoTitle: 'AI SEO Agency in Hyderabad | Websitter',
    description: 'Discuss AI SEO in Hyderabad with a focus on useful original content, technical foundations and transparent use of automation in the search workflow.',
    sub: 'Use automation carefully while keeping the research, accuracy, authorship and usefulness of website content under human review.',
    answer: 'An AI SEO agency in Hyderabad can help a business examine how automation fits into search research, content workflows and technical analysis. Tools may speed up parts of the work, but they do not replace expertise, original information or review. Agree how generated material is checked and measured before publishing.',
    intent: 'AI-assisted search work can support topic discovery, clustering or drafting, but a tool output is only a starting point. The business still needs to understand what its customers ask, which facts it can substantiate and what perspective makes its information useful. Define where automation is allowed and which decisions require a person with relevant knowledge.',
    work: 'A workflow can use tools to organise research or identify patterns, with a human responsible for validating source material, claims and recommendations. Document tool access, data handling and review roles. Do not place confidential customer information or private account data into a service unless its terms, permissions and the business’s policy have been checked.',
    creative: 'Published content should be accurate, original in value and written for people who need the information. Review generated drafts for errors, invented facts, repetitive wording, inaccessible language and unsupported local details. Use subject knowledge and first-party information where available. A page should not exist only because a tool can generate text for a keyword.',
    measurement: 'Measure whether useful pages are discovered, visited and helpful to the intended audience, while keeping the limitations of search attribution in view. Compare work against the original business question and record which content or technical changes were made. Do not describe automated output volume as SEO performance or guarantee rankings because AI tools were used.',
    related: ['/digital-marketing-agency-in-hyderabad/', '/best-seo-agency-in-hyderabad/', '/answer-engine-optimization-aeo-services/', '/generative-engine-optimization-geo-services/'],
  }),
  buildService({
    path: '/answer-engine-optimization-aeo-services/', title: 'Answer Engine Optimization Services (AEO)', keyword: 'Answer Engine Optimization services', seoTitle: 'Answer Engine Optimization (AEO) Services',
    description: 'Plan Answer Engine Optimization services around clear answers, well-structured source material and accurate, accessible pages that help people evaluate a topic.',
    sub: 'Make useful information easier to understand, cite and maintain across search experiences that surface direct answers.',
    answer: 'Answer Engine Optimization services organize a website’s useful information so people and search systems can understand it. Work may include direct answers, clear structure, reliable sourcing and technical checks. There is no guaranteed placement in an answer feature; prioritize accuracy, accessibility and a helpful page that stands on its own.',
    intent: 'A direct answer can help a visitor decide whether to keep reading, compare options or contact a business. Start from real questions and give concise responses supported by the page’s full context. Avoid reducing a complex topic to an oversimplified statement or writing claims merely to appear in a particular search feature.',
    work: 'Structure material so that headings describe the question, definitions use consistent terms and related detail appears nearby. Where a claim depends on a source, identify the source and confirm it is current. Schema markup can describe content that is visibly present, but structured data is not a shortcut to a rich result or an answer placement.',
    creative: 'Answer-focused writing should be clear enough to scan and complete enough to be useful. Put the short response near the relevant heading, then explain qualifications, steps and limitations in the body. Use tables or lists when they make a comparison easier, and make sure the same answer is available to people using assistive technology.',
    measurement: 'Review whether important questions are represented in useful pages, whether those pages are indexed and whether visitors take relevant next steps. Search features and attribution can change, and not every appearance is visible in analytics. Do not claim an answer placement caused business results without evidence that supports that conclusion.',
    related: ['/digital-marketing-agency-in-hyderabad/', '/best-seo-agency-in-hyderabad/', '/ai-seo-agency-in-hyderabad/', '/generative-engine-optimization-geo-services/'],
  }),
  buildService({
    path: '/generative-engine-optimization-geo-services/', title: 'Generative Engine Optimization Services (GEO)', keyword: 'Generative Engine Optimization services', seoTitle: 'Generative Engine Optimization (GEO) Services',
    description: 'Generative Engine Optimization: clear sources, consistent entities and useful content. AI answer or citation placement is not guaranteed for every site.',
    sub: 'Build clear, verifiable website information that is useful to people and understandable across changing discovery experiences.',
    answer: 'Generative Engine Optimization services focus on making a website’s information clear, consistent and useful across search and generative discovery experiences. This can include content quality, source clarity, technical accessibility and accurate business information. No provider can guarantee that an AI system will cite or recommend a particular website.',
    intent: 'Generative tools may combine and summarize information from different sources, but their behaviour and source selection can change. A business can control the clarity and accuracy of its own material; it cannot control whether a model uses, cites or recommends it. Set the work around durable content quality rather than a promised position inside a generated answer.',
    work: 'Begin with the facts and topics the business has the expertise and permission to publish. Use consistent names and descriptions, link claims to credible source material when appropriate and make important pages accessible to people and crawlers. Avoid creating artificial entity pages, citations or third-party mentions intended to simulate independent trust.',
    creative: 'A strong source page answers a real question, shows its context and distinguishes fact from opinion. Keep authorship and review responsibility clear. When information changes, update the page and its source references. Do not publish unsupported statistics or pretend a generated illustration, quotation or case study is independent evidence.',
    measurement: 'Track the work that can be observed: content coverage, technical accessibility, organic discovery and relevant visitor actions. If a generative platform provides referral information, treat it as a partial signal rather than a complete account of use. Record the date and method of any manual visibility review; results may differ across prompts, users and time.',
    related: ['/digital-marketing-agency-in-hyderabad/', '/best-seo-agency-in-hyderabad/', '/ai-seo-agency-in-hyderabad/', '/answer-engine-optimization-aeo-services/'],
  }),
];
