import { PageData, PageSection } from '../../../types/page';

type IndustrySpec = {
  path: string; name: string; keyword: string; title: string; description: string; context: string[];
  challenges: { title: string; body: string }[]; channel: string[]; operations: string[]; faqs: { q: string; a: string }[];
};

function industryPage(spec: IndustrySpec): PageData {
  const sections: PageSection[] = [
    { heading: `${spec.keyword}: begin with the real customer question`, intro: spec.context[0], paragraphs: spec.context.slice(1) },
    { type: 'industryChallenges', heading: `Planning considerations for ${spec.name.toLowerCase()}`, items: spec.challenges },
    { heading: 'Choose content that helps people make a decision', paragraphs: spec.channel },
    { type: 'processSteps', heading: 'From business brief to reviewed campaign', steps: [
      { title: 'Confirm the service and offer', body: 'Have the business owner approve what is currently available, who it serves and which claims can be published.' },
      { title: 'Collect the right source material', body: 'Identify the people, images, technical details and permissions needed to create useful content.' },
      { title: 'Match the message to a destination', body: 'Make sure a page or form continues the promise in an advertisement and provides a clear next step.' },
      { title: 'Review enquiries with operations', body: 'Ask whether contacts are suitable and whether the team could respond as described.' },
    ], paragraphs: [
      'The marketing process should include a named person who checks facts and approves changes. Technical, legal, health or financial statements may need review by a qualified specialist. The content team can make an explanation clearer, but should not fill a knowledge gap with an assumption.',
      'Set expectations for feedback, revisions and timing before production. Agree who supplies material, which formats are required, what happens when information changes and who has permission to publish. Keep third-party subscriptions, advertising spend and external production costs separate from service fees.'
    ] },
    { heading: 'Measure useful actions and maintain the information', paragraphs: [
      'Define an action that matters to the business, such as a relevant enquiry, appointment request, product question or consultation. Test the form or call route and record how the team follows up. A click or submission is an observable event, but does not by itself show a suitable customer, completed sale or cause of revenue.',
      'Use feedback from staff who speak with customers. Repeated questions can reveal that a page is unclear, that an offer needs better explanation or that the team needs a different handoff. Review those observations alongside analytics and the period measured. Do not infer a broad trend from a few interactions or claim that one channel caused a later outcome without evidence.',
      'Choose an owner for current facts, permissions, account access and content updates. Review pages when an offer changes, a product becomes unavailable, a process is revised or a claim can no longer be substantiated. Remove old promotions and images promptly. A maintenance process helps keep the site useful after a campaign ends.'
    ] },
    { heading: 'Set a scope that reflects business capacity', paragraphs: [
      `A useful ${spec.name.toLowerCase()} marketing scope describes what will be produced, which channels are included, what the client must provide and how the work will be reviewed. It should account for the team’s ability to handle customer requests. Promotion can create attention, but operational capacity determines what happens after someone responds.`,
      'No marketing plan can guarantee a fixed number of leads, customers, orders or revenue. Results depend on the offer, demand, competition, timing, audience and follow-up. Agree on the activities and measures the team can control, state important assumptions and decide how evidence will inform the next step.',
      'Websitter can discuss a website, campaign or creative brief after the business confirms its offer and review owner. The business remains responsible for service details, customer terms, image rights, professional approvals and claims about outcomes. Where a proposed task needs subject expertise, identify the qualified reviewer before publication.'
    ] },
    { heading: 'Operational details to confirm', paragraphs: spec.operations },
  ];
  return {
    path: spec.path, template: 'IndustryPage',
    seo: { title: spec.title, description: spec.description, primaryKeyword: spec.keyword, secondaryKeywords: [`${spec.name} marketing`, 'industry marketing planning'], ogImage: '/images/generated/og/ss.webp' },
    hero: { eyebrow: `Industry · ${spec.name}`, h1: spec.keyword[0].toUpperCase() + spec.keyword.slice(1), sub: spec.context[0], ctaLabel: 'Discuss an industry brief' },
    answer: `${spec.keyword} should help prospective customers understand a confirmed offer, assess whether it fits their need and choose an appropriate next step. A useful website or campaign uses accurate information, relevant creative and a follow-up process the business can support. The owner should approve service details and outcome claims before publication.`,
    sections, faqs: spec.faqs,
    related: ['/industries/', '/digital-marketing-agency-in-hyderabad/', '/google-ads-agency-in-hyderabad/', '/contact-us/'],
    images: [], updated: '2026-12-13',
  };
}

