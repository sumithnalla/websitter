import { PageData, PageSection } from '../../../types/page';
import { makeDeliveryPage } from '../services/p1-services';

const taxHub: PageData = {
  path: '/tax-filing-services-in-hyderabad/', template: 'HubPage',
  seo: { title: 'Tax Filing Services in Hyderabad | Websitter', description: 'Explore GST and income tax return support. Confirm the provider, scope and current requirements with official guidance for each taxpayer before proceeding.', primaryKeyword: 'tax filing services in Hyderabad', secondaryKeywords: ['GST filing Hyderabad', 'income tax return filing'], ogImage: '/images/generated/og/ss.webp' },
  hero: { eyebrow: 'Business Solutions · Review draft', h1: 'Tax Filing Services in Hyderabad', sub: 'Understand the information and responsibilities that should be confirmed before discussing tax filing support.', ctaLabel: 'Ask about service scope' },
  answer: 'Tax filing services may involve organising information and supporting a taxpayer’s interaction with official systems, but requirements depend on the person or business and current rules. Confirm who performs the work, their qualifications, the engagement scope and source documents. Use official portals for current requirements and seek qualified advice for tax decisions.',
  sections: [
    { type: 'featureGrid', heading: 'Tax filing services in Hyderabad begin with qualified review', intro: 'This page is general service information, not tax advice. The taxpayer and the qualified professional responsible for the engagement should confirm each requirement.', items: [
      { title: 'Responsibility', body: 'Ask who prepares, reviews and submits information, and what professional role or authorisation they hold.' },
      { title: 'Scope', body: 'Confirm the return or registration task, period, records, review steps and items outside the agreed work.' },
      { title: 'Documents', body: 'Use a secure, agreed process to identify records and handle personal or business information.' },
      { title: 'Current rules', body: 'Check the official portal and ask a qualified professional about requirements for the specific case.' },
    ] },
    { type: 'processSteps', heading: 'Questions to resolve before sharing records', steps: [
      { title: 'Identify the taxpayer and task', body: 'Clarify the entity or person, tax type and period with the responsible professional.' },
      { title: 'Confirm the provider', body: 'Establish who will do the work and what qualifications or authorisation apply.' },
      { title: 'Agree handling and scope', body: 'Document records requested, secure transfer, review, fees and submission responsibility.' },
      { title: 'Verify before submission', body: 'Review the prepared information and confirm how corrections or official notices are handled.' },
    ] },
    { heading: 'Use the official source for current information', paragraphs: [
      'Tax rules, forms, portal workflows and applicable dates may change. A general website cannot determine which filing, registration or treatment applies to a particular person or business. Start with the official government portal and ask a qualified professional to interpret current requirements for the specific circumstances.',
      'Do not send credentials, identity documents or financial records through an unapproved channel. Agree how information is collected, who can access it, where it is stored and when it will be removed. The taxpayer should understand any authorisation needed before another person accesses an account or submits information.'
    ] },
    { heading: 'Explore the planned service pages', paragraphs: [
      'The pages below discuss GST registration and filing and income tax return support at a general service level. They do not set out eligibility rules, rates, deadlines or filing advice. Confirm the actual service provider and review all engagement details before relying on a service description.',
      'Websitter’s business-specific role in tax work requires owner confirmation. Until the responsible entity and qualified professional are confirmed, these pages remain review drafts and should not be read as a representation that a particular tax service is currently available.'
    ] },
  ],
  faqs: [
    { q: 'Does this page tell me which tax filing applies?', a: 'No. The right filing or registration depends on current law and a taxpayer’s specific facts. Use the official government portal for current instructions and ask a qualified professional to assess the case. Do not rely on a general service page to decide eligibility or treatment.' },
    { q: 'Who will prepare or submit a tax return?', a: 'Confirm the actual person responsible before sharing records. Ask about their qualifications or authorisation, which steps they perform, who reviews the information and who submits it. The written engagement should explain your own review and approval responsibilities clearly before you send documents.' },
    { q: 'How should financial documents be shared?', a: 'Agree on a secure transfer method and identify who can access the records, how long they are kept and how they are deleted. Do not send account passwords through ordinary messaging. Confirm any required authority before a professional accesses an official account or acts for you.' },
    { q: 'Can Websitter guarantee acceptance or a tax outcome?', a: 'No. Acceptance, liability, refunds or other outcomes depend on official systems, applicable rules and the taxpayer’s facts. A service description should state the work it covers and who is responsible. Ask a qualified professional about decisions that affect your filing.' },
    { q: 'Where can I check current forms and requirements?', a: 'Use the relevant official government portal linked on the GST or income tax service page and review current instructions there. Because workflows and rules can change, verify the relevant period and taxpayer category. Seek qualified assistance if a requirement is unclear.' },
  ],
  related: ['/services/', '/gst-registration-and-filing-services-in-hyderabad/', '/income-tax-return-filing-services-in-hyderabad/', '/domain-registration-services-in-india/'],
  images: [], updated: '2026-12-13',
};

