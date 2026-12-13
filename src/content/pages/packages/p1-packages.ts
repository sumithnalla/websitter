import { PageData, PageSection } from '../../../types/page';

export type PackageSpec = { path: string; title: string; keyword: string; seoTitle: string; description: string; sub: string; answer: string; fit: string; scope: string; costs: string; handoff: string; related: string[] };

export function packagePage(spec: PackageSpec): PageData {
  const sections: PageSection[] = [
    { type: 'featureGrid', heading: `${spec.keyword}: confirm the work before comparing`, intro: spec.fit, paragraphs: [
      'A package is a starting scope that makes a common set of tasks easier to discuss. It is not a substitute for understanding the business, the audience and the condition of existing material. Read each deliverable and ask how it connects to the need. If an item is not clear, request a written explanation before deciding.',
      'Confirm what the business must supply, which decisions require approval and what happens when an input is delayed. A package may need adjustment for a particular product catalogue, account setup, platform or content workflow. Any change should be reflected in the final scope so that timing, responsibility and cost remain understandable.'
    ], items: [
      { title: 'Included work', body: 'List the planning, setup, production, testing and review items the written offer actually covers.' },
      { title: 'Client inputs', body: 'Identify who supplies content, access, approvals, brand files and operational information.' },
      { title: 'Separate costs', body: 'Check media spend, software, hosting, licences, taxes and third-party charges independently.' },
      { title: 'Ownership', body: 'Confirm account access, source files, billing control and the final handoff.' },
    ] },
    { heading: 'Match the package to the real business need', paragraphs: [
      spec.scope,
      'Before accepting a package, describe the desired outcome in terms the team can review. A marketing package might support a focused test, but it cannot guarantee the response. A website package can define design and implementation work, but it cannot ensure a customer will buy. Match the agreed deliverables to what the project can control.',
      'Consider whether the business has the people and processes to use the deliverables. A campaign needs someone to respond to enquiries. A website needs an owner for updates, renewals and maintenance. If those responsibilities are not ready, include preparation or training in the plan rather than assuming they will happen automatically.'
    ] },
    { type: 'processSteps', heading: 'Review, approve and keep a clear record', steps: [
      { title: 'Read the scope', body: 'Check the deliverables, exclusions, assumptions and number of review points.' },
      { title: 'Confirm dependencies', body: 'Identify business inputs, account access, approvals and third-party services.' },
      { title: 'Agree changes', body: 'Document additions or substitutions with any effect on time and cost.' },
      { title: 'Plan the handoff', body: 'Set account ownership, files, reporting and ongoing responsibilities.' },
    ], paragraphs: [
      'Keep a written record of the version being approved, the responsible contact and any conditions that remain open. This helps the team check work against the right scope and prevents different people from relying on different package descriptions.',
      'Ask what evidence will be reviewed and how frequently. A useful report explains the activities completed, observations, measurement limits and decisions needed. Do not treat clicks, drafts, page views or exported files as proof of a guaranteed business result.'
    ] },
    { heading: 'Understand costs, access and ongoing responsibility', paragraphs: [
      spec.costs,
      'A service fee may not include platform spend, subscriptions, hosting, domain renewals, production or external licences. Ask who pays each cost, which account receives the charge and who can approve a change. Avoid giving a supplier unrestricted authority to increase spend without an agreed approval path.',
      'The business should retain suitable access to its website, advertising, analytics and other working accounts. Confirm what source files, configuration and documentation will be delivered. If the offer includes continuing support, clarify the period, response expectations and tasks covered.'
    ] },
    { heading: 'Choose the next step with the assumptions visible', paragraphs: [
      spec.handoff,
      'If a package is close to the need, ask for a fit check and a revised written scope. Compare deliverables and exclusions rather than relying on the label alone. If the budget or internal capacity is not ready, decide which prerequisite would make the work easier to evaluate later.',
      'These package pages do not publish unconfirmed prices or promise outcomes. The appropriate commitment depends on the final scope, business inputs and any external costs. Discuss the assumptions and confirm them before approving work.'
    ] },
  ];
  return {
    path: spec.path, template: 'PackagePage',
    seo: { title: spec.seoTitle, description: spec.description, primaryKeyword: spec.keyword, secondaryKeywords: [spec.title, 'Websitter package', 'project scope'], ogImage: '/images/generated/og/ss.webp' },
    hero: { eyebrow: 'Packages · Websitter', h1: spec.title, sub: spec.sub, ctaLabel: 'Discuss package fit' },
    answer: spec.answer, sections,
    faqs: [
      { q: `What does the ${spec.title.toLowerCase()} package include?`, a: 'The written scope is the source of truth. It should list deliverables, review points, client inputs, exclusions and handoff items. Ask whether taxes, platform spend, hosting, licences, creative production or ongoing support are separate. Do not rely on a package name to infer what is included.' },
      { q: 'Can this package be adjusted?', a: 'Discuss the business need and request any agreed changes in writing. The revised scope should state which items are added, removed or substituted and whether timing or cost changes. This keeps expectations clear and makes it easier to compare the adjusted offer with other options.' },
      { q: 'Does the package guarantee leads, rankings or revenue?', a: 'No. A defined package can commit to specified work, but customer response and commercial results depend on market, offer, audience, operations and other factors. Ask how completed work will be checked and which evidence can inform later choices without treating uncertain outcomes as guaranteed.' },
      { q: 'Are advertising and third-party costs included?', a: 'Check each cost in the written proposal. Platform media spend, subscriptions, domains, hosting, licences and external production may be separate from service fees. Confirm who pays them, which account is billed and who approves changes before committing to the final scope.' },
      { q: 'Who owns the accounts and finished work?', a: 'Confirm control of the relevant website, advertising and analytics accounts, along with the files included at handoff. Agree administrator access, billing responsibilities, usage rights and any third-party licence conditions. The business should know how to access and maintain the work after the project.' },
    ],
    related: spec.related, images: [], updated: '2026-12-13',
  };
}

