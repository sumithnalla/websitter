import { PageData, PageSection } from '../../../types/page';

type CoreSpec = {
  path: string; template: PageData['template']; title: string; keyword: string;
  seoTitle: string; description: string; sub: string; answer: string;
  related: string[]; lens: string; steps: { title: string; body: string }[];
};

function makeCorePage(spec: CoreSpec): PageData {
  const sections: PageSection[] = [
    { heading: `${spec.keyword}: start with the real decision`, intro: spec.lens, paragraphs: [
      `A useful ${spec.title.toLowerCase()} conversation begins with context: what the business is trying to change, who needs to take part and what information is already available. Write down the current situation before choosing a channel, schedule or deliverable. This makes gaps visible and helps everyone agree on the first practical question to answer.`,
      `Separate what is known from what is still an assumption. A clear brief can say which audience, service, content or system is confirmed and which details need research or owner approval. That distinction protects a project from being built around a guess. It also gives the team a better way to explain trade-offs when scope, timing or inputs change.`
    ] },
    { type: 'processSteps', heading: 'A practical process with clear checkpoints', steps: spec.steps, paragraphs: [
      `The work should be reviewed at useful checkpoints rather than only at the end. Agree who gives feedback, how decisions are recorded and what counts as approval for each deliverable. When a choice affects copy, design, tracking or launch, keep a short note about the decision and its owner. This reduces repeated discussions and makes handoffs easier.`,
      `A checkpoint is also a chance to confirm that the original problem still matters. New information may change the order of work. A flexible plan can respond to that information while keeping the purpose, responsibilities and cost implications visible.`
    ] },
    { type: 'featureGrid', heading: 'What a well-scoped engagement makes clear', items: [
      { title: 'Purpose', body: `State the decision or customer need this ${spec.title.toLowerCase()} work should support. Avoid treating a list of tasks as the goal.` },
      { title: 'Responsibilities', body: 'Name who supplies source material, who reviews it, who approves changes and who owns accounts or final files.' },
      { title: 'Evidence', body: 'Decide which observations will be checked and what they can reasonably show. Do not present activity as a guaranteed business result.' },
      { title: 'Next step', body: 'Finish each review with an owner, a due date and a short description of the decision still needed.' },
    ] },
    { heading: 'Make the work useful after launch', paragraphs: [
      `A handoff should leave the business with a clear view of what was created, how it is maintained and where the working materials live. Confirm access, ownership and any recurring tasks before the project closes. If the work depends on a platform, record the relevant settings and explain which account controls them.`,
      `Review the outcome against the original question, not a vanity measure chosen later. Record what changed, what remains uncertain and what the team recommends doing next. If the available evidence is limited, say so. A thoughtful review is useful even when it shows that the next step is to revise the offer, collect better inputs or wait.`
    ] },
    { heading: 'Questions to settle before moving ahead', paragraphs: [
      `Before work starts, ask what is included, what is outside scope, what the business needs to provide and how approvals work. Confirm how edits are handled, who has access to the work and how a delay in source material affects the schedule. These details make a proposal easier to compare and reduce surprises later.`,
      `Websitter can discuss the brief and help identify the next useful step. The first conversation should make room for the business context, the people involved and the information that is not yet confirmed. A recommendation should follow from those details. If a project is not ready, a short list of missing inputs can be more useful than starting work prematurely.`
    ] },
  ];
  return {
    path: spec.path, template: spec.template,
    seo: { title: spec.seoTitle, description: spec.description, primaryKeyword: spec.keyword, secondaryKeywords: [spec.title, 'Websitter', 'project planning'], ogImage: '/images/generated/og/ss.webp' },
    hero: { eyebrow: 'Websitter · Studio notes', h1: spec.title, sub: spec.sub, ctaLabel: 'Discuss your requirements' },
    answer: spec.answer, sections,
    faqs: [
      { q: `What should I prepare before discussing ${spec.title.toLowerCase()}?`, a: `Bring a short description of the business, the people you want to reach and the decision you are trying to make. Existing materials, account access details and deadlines can help, but you do not need a finished brief. Clearly label anything that is uncertain so the conversation can separate confirmed facts from assumptions.` },
      { q: `How is the scope for ${spec.title.toLowerCase()} decided?`, a: `Scope follows from the goal, available inputs, required deliverables and responsibilities. A written plan should explain what is included, what depends on the client, how feedback is handled and which items may need separate approval. If those details are unclear, ask for them before work begins rather than relying on an informal promise.` },
      { q: 'Can Websitter guarantee a particular business result?', a: 'No responsible plan can guarantee a ranking, number of enquiries, revenue or return from work whose outcome depends on audiences, competition, offer quality and other outside factors. A proposal should describe the work, measurement approach and assumptions. Ask how progress will be reviewed and what evidence will inform the next decision.' },
      { q: 'Who owns the accounts and final working files?', a: 'Agree account access and ownership before the project starts. The business should understand which platform accounts it controls, who can make changes and how final files will be handed over. A written handoff list makes it easier to keep the work accessible if staff, suppliers or priorities change later.' },
      { q: 'What happens if important information is not ready?', a: 'The team can identify the missing information, explain why it matters and decide whether to proceed with a clearly marked assumption or pause that part of the work. The choice depends on the risk. Do not publish legal, pricing or customer claims until the responsible owner has checked them.' },
    ],
    related: spec.related, images: [], updated: '2026-12-13',
    ...(spec.template === 'LegalPage' ? { legalReview: true } : {}),
  };
}