function taxService(spec: { path: string; title: string; keyword: string; seoTitle: string; description: string; sub: string; answer: string; topic: string; sourceLabel: string; sourceUrl: string; related: string[] }): PageData {
  const sections: PageSection[] = [
    { heading: `${spec.keyword}: confirm the taxpayer and scope`, intro: spec.topic, paragraphs: [
      'Requirements depend on the taxpayer, the type of activity, the period and current rules. A public service page cannot establish eligibility, calculate liability or determine which form applies. Confirm those decisions with a qualified professional who has reviewed the relevant records and current official guidance.',
      'Before an engagement starts, ask who will prepare the information, who will review it, who has authority to submit it and what the taxpayer must approve. The written scope should list the specific task and any exclusions. Avoid relying on an informal message to define responsibility for a filing.'
    ] },
    { heading: 'Prepare records through an agreed process', paragraphs: [
      'The professional responsible for a case should provide a tailored document request. Records may contain identity, transaction or financial information, so use a secure transfer process and share only with the people who need access. Confirm how the records will be stored, retained, corrected or deleted when the engagement ends.',
      'Keep original records and review the information prepared on your behalf. Ask how discrepancies, missing details and corrections are handled. Do not share account passwords. If portal access, a digital signature or an authorisation is required, confirm the appropriate process through official instructions and the qualified professional.'
    ] },
    { type: 'processSteps', heading: 'A careful preparation and review path', steps: [
      { title: 'Confirm the current task', body: 'Identify the taxpayer, filing or registration purpose and relevant period with a qualified professional.' },
      { title: 'Collect approved records', body: 'Follow the case-specific request and transfer records through the agreed secure method.' },
      { title: 'Review the prepared information', body: 'Ask what has been included, what assumptions remain and what needs your correction or approval.' },
      { title: 'Confirm submission and follow-up', body: 'Agree who submits, how receipt is verified and who handles later notices or corrections.' },
    ] },
    { heading: 'Check the official instructions for the current workflow', paragraphs: [
      'The official portal explains its current account and submission steps, but a workflow page does not determine what is correct for an individual case. Verify the taxpayer, period and relevant process in the official material. If portal guidance and a general summary differ, rely on current official instructions and qualified advice.',
      'Keep a copy of the final reviewed submission and any official acknowledgement that is available. Ask what evidence of submission will be provided and where future notices should be monitored. The person or business remains responsible for understanding their obligations and approving information submitted on their behalf.',
      'Keep a dated note of the records reviewed, the questions still open and the official source material checked by the responsible professional. When an answer depends on a taxpayer-specific fact, confirm that fact instead of applying a general example. Recheck official instructions near the time the work is performed because forms and portal processes can change.'
    ], links: [{ label: spec.sourceLabel, href: spec.sourceUrl }] },
    { heading: 'Understand service limitations and review points', paragraphs: [
      'A service can assist with an agreed preparation or process task, but it cannot guarantee acceptance, a particular liability, a refund or a tax outcome. Those depend on facts, current rules and decisions by the relevant authority. Ask the provider to explain the boundaries of the work and when they will refer a question for specialist review.',
      'Websitter’s tax-related service scope and qualified provider require owner confirmation before publication. This page is a general draft and is not professional tax advice. Do not send records or make a filing decision based only on this website. Confirm the provider, engagement terms and current requirements first.'
    ] },
  ];
  return {
    path: spec.path, template: 'ServicePage',
    seo: { title: spec.seoTitle, description: spec.description, primaryKeyword: spec.keyword, secondaryKeywords: ['tax filing support Hyderabad', 'official tax portal'], ogImage: '/images/generated/og/ss.webp' },
    hero: { eyebrow: 'Business Solutions · Review draft', h1: spec.title, sub: spec.sub, ctaLabel: 'Confirm service scope' },
    answer: spec.answer, sections,
    faqs: [
      { q: `What does ${spec.title.toLowerCase()} involve?`, a: 'The correct process depends on the taxpayer’s circumstances, period and current requirements. A provider should explain the specific task, records requested, review steps, submission responsibility and exclusions in writing. Check current official instructions and obtain qualified advice before acting on your case.' },
      { q: 'Can this page determine eligibility or calculate an amount?', a: 'No. This general service page does not assess eligibility, calculate liability or determine which filing applies. Those decisions need current rules and case-specific facts. Ask a qualified professional to review the records and explain the basis for any recommendation for your situation.' },
      { q: 'Who is responsible for checking the prepared information?', a: 'Confirm who prepares, reviews and submits the information before engagement. The taxpayer should understand what they must verify and approve. Ask how the provider handles missing records, corrections, portal acknowledgement and later notices, and keep a copy of the final reviewed submission.' },
      { q: 'How do I protect my financial information?', a: 'Agree on a secure transfer process, access limits, storage period and deletion practice before sharing documents. Send only what the responsible professional requests. Do not disclose account passwords through ordinary messages, and confirm official authorisation procedures when account access is needed.' },
      { q: 'Where should I verify forms and portal steps?', a: 'Use the official government portal and current guidance linked on this page. Check the taxpayer type and relevant period because workflows can change. If instructions do not resolve a question about your situation, consult a qualified professional rather than relying on a general summary.' },
    ],
    related: spec.related, images: [], updated: '2026-12-13', legalReview: true,
  };
}