export const industriesP3: PageData[] = [
  industryPage({
    path: '/digital-marketing-for-restaurants-in-hyderabad/', name: 'restaurants and cafes', keyword: 'digital marketing for restaurants in Hyderabad', title: 'Digital Marketing for Restaurants | Websitter', description: 'Plan restaurant marketing around a current menu, accurate hours, customer access and a reliable enquiry path. Discuss a clear brief with Websitter.',
    context: [
      'Restaurant marketing is useful when it helps someone decide what is served, where the venue is, when it is open and how to make a reservation or order. The restaurant owner should keep these details accurate and explain which ordering or booking options are available. A promotion should not continue after its terms or availability change.',
      'A neighbourhood cafe, delivery kitchen and full-service restaurant may have different service models. The page should clarify dine-in, collection, delivery or event arrangements only when confirmed. If delivery is provided by a third party, identify the correct ordering route and any relevant conditions instead of implying the restaurant controls that service.',
      'Food photographs, menus and event images can shape expectations. Use current images with permission and make sure they represent the actual offer. If a dish, ingredient or price can change, assign someone to review the page and update it promptly.'
    ],
    challenges: [
      { title: 'Current menu and prices', body: 'Publish menu details only when the restaurant approves them and has a process to remove outdated items.' },
      { title: 'Hours and service modes', body: 'Keep opening hours, holiday updates, booking, collection and delivery details aligned with operations.' },
      { title: 'Food and venue imagery', body: 'Use accurate images and obtain permission for people, private events and partner brands shown.' },
      { title: 'Review responses', body: 'Respond respectfully, avoid sharing private order details and escalate safety or service issues internally.' },
    ],
    channel: [
      'A restaurant website or profile can make essential information easy to scan on a phone. Menus should be readable as text and checked against current kitchen availability. Provide a clear way to ask about a reservation, collection or dietary question, while directing urgent food-safety questions to the responsible restaurant team.',
      'Search visibility and local listings may help customers discover a venue, but the listing must reflect actual eligibility and current operating details. Assign an owner for hours, address, phone and links. A map listing cannot substitute for a working reservation or ordering path.',
      'Social content can introduce dishes, events or the people behind the service when the material is approved. Do not imply that a limited-time item is always available or that a photograph represents every serving. Paid campaigns should state accurate terms and stop when the promotion ends.'
    ],
    operations: [
      'Confirm who updates the menu and hours, who receives booking requests, what response time can be supported and which ordering provider is current. If the restaurant accepts requests for groups or events, specify what information is needed and how the team confirms availability.',
      'Any claims about ingredients, allergens, dietary suitability or food preparation should be confirmed by the restaurant’s responsible person. Avoid collecting sensitive health details in a general marketing form. Give customers a direct way to ask the venue about food requirements.'
    ],
    faqs: [
      { q: 'What should a restaurant website show first?', a: 'Make the current menu, address, hours and available ways to order or reserve easy to find. Confirm each detail with the restaurant and keep it updated for holidays or service changes. A visitor should not have to rely on an old social post to learn whether the venue is open.' },
      { q: 'Can digital marketing guarantee restaurant bookings?', a: 'No. Bookings depend on customer demand, location, menu, availability, pricing, competition and service experience. Marketing can improve how people find information and contact the restaurant, but it cannot promise a fixed number of reservations, orders or revenue as part of an agreed scope.' },
      { q: 'How should menu prices appear online?', a: 'Use prices approved by the restaurant and ensure they match the current menu and ordering route. State relevant conditions where needed, such as item availability or service mode. Assign someone to review changes so that promotions and website prices do not remain live after they are no longer accurate.' },
      { q: 'Can customer food photos be used in promotions?', a: 'Use customer or event photos only with appropriate permission and accurate context. Check whether people, children, private celebrations or partner businesses are identifiable. Do not imply that a customer endorses the restaurant unless the person has agreed to that use.' },
      { q: 'How should a restaurant handle negative online feedback?', a: 'Respond calmly, acknowledge the concern and offer a suitable private contact route when details are needed. Do not reveal order history, payment or personal information publicly. A manager should investigate operational complaints and approve responses that involve safety, refunds or other sensitive matters.' },
    ]
  }),
  industryPage({
    path: '/digital-marketing-for-startups-in-hyderabad/', name: 'startups and SaaS businesses', keyword: 'digital marketing for startups in Hyderabad', title: 'Digital Marketing for Startups | Websitter', description: 'Plan startup marketing around a validated offer, a focused audience and useful learning goals. Discuss website and campaign scope with Websitter.',
    context: [
      'Startup marketing should help a team learn whether a clear audience understands and values its offer. Before selecting channels, describe the problem, user, product status and next action. A campaign cannot resolve product or pricing uncertainty on its own, and a small number of responses is not proof of broad demand.',
      'A SaaS company may need to explain how a product works, what data it uses, who it serves and what a trial or demo involves. A consumer startup may need a different story and a different path to purchase. Use product facts that the team can verify and distinguish live functionality from planned features.',
      'Teams often have limited time and changing priorities. Choose a modest scope that the company can review and support. Clarify who approves product claims, who responds to leads and how feedback from marketing reaches the people responsible for product decisions.'
    ],
    challenges: [
      { title: 'Product maturity', body: 'Distinguish features currently available from roadmap ideas, prototypes or integrations under consideration.' },
      { title: 'Audience focus', body: 'Select a testable segment and explain why its need fits the product instead of targeting everyone.' },
      { title: 'Learning objectives', body: 'State what a campaign should help the team learn and what evidence would change a decision.' },
      { title: 'Capacity and runway', body: 'Set a budget and delivery scope the business can sustain without assuming future funding or growth.' },
    ],
    channel: [
      'A focused landing page can describe the problem, product capability, limitations and next step. Avoid promising integrations, security controls, service levels or outcomes that have not been implemented and reviewed. A prospect should be able to understand whether the offer is ready for their use case.',
      'Search, paid social, professional networks, content and email each require a clear role. Select a channel based on the audience and the question to test, not on investor expectations or a generic growth playbook. Paid budgets and service fees should remain distinct so that the team understands its commitment.',
      'A demo or trial path should say what happens after registration, which information is collected and who can access it. Make product screenshots current, remove sensitive customer data and obtain approval before showing logos or using customer quotes.'
    ],
    operations: [
      'Confirm the product owner, current features, intended users, support process and data flow before drafting public claims. For security, privacy or technical statements, involve the responsible product or security professional. Marketing should not certify a system or imply independent review that has not occurred.',
      'Define how the team will treat incomplete sign-ups, duplicate accounts and trial requests that do not fit the product. Assign follow-up and route product feedback to a person who can decide what to do with it. Avoid collecting personal data that is not needed for the stated next step.'
    ],
    faqs: [
      { q: 'What should a startup clarify before marketing?', a: 'Define the product status, the customer problem, who the offer is for and which next action the team can support. Separate confirmed capabilities from planned work. Agree on the learning goal and the budget the company can sustain before selecting a channel or production scope.' },
      { q: 'Can marketing guarantee startup growth or funding?', a: 'No. Customer adoption, revenue and funding depend on product fit, market conditions, team execution and many factors outside a marketing engagement. A campaign can create useful evidence, but it cannot promise investor interest, a valuation, a fixed number of customers or future growth.' },
      { q: 'Should an early startup use every marketing channel?', a: 'Usually, a team should start with a focused question and a channel that can reach the relevant audience. Running many channels at once can spread limited resources and make learning harder. Choose a manageable scope, define what will be measured and expand only when the business has a reason to do so.' },
      { q: 'How can a SaaS company describe security?', a: 'Use only statements approved by the responsible product or security owner and supported by current evidence. Explain the scope and any limitations plainly. Do not claim certification, encryption, compliance or a particular service level unless the company can verify the exact statement and keep it current.' },
      { q: 'What should a startup measure in a campaign?', a: 'Choose an action connected to the learning goal, such as a relevant demo request or product trial, and verify that tracking works. Review who the contacts are and whether the team followed up. A submission or click does not alone establish product fit or willingness to pay.' },
    ]
  }),
  industryPage({
    path: '/digital-marketing-for-interior-designers-in-hyderabad/', name: 'interior designers and builders', keyword: 'digital marketing for interior designers in Hyderabad', title: 'Digital Marketing for Interior Designers | Websitter', description: 'Plan interior design marketing around approved project images, clear service scope and realistic project expectations. Discuss a focused brief with Websitter.',
    context: [
      'Interior design marketing should help a prospective client understand the service, the type of project supported and how an initial discussion works. A residential renovation, commercial fit-out and design consultation may require different inputs and responsibilities. Explain which services the business actually provides and where specialist contractors are involved.',
      'A portfolio can help people evaluate design style, but photographs should show work the designer has permission to publish. Clarify whether images are from completed projects, concept visualisations or inspiration material. Do not suggest ownership, authorship or a client relationship that the business cannot substantiate.',
      'Projects may involve changing timelines, material availability, approvals, site conditions and client decisions. Marketing should not guarantee completion dates, budgets or construction results. A first enquiry can gather a small amount of context, while the design team confirms feasibility and terms in a written proposal.'
    ],
    challenges: [
      { title: 'Project scope', body: 'Explain whether the service covers design, consultation, procurement, construction coordination or another defined role.' },
      { title: 'Image rights', body: 'Confirm permissions, photographer credit and project context before publishing a photograph or rendering.' },
      { title: 'Budget and timeline', body: 'Avoid fixed promises where site conditions, materials or client approvals affect the plan.' },
      { title: 'Supplier roles', body: 'Identify which work is performed by the designer and which is completed by separate contractors.' },
    ],
    channel: [
      'A project page can describe the brief, design approach, scope and decisions without disclosing a client’s private details. If images are published, use captions that accurately describe the work and avoid unsupported claims about costs, square footage or completion dates. Obtain permission from the client and photographer as required.',
      'Search content can answer questions about design services, project stages and preparation for a consultation. A useful page explains what a client should bring and what a proposal will clarify. Paid campaigns can promote a defined service, but the landing page should not imply a fixed price or outcome if neither is approved.',
      'Social media can show process sketches or material choices with permission and accurate context. Protect home addresses, family images, security details and other private information visible in project photographs. Review each image at full resolution before posting.'
    ],
    operations: [
      'Confirm the project types accepted, service area, team capacity and who prepares a proposal. State what information is needed for an initial fit discussion and when site access or detailed plans are required. Explain that a quote depends on the reviewed scope and client inputs.',
      'A designer or builder should review statements about building work, materials, safety, structural changes, approvals or compliance. Marketing copy must not replace professional design, engineering or legal guidance. Keep final project responsibilities clear so clients know which party is accountable for each deliverable.'
    ],
    faqs: [
      { q: 'What should an interior design project page explain?', a: 'Describe the type of project, the designer’s role, the work included and the decisions that require client input. Use images with permission and label concepts accurately. Explain how an initial consultation leads to a written scope without promising a fixed result, budget or completion date.' },
      { q: 'Can an interior designer guarantee a project budget?', a: 'A marketing page should not promise a final project cost before the scope, site conditions, materials and supplier terms are reviewed. A proposal can explain assumptions and exclusions, while the responsible designer confirms the details. Changes or unforeseen conditions may need a documented update.' },
      { q: 'Who owns photos of a completed interior?', a: 'Ownership and usage rights depend on the photographer, client agreement and other permissions. Confirm who may publish the image, whether credit is required and what context is approved. Remove identifying details or private information when permission does not extend to them.' },
      { q: 'Should designers show renderings beside completed projects?', a: 'They can be shown when clearly labelled so visitors understand whether an image is a concept or a completed project. Do not present a rendering as a photograph of delivered work. Confirm that the client and any rights holder permit publication on the intended channel.' },
      { q: 'How can a marketing enquiry be useful to a design team?', a: 'Ask for a brief description of the project type, location and desired service, then route the request to someone who can assess fit. Collect only what is needed initially. A designer should confirm feasibility, timeline and fees after understanding the actual site and scope.' },
    ]
  }),
];

