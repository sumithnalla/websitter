import { PageData, PageSection } from '../../../types/page';

export type DeliverySpec = {
  path: string; title: string; keyword: string; seoTitle: string; description: string;
  sub: string; answer: string; purpose: string; planning: string; delivery: string;
  review: string; ownership: string; related: string[]; kind: 'video' | 'ai-video' | 'brand' | 'crm' | 'partnership';
};

export function makeDeliveryPage(spec: DeliverySpec): PageData {
  const sections: PageSection[] = [
    { type: 'featureGrid', heading: `${spec.keyword}: define the job first`, intro: spec.purpose, paragraphs: [
      `Before selecting a format, tool or production method, describe what the ${spec.title.toLowerCase()} work should help someone understand or do. Identify the intended audience, the setting where the work will be used and the information that must remain accurate. A written purpose helps a team evaluate creative or technical choices without relying on personal preference alone.`,
      'List the materials, access, approvals and people the work depends on. Identify claims, names, images, music, customer information or business processes that need permission or owner review. If an input is not ready, record the open question and decide whether work can continue safely without it.'
    ], items: [
      { title: 'Purpose', body: 'Name the audience and the useful decision, explanation or workflow the work should support.' },
      { title: 'Inputs', body: 'Collect approved facts, source files, access, examples and reviewer availability.' },
      { title: 'Scope', body: 'Define deliverables, formats, revisions, integrations or production steps in writing.' },
      { title: 'Ownership', body: 'Confirm who approves, controls accounts and receives working files at handoff.' },
    ] },
    { heading: 'Plan the work around the actual use', paragraphs: [
      spec.planning,
      'The intended placement affects practical choices. A video for a website, a short vertical piece and an internal training resource may need different pacing, framing, captions or file formats. A logo must remain recognisable at small sizes and in more than one context. A CRM workflow needs to match how staff receive and update information. Describe the use before finalising deliverables.',
      'Think about accessibility and people using different devices. Captions can help viewers who cannot hear audio or are watching without sound. Brand files should include the versions and formats the team will actually use. A CRM interface should explain errors and be navigable by keyboard. Include these requirements in review rather than treating them as optional polish.'
    ] },
    { type: 'processSteps', heading: 'Use checkpoints that keep review manageable', steps: [
      { title: 'Brief and prepare', body: 'Confirm the goal, materials, access, audience, constraints and approvers.' },
      { title: 'Review a direction', body: 'Agree on a storyboard, design route, workflow map or requirements outline before detailed production.' },
      { title: 'Develop the agreed work', body: 'Create the approved deliverables and record any request that changes scope.' },
      { title: 'Approve and hand over', body: 'Check files, functionality, access, usage rights, documentation and ownership.' },
    ], paragraphs: [
      spec.delivery,
      'Set a review window and name one decision-maker who can consolidate feedback. Specific feedback explains what is unclear, inaccurate or inconsistent with the brief. Changes requested after approval may affect cost or timing; make the effect visible before the team proceeds.'
    ] },
    { type: 'mockupShowcase', heading: 'Keep source material and final work distinct', paragraphs: [
      'Maintain a clear record of original material, edited versions, generated assets, approved exports and any third-party content. Use filenames and folders that a future team can understand. If a concept visual is illustrative, label it clearly so that it cannot be mistaken for a live product, account, customer or result.',
      'Where a platform, stock library, model or plugin is involved, review its current licence and usage conditions with the responsible owner. Do not assume that an asset can be used in every channel or transferred to another account. Put usage rights, editable files and any attribution needs into the handoff notes.',
      'A polished deliverable is only useful if the business can apply it safely. Check the export, file dimensions, spelling, names, links and any factual detail. For custom systems, test the workflow with realistic but non-sensitive sample information before connecting live data.'
    ] },
    { heading: 'Measure the work without overstating it', paragraphs: [
      spec.review,
      'Define what will be reviewed before production or implementation begins. A viewer count does not prove that a video changed a business outcome. A completed logo file does not prove that customers recognise a brand. A CRM feature working in a test does not prove that a team adopted it. Match the evidence to the original purpose and describe its limitations.',
      'When a project involves customer or employee information, agree access, security, retention and deletion responsibilities before using real records. Keep test data separate where possible. If a legal or regulatory decision is needed, ask the appropriate qualified professional rather than turning a production brief into legal advice.'
    ] },
    { heading: 'Confirm ownership and the next step', paragraphs: [
      spec.ownership,
      'A clear handoff lists final outputs, editable source material, credentials or administrator access, approved licences, known limitations and the person responsible for ongoing changes. For recurring support, describe the included work and review cadence separately. This helps a business plan for maintenance instead of assuming that a project remains current by itself.',
      'If priorities change, record what should continue, pause or be revised. Ask which facts still need confirmation and whether an external dependency affects the plan. A measured decision is preferable to extending work simply because a tool or format makes more activity possible.'
    ] },
  ];
  const template: PageData['template'] = spec.kind === 'partnership' ? 'PackagePage' : 'ServicePage';
  return {
    path: spec.path, template,
    seo: { title: spec.seoTitle, description: spec.description, primaryKeyword: spec.keyword, secondaryKeywords: [spec.title, 'Websitter Hyderabad', 'project planning'], ogImage: '/images/generated/og/ss.webp' },
    hero: { eyebrow: 'Creative & Business Solutions · Websitter', h1: spec.title, sub: spec.sub, ctaLabel: 'Discuss the scope' },
    answer: spec.answer, sections,
    faqs: [
      { q: `What is included in ${spec.title.toLowerCase()}?`, a: 'The exact deliverables depend on the agreed brief. Ask for a written list of planning, production or development work, formats, revisions, client inputs, testing, handoff and ongoing support. Confirm which third-party costs, licences, subscriptions or integrations are outside the quoted service scope.' },
      { q: 'How many review rounds are included?', a: 'The proposal should state how feedback is collected, how many review checkpoints are planned and what counts as a change in direction. Agree who consolidates comments and how a requested scope change is approved. This gives both sides a predictable way to handle revisions.' },
      { q: 'Who owns the final files, account or system?', a: 'Confirm ownership, access and usage rights before work begins. Identify which platform or third-party licences apply, who controls the account and what editable source material is included at handoff. The business should understand any continuing subscription or maintenance responsibility afterwards.' },
      { q: 'Can this work guarantee a business result?', a: 'No deliverable can guarantee a specific commercial outcome when audience behaviour, team adoption, distribution, market conditions and other factors affect results. Define the work and the evidence that can be reviewed. Avoid presenting a production output, system feature or campaign activity as a guaranteed return.' },
      { q: 'What should be ready before the project starts?', a: 'Prepare the brief, approved facts, relevant access, source material and a named reviewer. Flag any customer data, third-party assets, legal questions or claims that need permission or expert review. If an input is still uncertain, record it and decide how it affects scope before proceeding.' },
    ],
    related: spec.related, images: [], updated: '2026-12-13',
  };
}