export const packageP1: PageData[] = [
  packagePage({
    path: '/packages/meta-ads-packages/', title: 'Meta Ads Packages', keyword: 'Meta Ads packages', seoTitle: 'Meta Ads Packages | Websitter',
    description: 'Review Meta Ads packages by campaign scope, creative inputs, account access and measurement. Confirm media spend and service fees separately with Websitter.',
    sub: 'Compare the planning, setup and review work a Meta advertising engagement may require before confirming its final scope.',
    answer: 'Meta Ads packages group common planning and campaign tasks for discussion. Before choosing one, check which Facebook or Instagram placements, creative work, reviews and reporting are included. Confirm account ownership and media spend separately from service fees; no package can guarantee a lead count or return.',
    fit: 'A Meta advertising package should fit the offer, intended audience, creative capacity and enquiry process. Check whether the business has approved visual material, a useful destination and someone ready to respond to contacts. If any of these are missing, include that preparation in the scope or resolve it first.',
    scope: 'Review whether the package includes campaign planning, account setup, copy, creative coordination, placement variations, testing and reporting. Confirm who produces assets, which formats are included and how many review rounds are planned. The business remains responsible for factual claims, account authority and approval of the final message.',
    costs: 'Separate management and production charges from the platform’s media spend. Ask how the advertising account is billed, who controls its payment method and what approval is needed before budgets change. Also identify subscriptions, external creative or landing page work that may not be included in the package.',
    handoff: 'Before approval, make sure the selected package supports a clear business question and that the destination, account access and response process are ready. If a different creative or audience scope is needed, ask for it to be listed explicitly instead of assuming the standard package covers every variation.',
    related: ['/packages/', '/meta-ads-agency-in-hyderabad/', '/google-ads-agency-in-hyderabad/', '/best-lead-generation-company-in-hyderabad/'],
  }),
  packagePage({
    path: '/packages/website-development-packages/', title: 'Website Development Packages', keyword: 'website development packages', seoTitle: 'Website Development Packages | Websitter',
    description: 'Compare website development packages by page scope, content, functionality, testing and ownership. Confirm hosting, licences and support before approval.',
    sub: 'Understand the pages, design, functionality and handoff in a website scope before choosing a package.',
    answer: 'Website development packages group common website tasks into a starting scope. Review page count, design, content responsibilities, functionality, integrations, testing and handoff before choosing. Confirm hosting, licences and maintenance separately, and make sure the package fits the people who will update the site.',
    fit: 'A website package should be considered against the pages visitors need, the information the business can approve and the functions it can maintain. A simple service site, an online store and a custom workflow have different requirements. Choose a starting scope that fits the actual content and operating model.',
    scope: 'Check whether discovery, page planning, visual design, development, content entry, forms, mobile review, accessibility checks and launch support are included. Identify the number of revisions and what happens if the agreed page list changes. Confirm who supplies text, images, policies and product details.',
    costs: 'Ask about domain, hosting, email, fonts, plugins, themes, payment services and any recurring platform costs. Confirm which accounts the business owns and who pays the provider directly. Ongoing maintenance, content updates and new features may be separate from the initial build.',
    handoff: 'Before choosing a package, verify that the business can review content, supply required access and assign someone to manage the site after launch. List any integration or compliance question that needs expert input. A package should not imply that those responsibilities are included unless the scope says so.',
    related: ['/packages/', '/website-development-company-in-hyderabad/', '/website-designing-company-in-hyderabad/', '/e-commerce-website-development-company-in-hyderabad/'],
  }),
  packagePage({
    path: '/packages/website-and-ads-packages/', title: 'Website and Advertising Packages', keyword: 'website and advertising packages', seoTitle: 'Website and Advertising Packages | Websitter',
    description: 'Plan website and advertising packages as connected work, with clear landing page scope, campaign inputs, separate media spend and agreed measurement.',
    sub: 'Connect a campaign message with a useful website destination and a clear plan for enquiries, measurement and follow-up.',
    answer: 'Website and advertising packages combine a defined website or landing page scope with selected campaign work. Confirm the audience, offer, page deliverables, account access and measurement action. Keep media spend separate, agree who responds to enquiries and avoid expecting a package to guarantee sales.',
    fit: 'Connected work can reduce gaps between a campaign promise and the page where a visitor evaluates it. Start by choosing one offer, audience and action. Confirm that the business has approved the message, can respond to enquiries and can supply the content and access each part of the scope requires.',
    scope: 'Check which website pages, design and development tasks are included, then review the advertising setup, creative, targeting and reporting separately. State whether copy, photography, analytics repair, form integration or ongoing changes are part of the offer. A combined label should not hide separate workstreams or dependencies.',
    costs: 'The website fee, campaign management, media budget, subscriptions and third-party services may be billed differently. Confirm who owns the ad account, domain and analytics property and who approves each cost. Make sure a budget change cannot happen without the business’s agreed approval.',
    handoff: 'Before approval, ask how the page and campaign will be reviewed together, how a form submission is tested and who follows up. Set a review date and decide what observations would make the work useful to continue. If the page or offer is not ready, resolve that dependency rather than using spend to compensate.',
    related: ['/packages/', '/landing-page-design-company-in-hyderabad/', '/google-ads-agency-in-hyderabad/', '/meta-ads-agency-in-hyderabad/'],
  }),
];