const careers: PageData = {
  path: '/careers/', template: 'CorePage',
  seo: { title: 'Careers at Websitter | Work With Us', description: 'Learn how to enquire about future opportunities with Websitter. No active vacancy is confirmed on this page; role details must be approved before applying.', primaryKeyword: 'careers at Websitter', secondaryKeywords: ['Websitter jobs', 'creative and digital roles'], ogImage: '/images/generated/og/ss.webp' },
  hero: { eyebrow: 'Careers · Websitter', h1: 'Careers at Websitter', sub: 'If you are interested in future work, share your experience and the kind of role you are looking for.', ctaLabel: 'Ask about opportunities' },
  answer: 'Careers at Websitter are not represented by a currently confirmed vacancy on this page. The team can receive a general enquiry about future opportunities, but a role, employment type, compensation, location and application process must be confirmed by the owner before anyone treats it as open. Do not send confidential identity or financial documents through a general form.',
  sections: [
    { heading: 'Careers at Websitter: current opportunity status', paragraphs: [
      'No active role has been confirmed for publication in this build. This page is an invitation to make a general professional enquiry, not a job listing or promise that Websitter is hiring. If a role becomes available, the owner should add its responsibilities, employment or contractor arrangement, location expectations, application steps and closing date after approving those details.',
      'Websitter works across websites, digital campaigns and creative projects. People interested in those areas may describe the experience they bring, the kind of work they want to do and how they prefer to collaborate. A general message should not include sensitive identity documents, bank information, passwords or private client material.'
    ] },
    { type: 'featureGrid', heading: 'What to include in a professional introduction', items: [
      { title: 'Relevant work', body: 'Share public examples or a portfolio link that you have permission to disclose.' },
      { title: 'Role interests', body: 'Describe the kind of work and responsibilities that match your experience.' },
      { title: 'Working context', body: 'Mention availability or location only when it is relevant to a role that has been confirmed.' },
      { title: 'Contact details', body: 'Provide one appropriate way for the team to respond and avoid including sensitive records.' },
    ] },
    { heading: 'Fair and clear hiring communication', paragraphs: [
      'If a vacancy is published, it should explain the role and selection process in plain language. The owner should identify who reviews enquiries, how candidate information is used and when it will be deleted or retained. Do not advertise a compensation range, work arrangement or benefit until the business has approved those terms.',
      'A candidate should be able to understand whether the opportunity is employment, a contract, a short project or an internship. Any required experience, skills or qualifications should relate to the actual responsibilities. Avoid statements that suggest a guaranteed offer or unpaid work unless the terms are explicit and legally reviewed.'
    ] },
    { heading: 'How to make a general enquiry', paragraphs: [
      'Use the Contact page to send a short introduction and a link to relevant public work. State that you are asking about future opportunities because no active opening is currently listed. The team may respond if there is a suitable need, but a message does not guarantee an interview or a role.',
      'Please do not attach identity documents, financial records, confidential work from a current or former client, or access credentials to an initial message. If a hiring process later requires further information, the responsible contact should explain why it is needed and how it will be handled.'
    ] },
  ],
  faqs: [
    { q: 'Is Websitter currently hiring?', a: 'No active vacancy has been confirmed on this page. It provides a route for a general enquiry about future opportunities and should not be treated as an open job listing. The owner must approve role details and application instructions before publishing a specific vacancy.' },
    { q: 'What should I include in a careers enquiry?', a: 'Share a short introduction, the kind of work you are interested in and a public portfolio or profile link if relevant. Provide a suitable contact method. Do not send identity, bank or confidential client information in a general message before sharing personal details.' },
    { q: 'Does sending a portfolio guarantee an interview?', a: 'No. A general enquiry does not guarantee an interview, response or job offer. The owner will need to confirm whether a suitable role exists and what process applies. If a vacancy is published, its requirements and selection steps should be stated clearly.' },
    { q: 'Can I send confidential work samples?', a: 'Only share material you have permission to disclose. Use public examples or describe your contribution without revealing client information, private data or protected files. If a hiring process needs a confidential sample, ask the responsible contact for an approved and secure review method.' },
    { q: 'Who handles candidate information?', a: 'The owner should confirm the person responsible for receiving and reviewing candidate information, its intended use and retention process before publishing an active hiring notice. Until then, keep an initial enquiry brief and avoid sensitive personal documents or information before applying to a role.' },
  ],
  related: ['/about-us/', '/contact-us/', '/services/', '/portfolio/'], images: [], updated: '2026-12-13',
};

export const careersPage = careers;