export const creativeBusinessP1: PageData[] = [
  makeDeliveryPage({
    path: '/video-production-company-in-hyderabad/', kind: 'video', title: 'Video Production Company in Hyderabad', keyword: 'video production company in Hyderabad', seoTitle: 'Video Production Company in Hyderabad',
    description: 'Plan video production around a clear brief, audience, storyboard and approved source material. Discuss formats, review rounds and delivery with Websitter.',
    sub: 'Plan a video from its purpose and story through production, review, accessible versions and a usable handoff.',
    answer: 'A video production company in Hyderabad can help plan and create video content for a defined audience and use. Agree the brief, script or storyboard, production requirements, formats, review rounds and rights before filming or editing. Results depend on distribution and audience response, not production alone.',
    purpose: 'A production brief should explain the intended viewer, the message they should take away and where the video will be used. Decide whether the work needs interviews, a demonstration, animation, location footage or another approach. The production method should follow the story and practical constraints, not the other way around.',
    planning: 'Plan the story in beats before arranging production. Identify the opening, important information, supporting visuals and next action. Confirm people, locations, props, schedule, permissions and contingency options. If someone will appear on camera or a private space will be filmed, obtain the necessary permission and explain how the footage may be used.',
    delivery: 'Video production can involve pre-production, filming or asset creation, editing, sound, colour, captioning and export. List the deliverables and aspect ratios needed for actual placements, along with the source material that will be handed over. Additional versions or major changes to the approved story may require a separate scope.',
    review: 'Review the video for factual accuracy, intelligible sound, readable captions, names, permissions, framing and delivery format. If the video is used in a campaign, measure distribution and meaningful actions separately from completed production. Keep the review period and known attribution limits beside any performance summary.',
    ownership: 'Confirm who can use the footage, music, voice, photographs and other source material, and in which channels or time period. Agree whether raw footage and editable project files are included. Identify the person who stores the files and who handles future edits, renewals or rights questions.',
    related: ['/services/', '/ai-video-production-company-in-hyderabad/', '/reels-and-short-video-production-in-hyderabad/', '/logo-design-and-branding-company-in-hyderabad/'],
  }),
  makeDeliveryPage({
    path: '/ai-video-production-company-in-hyderabad/', kind: 'ai-video', title: 'AI Video Production Company in Hyderabad', keyword: 'AI video production company in Hyderabad', seoTitle: 'AI Video Production in Hyderabad | Websitter',
    description: 'Plan AI video production with human review of scripts, synthetic media, rights and accuracy. Discuss the use case and deliverables with Websitter.',
    sub: 'Use generative tools only where they serve the story, with clear review of accuracy, rights, representation and final quality.',
    answer: 'An AI video production company in Hyderabad can use generative tools as part of a video workflow when the brief and rights allow it. Confirm tool terms, source permissions, human review, disclosure needs and final formats before creation. AI output can be inaccurate and does not guarantee audience response or business results.',
    purpose: 'A tool should be chosen for a defined production need, such as prototyping a visual or creating a permitted variation. Decide whether a conventional production method would be clearer, more accurate or more appropriate. Confirm how synthetic voices, faces, scenes or music may be represented so viewers are not misled.',
    planning: 'Prepare a script, visual references and a review plan before generating material. Check source asset permission and the tool’s current terms, especially for commercial use, input retention and output rights. Avoid uploading confidential footage, personal information or client files unless the owner has approved the handling and the platform conditions are understood.',
    delivery: 'Generated clips can contain visual inconsistencies, incorrect text, implausible motion or altered details. Review every frame and audio track. Keep a record of which parts were generated, edited or captured conventionally, and agree whether a disclosure is needed for the intended audience or channel.',
    review: 'Review the finished asset for accuracy, representation, rights, accessibility and platform format. Evaluate audience response only after the business has distributed the work and collected appropriate evidence. A successful generation or export is a production milestone, not evidence that the video improved a commercial outcome.',
    ownership: 'Document tool versions, licences, source prompts or files where relevant, human edits and the final approved export. Confirm who may reuse generated material and what platform terms apply. The business should retain the information needed to understand the asset and respond to a later rights or accuracy question.',
    related: ['/services/', '/video-production-company-in-hyderabad/', '/ai-content-creation-services/', '/ad-creative-design-services-in-hyderabad/'],
  }),
  makeDeliveryPage({
    path: '/logo-design-and-branding-company-in-hyderabad/', kind: 'brand', title: 'Logo Design and Branding Company in Hyderabad', keyword: 'logo design and branding company in Hyderabad', seoTitle: 'Logo Design and Branding Company in Hyderabad',
    description: 'Develop a useful brand identity with a clear brief, considered logo system and practical file handoff. Discuss applications and review scope with Websitter.',
    sub: 'Create a visual identity that reflects an approved brief and can be applied consistently across the places a business uses it.',
    answer: 'A logo design and branding company in Hyderabad can help define a visual direction and create identity assets for business use. Start with the audience, positioning, constraints and intended applications. Review legibility, variations, usage rights and working files before approval; a logo alone cannot guarantee recognition or sales.',
    purpose: 'A brand brief should describe the business, audience, alternatives a customer may compare and the qualities the identity should communicate. Note any existing name, colours, marks or constraints that must be retained. A logo is one part of a broader identity, so clarify whether the project includes typography, colour, graphics and usage guidance.',
    planning: 'Explore a small number of distinct directions against the brief rather than many cosmetic variations. Review how each concept works in realistic applications and at small sizes. Ask what would make an option unsuitable, and distinguish personal taste from whether it serves the stated audience and use.',
    delivery: 'A practical identity handoff may include approved logo versions, file types for print and screen, clear-space or size guidance and the editable files agreed in scope. Confirm the correct business name, spelling and any claim or descriptor included in the mark. Check the artwork on light, dark and simple backgrounds.',
    review: 'Review legibility, contrast, reproduction and consistency across the planned applications. A new identity’s recognition cannot be established by approving artwork alone; that depends on repeated use and audience experience. If a business later measures recognition or response, define a suitable method instead of treating likes as proof.',
    ownership: 'Confirm intellectual property, source file transfer, font and stock licences and any exclusions before selecting a final direction. Document where the identity may be used and whether third-party components have separate terms. Assign an owner who can maintain the brand files and approve future adaptations.',
    related: ['/services/', '/graphic-design-services-in-hyderabad/', '/ad-creative-design-services-in-hyderabad/', '/video-production-company-in-hyderabad/'],
  }),
  makeDeliveryPage({
    path: '/custom-crm-development-company-in-hyderabad/', kind: 'crm', title: 'Custom CRM Development Company in Hyderabad', keyword: 'custom CRM development company in Hyderabad', seoTitle: 'Custom CRM Development Company in Hyderabad',
    description: 'Scope CRM development around real team workflows, data access, integrations and maintenance. Compare configuration with custom software before committing.',
    sub: 'Map the team’s enquiry and follow-up process first, then decide whether a tailored CRM workflow is justified.',
    answer: 'A custom CRM development company in Hyderabad can help map and build customer-management workflows around a business’s requirements. Define roles, data fields, permissions, integrations and support before development. Compare an existing platform or configuration first, and test with sample data before connecting customer records.',
    purpose: 'Start with the way a customer enquiry moves through the business today. Identify where information is captured, who acts on it, which decisions are recorded and where follow-up gets missed. Ask team members who perform the work rather than designing a system only around management reports.',
    planning: 'Map roles, permissions and the minimum information each role needs. Choose fields because they support a real decision or handoff, not because storage is easy. Consider privacy, access, correction and retention responsibilities before introducing personal or sensitive records into a new system.',
    delivery: 'Integrations should identify the source of truth, data direction, failure handling and owner. Test duplicate, incomplete and invalid records with safe sample data. Confirm how users are notified, how changes are logged and what process a staff member follows when an integration or account is unavailable.',
    review: 'Test whether the system supports the agreed workflows, protects the intended access boundaries and produces reliable handoffs. A feature being available does not prove that a team has adopted it. Gather feedback with a defined review period and note training, process or data-quality issues separately from software defects.',
    ownership: 'Agree responsibility for hosting, backups, security updates, account administration, data exports, deletion requests and incident handling. Confirm where the customer records live and which suppliers can access them. A CRM requires ongoing operational ownership, so document support and exit procedures before launch.',
    related: ['/services/', '/business-automation-services-in-hyderabad/', '/ai-chatbot-development-company-in-hyderabad/', '/digital-growth-partnership/'],
  }),
  makeDeliveryPage({
    path: '/digital-growth-partnership/', kind: 'partnership', title: 'Digital Growth Partnership', keyword: 'Digital Growth Partnership', seoTitle: 'Digital Growth Partnership | Websitter',
    description: 'Discuss a Digital Growth Partnership that connects website, marketing and creative priorities to a scoped plan, review cadence and clear ownership.',
    sub: 'Coordinate a set of digital priorities through a clear scope, named responsibilities and regular evidence-based reviews.',
    answer: 'A Digital Growth Partnership is a proposed way to coordinate website, marketing and creative work around a business’s priorities. The exact services, schedule, costs and responsibilities should be agreed in a written scope. Treat it as a planning conversation, not a promise of growth, leads or a guaranteed commercial outcome.',
    purpose: 'A continuing partnership can be useful when the business has several connected priorities and wants a shared review process. Begin with a short list of business questions, the people who own decisions and the work already underway. Do not assume every channel or deliverable should be included from the outset.',
    planning: 'Agree what the partnership covers during its first period, how priorities may change and which activities require separate approval. Identify internal reviewers, access and dependencies. Keep platform spend, project production and recurring support costs distinct so the business can see the complete commitment.',
    delivery: 'A practical cadence can include planning, defined work blocks, review notes and next actions. Set what is delivered and who approves it in each period. The working plan should make room for dependencies such as content approval, website access or sales follow-up without treating delays as invisible.',
    review: 'Use regular reviews to compare work with agreed priorities, inspect evidence and decide what to continue, change or pause. Explain measurement limits and separate output counts from business outcomes. A partnership should remain useful when evidence suggests a different priority; it should not lock the business into activity without a reason.',
    ownership: 'Document decision rights, account access, data handling, intellectual property, notice periods and how a handoff would work. Confirm which services, team members and response windows are included. The written agreement should state fees and billing terms; this page does not publish a price or create a commitment.',
    related: ['/services/', '/packages/', '/digital-marketing-agency-in-hyderabad/', '/website-development-company-in-hyderabad/'],
  }),
];