export const corePages: PageData[] = [
  makeCorePage({
    path: '/about-us/', template: 'CorePage', title: 'About Websitter', keyword: 'About Websitter', seoTitle: 'About Websitter | Digital studio in India',
    description: 'Learn about Websitter’s practical approach to websites, digital campaigns and creative work. See how we plan projects around goals and useful communication.',
    sub: 'A practical digital studio for businesses that need a clearer website, a considered campaign or a reliable partner to plan the next step.',
    answer: 'About Websitter: the studio helps businesses plan and deliver websites, digital campaigns and creative work around a clear brief. Projects begin with the business context, the audience and the decision the work should support. Scope, responsibilities and assumptions are discussed before delivery, with reviews that help the team make informed next-step choices.',
    lens: 'A digital project is easier to navigate when its purpose is clear. Websitter brings website, campaign and creative decisions into one conversation so that a business can see how the pieces connect and which input is needed next.',
    steps: [{ title: 'Understand the context', body: 'Discuss the business, audience, current materials and the change the team wants to make. Identify what is confirmed and what needs checking.' }, { title: 'Agree a useful scope', body: 'Set deliverables, responsibilities, approvals and dependencies in writing. Keep media spend, service work and third-party costs distinct.' }, { title: 'Create and review', body: 'Work through agreed checkpoints, record decisions and invite feedback from the people responsible for the outcome.' }, { title: 'Hand over clearly', body: 'Confirm access, files, maintenance responsibilities and the evidence available for the next review.' }],
    related: ['/services/', '/digital-marketing-agency-in-hyderabad/', '/website-development-company-in-hyderabad/', '/contact-us/'],
  }),
  makeCorePage({
    path: '/contact-us/', template: 'CorePage', title: 'Contact Websitter', keyword: 'contact Websitter', seoTitle: 'Contact Websitter | Discuss a project',
    description: 'Contact Websitter to discuss a website, digital campaign or creative project. Share your goals and current context so the team can suggest a useful next step.',
    sub: 'Tell us what you are working on, what is getting in the way and what a useful next step would look like for your team.',
    answer: 'Contact Websitter to discuss a website, marketing or creative brief. Share the business context, the audience you need to reach, what you have already tried and any timing constraints. The team can use that information to understand whether a conversation, a review or a more detailed proposal is the most practical next step.',
    lens: 'A good first message does not need to be a finished specification. A few clear details help the team understand the question and prepare a relevant conversation.',
    steps: [{ title: 'Describe the goal', body: 'Explain what the business wants to improve and why it matters now.' }, { title: 'Share the context', body: 'Mention your current website, campaign or workflow and any relevant material you can share safely.' }, { title: 'Flag constraints', body: 'Include timing, decision-makers, existing commitments and anything that should not be assumed.' }, { title: 'Choose a next step', body: 'Use the reply to decide whether a short discussion, an audit or a written scope would be useful.' }],
    related: ['/services/', '/packages/', '/free-digital-audit/', '/about-us/'],
  }),
  makeCorePage({
    path: '/free-digital-audit/', template: 'AuditLandingPage', title: 'Free Digital Audit', keyword: 'free digital audit', seoTitle: 'Free Digital Audit | Website and campaign review',
    description: 'Request a free digital audit to identify practical questions across your website, search visibility and campaigns. A focused review, no promised outcomes.',
    sub: 'A focused first look at your website and digital presence, designed to surface questions and practical opportunities for review.',
    answer: 'A free digital audit is an initial review of selected public-facing parts of a business website and digital presence. It can identify observations about clarity, discoverability, mobile usability and measurement questions. It is not a full technical inspection, a legal review or a guarantee of rankings, leads or revenue; its scope should be confirmed before the review.',
    lens: 'An audit is most useful when it answers a business question. Choose the pages, services or customer journey that matter and explain what the team hopes to understand.',
    steps: [{ title: 'Set the focus', body: 'Choose a site, priority service or conversion path and describe the question you need answered.' }, { title: 'Confirm the materials', body: 'Share the public URL and any context that helps explain the audience or desired action.' }, { title: 'Review observations', body: 'Separate visible findings from items that need account access, technical tools or owner confirmation.' }, { title: 'Prioritise next steps', body: 'Discuss which observations are relevant, what requires deeper checking and what can wait.' }],
    related: ['/contact-us/', '/services/', '/digital-marketing-agency-in-hyderabad/', '/website-development-company-in-hyderabad/'],
  }),
  makeCorePage({
    path: '/portfolio/', template: 'PortfolioPage', title: 'Websitter Portfolio', keyword: 'Websitter portfolio', seoTitle: 'Websitter Portfolio | Selected digital work',
    description: 'Explore the Websitter portfolio approach to websites, campaigns and creative work. Client material is shared only when approved for publication.',
    sub: 'A considered portfolio should show the brief, the choices made and the work that can be shared with the owner’s approval.',
    answer: 'The Websitter portfolio is intended to present selected website, campaign and creative work with enough context to understand the brief and decisions. Client names, screenshots, outcomes and performance figures require explicit approval before publication. Where that approval is not available, project material should remain private rather than being presented as a public case study.',
    lens: 'A portfolio entry should explain what the work set out to do, which decisions shaped it and what can be responsibly shared. Visuals without context can overstate what a project achieved.',
    steps: [{ title: 'Confirm permission', body: 'Get written approval for client names, identity, screenshots, assets, figures and any quoted feedback.' }, { title: 'Describe the brief', body: 'Explain the original need and constraints without disclosing confidential customer or business information.' }, { title: 'Show the work', body: 'Use approved images and identify illustrative or concept material clearly.' }, { title: 'State the evidence', body: 'Include outcomes only when they are verified, attributable and approved for public use.' }],
    related: ['/about-us/', '/services/', '/digital-marketing-for-real-estate-in-hyderabad/', '/contact-us/'],
  }),
  makeCorePage({
    path: '/terms-and-conditions/', template: 'LegalPage', title: 'Websitter Terms and Conditions', keyword: 'Websitter terms and conditions', seoTitle: 'Terms and Conditions | Websitter',
    description: 'Read the Websitter terms and conditions draft covering website information, project scope, intellectual property and third-party services before publication.',
    sub: 'Draft terms for review. The final wording must reflect the actual contracting entity, project process and applicable legal requirements.',
    answer: 'These draft terms describe general topics that may apply when using the Websitter website or discussing a project, including information accuracy, proposals, scope, third-party platforms and intellectual property. They are not final legal advice. The business must confirm its contracting entity and practices, then have the document reviewed by a qualified Indian legal professional before publication.',
    lens: 'Terms should describe real business practices in plain language. This draft intentionally avoids asserting contract, refund or dispute rules that have not been confirmed by the owner.',
    steps: [{ title: 'Confirm the legal entity', body: 'Replace generic references with the correct registered or contracting name and service contact.' }, { title: 'Document proposal practice', body: 'Confirm how proposals, scope changes, approvals, payments and delivery are agreed.' }, { title: 'Check ownership and licences', body: 'Describe how project files, third-party materials and platform accounts are actually handled.' }, { title: 'Obtain legal review', body: 'Ask an India-qualified professional to check the final draft against current law and business practice.' }],
    related: ['/privacy-policy/', '/contact-us/', '/services/'],
  }),
];