const taxServices = [
  taxService({
    path: '/gst-registration-and-filing-services-in-hyderabad/', title: 'GST Registration and Filing Services in Hyderabad', keyword: 'GST registration and filing services in Hyderabad', seoTitle: 'GST Registration and Filing Services in Hyderabad',
    description: 'Discuss GST filing with a qualified provider. Confirm taxpayer facts, records and portal steps through official guidance before sharing documents.',
    sub: 'General service information for a GST registration or filing discussion; confirm the provider and current requirements before sharing records.',
    answer: 'GST registration and filing services in Hyderabad may support a taxpayer with a defined registration or return task. The correct process depends on the taxpayer and current rules. Confirm the provider’s role, records, review and submission responsibility, then check official GST guidance. This page is a review draft, not tax advice.',
    topic: 'GST registration and return requirements depend on the taxpayer and current rules. Start by identifying the entity, activity and question to review with a qualified provider. Do not assume registration is required or that a particular return applies based on a general website description.',
    sourceLabel: 'Official GST registration user guide', sourceUrl: 'https://tutorial.gst.gov.in/userguide/registration/Apply_for_Registration_Normal_Taxpayer.htm',
    related: ['/tax-filing-services-in-hyderabad/', '/income-tax-return-filing-services-in-hyderabad/', '/domain-registration-services-in-india/', '/contact-us/'],
  }),
  taxService({
    path: '/income-tax-return-filing-services-in-hyderabad/', title: 'Income Tax Return Filing Services in Hyderabad', keyword: 'income tax return filing services in Hyderabad', seoTitle: 'Income Tax Return Filing Services in Hyderabad',
    description: 'Discuss income tax return filing with a qualified provider. Confirm the taxpayer, assessment period, records and current e-filing steps using official guidance.',
    sub: 'General information for a return-filing discussion. The appropriate form and treatment depend on the taxpayer’s records and current rules.',
    answer: 'Income tax return filing services in Hyderabad may help organise records and prepare a filing for review by the taxpayer. The applicable form and treatment depend on individual facts and current rules. Confirm who prepares and submits the return, check the official e-filing portal and seek qualified advice for case-specific decisions.',
    topic: 'Return filing depends on the taxpayer, income, records and current requirements. Identify the period and questions to review with a qualified provider, then ask for a tailored document list. A general page cannot establish which form, tax treatment or deduction applies to a particular person.',
    sourceLabel: 'Official Income Tax e-Filing portal', sourceUrl: 'https://www.incometax.gov.in/iec/foportal/',
    related: ['/tax-filing-services-in-hyderabad/', '/gst-registration-and-filing-services-in-hyderabad/', '/domain-registration-services-in-india/', '/contact-us/'],
  }),
];

export const businessP2: PageData[] = [
  makeDeliveryPage({
    path: '/domain-registration-services-in-india/', kind: 'crm', title: 'Domain Registration Services in India', keyword: 'domain registration services in India', seoTitle: 'Domain Registration Services in India',
    description: 'Choose and register a domain with clear account ownership, renewal access and contact details. Discuss setup and handoff responsibilities with Websitter.',
    sub: 'Set up a domain under the business’s control and understand how registration, renewal and DNS responsibilities are handled.',
    answer: 'Domain registration services in India can help a business select and register a domain and understand its account settings. Confirm the registrant, renewal contact, billing, DNS access and transfer process before purchase. Registration does not create trademark rights or guarantee that a name is legally available.',
    purpose: 'A domain is an address controlled through a registrar account. Choose a name that the business can maintain and that does not create an obvious conflict with another party’s rights. Check availability through an official registrar and consult an appropriate legal professional if a brand or trademark question arises.',
    planning: 'Confirm the legal registrant, administrative email, billing contact, renewal method and who can access the account. Use contact details the business will continue to control, enable suitable account security and document where recovery information is stored. Avoid registering a business domain only under a supplier’s personal account.',
    delivery: 'Setup can include registration assistance, DNS configuration and connection to a website or email provider when those tasks are in scope. DNS changes can affect website and email availability, so agree timing, current records, rollback and verification before making changes.',
    review: 'Check that the domain resolves as intended, the website certificate works and email records have not been disrupted. Confirm the renewal date and billing alerts in the registrar account. A successful registration is not legal clearance, and an available string may still raise a naming or rights issue.',
    ownership: 'The business should retain registrant status and administrator access, understand renewal costs and know how to transfer the domain. Record DNS settings and the provider responsible for each service. Ask for a handoff that includes account access instructions without exposing passwords in an unprotected document.',
    related: ['/services/', '/website-development-company-in-hyderabad/', '/web-hosting-services-in-hyderabad/', '/tax-filing-services-in-hyderabad/'],
  }),
  makeDeliveryPage({
    path: '/ai-chatbot-development-company-in-hyderabad/', kind: 'crm', title: 'AI Chatbot Development Company in Hyderabad', keyword: 'AI chatbot development company in Hyderabad', seoTitle: 'AI Chatbot Development Company in Hyderabad',
    description: 'Plan an AI chatbot around a defined user task, approved source material, privacy and human escalation. Discuss safeguards and maintenance with Websitter.',
    sub: 'Build a conversational helper for a bounded task, with clear limits, approved information and a reliable route to a person.',
    answer: 'An AI chatbot development company in Hyderabad can plan a conversational tool around a specific user task and approved information. Define limits, privacy, testing, escalation and content ownership before launch. Chatbots can produce inaccurate answers, so provide a human route and monitor the system after release.',
    purpose: 'Choose a task that is repetitive, bounded and supported by reliable information. Decide which questions the chatbot may answer, which it should refuse or escalate and how a user can reach a person. Do not design it to make legal, medical, financial or other high-impact decisions without qualified oversight.',
    planning: 'Prepare approved source material, a list of common user questions, safety boundaries and a reviewer who can correct answers. Decide what information the system may collect, how long it is stored and which suppliers process it. Do not upload confidential conversations or personal data until the owner has reviewed platform terms and privacy practices.',
    delivery: 'Test expected questions, ambiguous requests, unsupported facts, prompt manipulation and escalation paths. Make the system identify itself appropriately and avoid pretending to be a human. Define how information is updated when a policy, price or service changes, and do not allow generated answers to publish themselves without review.',
    review: 'Review answer accuracy, refusal behaviour, privacy handling, accessibility and whether users can reach the right human. Track unresolved questions and complaints, not only conversation count. A chatbot that completes a conversation has not necessarily solved the user’s problem, so use representative review and feedback.',
    ownership: 'Document model or platform access, source data, logs, retention, security settings, monitoring and update responsibilities. Confirm who can suspend the chatbot if it begins providing unsafe or incorrect answers. The business should understand recurring service costs and the exit process for data and configuration.',
    related: ['/services/', '/custom-crm-development-company-in-hyderabad/', '/business-automation-services-in-hyderabad/', '/digital-growth-partnership/'],
  }),
  taxHub,
  ...taxServices,
];
