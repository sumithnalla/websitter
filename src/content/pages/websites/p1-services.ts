import { PageData, PageSection } from '../../../types/page';

export type WebsiteSpec = {
  path: string; title: string; keyword: string; seoTitle: string; description: string;
  sub: string; answer: string; need: string; experience: string; structure: string;
  build: string; ownership: string; related: string[];
};

export function makeWebsitePage(spec: WebsiteSpec): PageData {
  const sections: PageSection[] = [
    { type: 'featureGrid', heading: `${spec.keyword}: begin with the visitor and the task`, intro: spec.need, paragraphs: [
      'A website brief is more useful when it describes who will use the site, what they need to understand and which action should be easy to take. List the questions visitors bring, the information the business can provide and any constraints around content, timing or existing systems. This gives design and development a shared purpose.',
      'Separate required features from preferences. A requested animation, account system or integration can affect accessibility, maintenance and cost. Discuss why it is needed, which user problem it addresses and what a simpler alternative might be. Record decisions so that the scope reflects the agreed need instead of an expanding collection of ideas.'
    ], items: [
      { title: 'Content', body: 'Confirm page purpose, source material, responsibility for copy and how factual details will be approved.' },
      { title: 'Experience', body: 'Map how a visitor arrives, finds information, understands options and completes the intended action.' },
      { title: 'Technology', body: 'Identify platforms, integrations, ownership and maintenance requirements before committing to implementation.' },
      { title: 'Quality', body: 'Agree how responsive behaviour, accessibility, forms, links and key page states will be reviewed.' },
    ] },
    { heading: 'Design the experience around real use', paragraphs: [
      spec.experience,
      'Structure content so visitors can scan headings and locate details without needing to understand internal business terminology. Use clear labels, readable type, sufficient contrast and visible keyboard focus. Images should have meaningful alternative text when they carry information, or empty alt text when they are purely decorative. A design review should include narrow screens as well as large displays.',
      'Avoid placing important information only in a graphic, hover state or animation. Provide labels and instructions for form fields, describe errors in text and make the next action understandable. If an interaction changes content, confirm that the change is available to keyboard and assistive-technology users.'
    ] },
    { type: 'processSteps', heading: 'Move from brief to a reviewable website', steps: [
      { title: 'Plan the structure', body: 'Agree the audience, page list, content responsibilities, functional requirements and known dependencies.' },
      { title: 'Review the design direction', body: 'Check representative page layouts and responsive behaviour before detailed implementation.' },
      { title: 'Build and integrate', body: 'Develop the agreed components and connect only the systems included in the written scope.' },
      { title: 'Test and hand over', body: 'Review links, forms, accessibility, devices, ownership and support before launch.' },
    ], paragraphs: [
      spec.structure,
      'Use review checkpoints that make it possible to catch a misunderstanding early. Ask the people who own the content and business process to review the right details, not only visual appearance. Changes after approval may affect timing or scope; document them so the team can make a clear decision before continuing.'
    ] },
    { type: 'mockupShowcase', heading: 'Build for clarity, accessibility and maintenance', paragraphs: [
      spec.build,
      'A website should be checked in the states visitors actually encounter: navigation open and closed, forms with errors and success messages, empty or unavailable content and long text at mobile widths. Use semantic structure, descriptive link text and predictable interactions. Test keyboard operation and reduced-motion preferences as part of ordinary quality review.',
      'Technical choices should fit the business’s staff, content workflow and maintenance capacity. Explain who updates information, how backups or hosting are managed and what access the business retains. Avoid adding a tool or integration until its owner, purpose and ongoing cost are understood.'
    ] },
    { heading: 'Content and search readiness belong in the project', paragraphs: [
      'Useful page content should reflect what the business can verify and what visitors need to know. Confirm service descriptions, locations, pricing language, policies and contact details with the owner before publication. When information is not settled, identify the decision needed rather than making a plausible guess that could mislead a customer.',
      'Search readiness includes clear page titles, headings, canonical URLs, internal links and crawlable content. Structured data should describe information that people can see on the page. Search engines decide how to display pages and features, so no build can promise a particular rank, snippet or amount of organic traffic.'
    ] },
    { heading: 'Make ownership and the handoff explicit', paragraphs: [
      spec.ownership,
      'Before launch, confirm the domain registrar, hosting, analytics, form delivery, software subscriptions and administrative accounts. A business should know how to access the tools it pays for and who is responsible for renewals or changes. Document any licences for fonts, plugins, photographs or other third-party materials.',
      'A useful handoff covers the final files, administrator access, content update process, known limitations and where to ask for support. If ongoing maintenance is available, specify its scope separately. The site owner should be able to understand what was delivered and what work remains their responsibility.'
    ] },
  ];
  return {
    path: spec.path, template: 'ServicePage',
    seo: { title: spec.seoTitle, description: spec.description, primaryKeyword: spec.keyword, secondaryKeywords: [spec.title, 'website services Hyderabad', 'web design'], ogImage: '/images/generated/og/ss.webp' },
    hero: { eyebrow: 'Website Services · Hyderabad', h1: spec.title, sub: spec.sub, ctaLabel: 'Discuss a website project' },
    answer: spec.answer, sections,
    faqs: [
      { q: `What is included in ${spec.title.toLowerCase()}?`, a: 'The exact scope depends on the brief. A proposal should list the planning, design or development deliverables, page count, content responsibilities, integrations, testing and handoff. Confirm whether hosting, licences, photography, copywriting and ongoing support are included or separate before approving the project.' },
      { q: 'Will the website work on mobile and with a keyboard?', a: 'Responsive and keyboard checks should be part of the review, alongside readable content, focus visibility, form labels, contrast and reduced motion. Ask which devices and browsers are included in testing. Accessibility is an ongoing quality concern and should not be described as a one-time certificate or guarantee.' },
      { q: 'Can a website project guarantee search rankings or enquiries?', a: 'No. A build can support clear information, crawlable pages and working enquiry paths, but rankings and customer response depend on many factors outside the build. Agree which technical checks are included and how the team will verify forms and pages without promising traffic or sales.' },
      { q: 'Who owns the domain, hosting and website files?', a: 'Confirm ownership and administrator access in writing before work starts. The business should know which accounts it pays for, who controls renewals and where final files and credentials will be handed over. Third-party themes, plugins, fonts and services may have their own licence or subscription terms.' },
      { q: 'What content should be ready before development?', a: 'Prepare approved service information, contact details, policies, brand material and any required product or location facts. Name the person responsible for review. If content is incomplete, list the missing decisions and agree whether placeholder material can be used safely during private review.' },
    ],
    related: spec.related, images: [], updated: '2026-12-13',
  };
}

const websiteDevelopmentHub: PageData = {
  path: '/website-development-company-in-hyderabad/', template: 'HubPage',
  seo: { title: 'Website Development Company in Hyderabad', description: 'Plan website design and development in Hyderabad with clear requirements, content, accessibility checks and ownership. Explore service options with Websitter.', primaryKeyword: 'website development company in Hyderabad', secondaryKeywords: ['web design Hyderabad', 'website services'], ogImage: '/images/generated/og/ss.webp' },
  hero: { eyebrow: 'Website Services · Hyderabad', h1: 'Website Development Company in Hyderabad', sub: 'Plan a useful digital experience around your audience, content, functionality and the people who will maintain it.', ctaLabel: 'Discuss a website project' },
  answer: 'A website development company in Hyderabad can help a business plan, design and build its website around visitor needs and operational requirements. Confirm page structure, content, integrations, accessibility and ownership before implementation. Review mobile behaviour, forms and handoff responsibilities before launch; a website cannot guarantee search rankings or sales.',
  sections: [
    { type: 'featureGrid', heading: 'Website development company in Hyderabad: start with the visitor', intro: 'The right website scope depends on what people need to understand or do, as well as what the business can maintain after launch.', items: [
      { title: 'Business websites', body: 'Organise service information, company details and contact paths so a visitor can evaluate the offer and decide what to do next.' },
      { title: 'Online stores', body: 'Plan product discovery, product information, checkout, fulfilment and customer support as connected parts of a store.' },
      { title: 'Landing pages', body: 'Connect one audience and offer with a focused destination that answers questions and supports a clear next action.' },
      { title: 'Custom functionality', body: 'Explore tailored development when a documented user or operational need is not met by a simpler platform option.' },
    ] },
    { type: 'processSteps', heading: 'A clear route from brief to handoff', steps: [
      { title: 'Understand the need', body: 'Identify the audience, task, required information and existing systems.' },
      { title: 'Agree the structure', body: 'Define pages, content owners, interactions, approvals and dependencies.' },
      { title: 'Design and build', body: 'Review representative layouts and implement the agreed functionality.' },
      { title: 'Test and transfer', body: 'Check access, forms, links, mobile use, accessibility and maintenance responsibilities.' },
    ] },
    { heading: 'Choose technology to fit the work', paragraphs: [
      'A platform should fit the team’s content workflow, technical requirements, budget and maintenance capacity. A standard content system may suit a site with regular editorial updates. An online store may need product, payment and fulfilment features. Custom development may be appropriate for a specific workflow, but it requires clear ownership and ongoing care.',
      'List integrations and account dependencies before selecting a build approach. Confirm who owns the domain, hosting, analytics, forms and any external services. Consider how information will move between systems and what happens if an integration is unavailable. These questions are part of the scope because they affect testing and support.'
    ] },
    { heading: 'Make quality review part of the project', paragraphs: [
      'Review responsive behaviour, keyboard access, visible focus, contrast, readable type, image descriptions and form feedback. Test important user journeys in more than one browser and include error or empty states. Accessibility and quality are ongoing responsibilities; no brief visual review can establish that every user or condition is covered.',
      'Content should be accurate, approved and structured for visitors. Confirm business details, service areas, prices and policies with the owner. A search-friendly foundation can include distinct page titles, clear headings, internal links and crawlable content, but no website build can promise a search result or a particular amount of traffic.'
    ] },
    { heading: 'Explore website development services', paragraphs: [
      'Use the child service pages to consider design, general development, e-commerce, custom builds and focused landing pages. Each has different content and operating needs. If the right approach is unclear, begin with the user need and compare a simpler configuration against a tailored implementation before deciding.',
      'Ask for a written scope that states deliverables, client inputs, exclusions, timing dependencies, testing and handoff. Confirm how changes are approved and whether hosting, licences, copy, photography and maintenance are part of the proposal. This makes the work easier to review and the eventual handoff easier to own.'
    ] },
  ],
  faqs: [
    { q: 'What type of website should my business build?', a: 'Choose based on what visitors need to do and what the business can maintain. A service site, online store, campaign landing page and custom application have different needs. Map the audience, information and workflow first, then compare platform options and ongoing responsibilities.' },
    { q: 'Does website development include design and content?', a: 'It depends on the written scope. Confirm whether discovery, copywriting, visual design, development, photography, accessibility review, testing and content entry are included in your project. Name the person who supplies and approves factual details, and identify any third-party work or licences separately.' },
    { q: 'How can I make sure the site is accessible?', a: 'Include accessible structure, keyboard operation, visible focus, readable contrast, form labels and reduced motion in design and testing. Ask what checks are included and which pages or states are reviewed. Accessibility should be maintained as content and features change rather than treated as a single launch task.' },
    { q: 'Who owns the website after launch?', a: 'Confirm control of the domain, hosting, source files, administrator accounts and paid subscriptions before work begins. Agree how credentials and documentation are transferred, who handles renewals and what maintenance is available. The business should understand which responsibilities remain with its team.' },
    { q: 'Can a new website guarantee more sales?', a: 'No. A website can present information and support a customer journey, but sales depend on the offer, audience, market, operations and other factors. Define what the build includes and how important paths will be checked, without treating a technical launch as a guaranteed commercial outcome.' },
  ],
  related: ['/services/', '/website-designing-company-in-hyderabad/', '/web-development-company-in-hyderabad/', '/packages/website-development-packages/'],
  images: [], updated: '2026-12-13',
};

export const websiteP1: PageData[] = [
  websiteDevelopmentHub,
  makeWebsitePage({
    path: '/website-designing-company-in-hyderabad/', title: 'Website Designing Company in Hyderabad', keyword: 'website designing company in Hyderabad', seoTitle: 'Website Designing Company in Hyderabad',
    description: 'Plan a business website with clear content, responsive page layouts and accessible interactions. Discuss design scope, review steps and handoff with Websitter.',
    sub: 'Design a website that helps visitors understand the business, find the right information and take a clear next step.',
    answer: 'A website designing company in Hyderabad can help plan page structure, visual direction and visitor interactions for a business site. Begin with audience needs, approved content and required actions. Review responsive layouts, accessibility and ownership before launch; design work cannot guarantee search ranking or customer enquiries.',
    need: 'Design work should connect a business goal with a visitor’s task. Decide whether the site needs to explain a service, present products, support a campaign or make contact information easier to find. Collect current content and identify which facts need approval so that visual choices are based on an accurate brief.',
    experience: 'A considered design gives each page a clear hierarchy and helps the visitor distinguish primary information from supporting detail. Navigation labels should describe where they lead. Repeated patterns can make a site easier to learn, while page-specific content should still address the questions relevant to that part of the journey.',
    structure: 'Plan the information architecture before polishing individual screens. Identify core pages, parent and related pages, calls to action and the content needed for each. If a page has no distinct visitor need, reconsider whether it belongs in the structure. A smaller, well-organised site can be easier to maintain than a large set of similar pages.',
    build: 'Design handoff should include the decisions needed to implement layouts accurately: type styles, spacing, responsive behaviour, interaction states and approved assets. Discuss how the design will adapt when content is longer than the example. A layout is not complete if it only works with short sample text or one screen width.',
    ownership: 'Design files, brand assets and font licences should be accounted for in the project handoff. Confirm who can access working files and who can make future content or design changes. If the site uses a design system, document the shared elements so a future team can extend them consistently.',
    related: ['/website-development-company-in-hyderabad/', '/web-development-company-in-hyderabad/', '/landing-page-design-company-in-hyderabad/', '/packages/website-development-packages/'],
  }),
  makeWebsitePage({
    path: '/web-development-company-in-hyderabad/', title: 'Web Development Company in Hyderabad', keyword: 'web development company in Hyderabad', seoTitle: 'Web Development Company in Hyderabad',
    description: 'Plan web development around clear requirements, content, integrations and testing. Discuss a maintainable website scope and ownership with Websitter.',
    sub: 'Turn an approved website plan into a responsive, maintainable experience with clear requirements and a considered handoff.',
    answer: 'A web development company in Hyderabad can build or improve a business website from an agreed brief. Define content, page structure, integrations, accessibility and maintenance needs before development. Test core journeys and confirm account ownership and support responsibilities at handoff; technology alone cannot guarantee business results.',
    need: 'Development planning translates a business need into behaviours, content and technical requirements. Describe what a visitor must be able to do, which information the business needs to maintain and what systems already exist. Separate essential functionality from ideas that can be considered later so the first scope stays reviewable.',
    experience: 'A functional requirement should include the expected result and how it will be checked. For example, specify which fields a form needs, where a successful submission goes and how an error is communicated. Include keyboard use, mobile layout and empty or unavailable states in the acceptance review, not only the most common happy path.',
    structure: 'Choose a technical approach that fits the size and maintenance needs of the site. Consider who will update content, what integrations are required, how access is managed and whether an existing platform can support the requirement. A custom build can add flexibility, but it also brings responsibilities for upkeep and documentation.',
    build: 'Implementation should follow approved requirements and use checkpoints for representative pages and interactions. Keep code, content and configuration organised so that the handoff is understandable. Before launch, review links, forms, responsive behaviour, accessibility, error handling and any integrations included in the scope.',
    ownership: 'Agree who owns the source code, repository, hosting, domain, deployment settings and third-party services. Record what is transferred and what requires a subscription or external administrator. A maintainable handoff explains how to update the site, where to report an issue and which responsibilities remain with the business.',
    related: ['/website-development-company-in-hyderabad/', '/custom-web-development-company-in-hyderabad/', '/website-designing-company-in-hyderabad/', '/packages/website-development-packages/'],
  }),
  makeWebsitePage({
    path: '/e-commerce-website-development-company-in-hyderabad/', title: 'E-commerce Website Development Company in Hyderabad', keyword: 'e-commerce website development company in Hyderabad', seoTitle: 'E-commerce Website Development in Hyderabad',
    description: 'Plan an e-commerce store around product information, checkout, fulfilment and customer support. Discuss integrations, scope and store ownership with Websitter.',
    sub: 'Plan a useful online store experience from product discovery through checkout, fulfilment information and customer support.',
    answer: 'An e-commerce website development company in Hyderabad can help plan an online store’s structure, product pages, checkout and integrations. Confirm catalogue content, payment and fulfilment requirements, policies and account ownership early. Test purchase journeys and operational handoffs before launch; a store build cannot guarantee sales.',
    need: 'An online store combines a customer-facing experience with business operations. Map how products are described, how stock or availability is maintained, which payment methods are supported and how orders are fulfilled. Ask who owns each part of that process; a technically working checkout still needs accurate product data and dependable order handling.',
    experience: 'Product pages should help a shopper evaluate the item with accurate descriptions, images, variants, availability and delivery information. Explain any conditions that affect price or fulfilment before a customer reaches the final step. Keep cart and checkout controls understandable, and provide clear confirmation after an order is submitted.',
    structure: 'Choose a commerce platform and integrations based on catalogue size, internal skills, payment needs and fulfilment workflow. Confirm whether inventory, shipping, tax calculation, email notifications or customer accounts need to connect to another system. Each integration introduces its own access, testing and support responsibilities, so include those in scope.',
    build: 'Test the full purchase journey with safe test settings before launch. Review product variants, cart updates, payment responses, order notifications, cancellation or refund handling and mobile usability. The business should confirm real policies and transaction settings. Do not accept live payments until the responsible owner has checked the operational and legal requirements.',
    ownership: 'Confirm which account owns the store, domain, payment gateway, product data and customer communications. Restrict access to people who need it and understand how customer information is handled and retained. Document who manages platform subscriptions, order processing, fulfilment and updates after the development work ends.',
    related: ['/website-development-company-in-hyderabad/', '/web-development-company-in-hyderabad/', '/custom-web-development-company-in-hyderabad/', '/packages/website-development-packages/'],
  }),
  makeWebsitePage({
    path: '/custom-web-development-company-in-hyderabad/', title: 'Custom Web Development Company in Hyderabad', keyword: 'custom web development company in Hyderabad', seoTitle: 'Custom Web Development Company in Hyderabad',
    description: 'Scope custom web development around a defined user need, integrations and maintenance plan. Compare a tailored build with simpler options before starting.',
    sub: 'Build tailored website functionality when a clear user or operational need cannot be met well by a simpler approach.',
    answer: 'A custom web development company in Hyderabad can build tailored website functionality around an agreed business requirement. First compare existing platform options, define user journeys and identify integrations, security and maintenance responsibilities. Custom software adds ongoing ownership needs and should be scoped against a clear problem rather than novelty.',
    need: 'Custom development is worth considering when a requirement is specific, important and not well served by available tools. Describe the current workaround, who uses it, where it fails and what a successful workflow would look like. Compare configuration, a standard platform and custom code before deciding which carries the right long-term cost.',
    experience: 'Map user roles and permissions before designing screens. Different people may need different access to create, review, approve or view information. Specify the key tasks each role performs, what happens when information is missing and how an error should be corrected. This detail helps a tailored interface serve a real workflow.',
    structure: 'Integrations should be selected for a defined purpose and reviewed for data ownership, reliability and access. Identify which system is authoritative for each data item, how failures are surfaced and who can resolve them. Custom functionality should not copy sensitive information into another place without a documented reason and suitable controls.',
    build: 'Develop in reviewable increments and validate each central workflow with the people who will use it. Confirm expected behaviour, permission boundaries, error cases, performance needs and support plans. Avoid building speculative features before a user need is confirmed; each additional behaviour expands testing and future maintenance.',
    ownership: 'The handoff should include source access, deployment instructions, configuration notes, dependencies and known limitations. Agree how security updates, backups, monitoring and incident response will be handled. Custom software is not finished operationally when the code is delivered; someone must be responsible for keeping its dependencies and access current.',
    related: ['/website-development-company-in-hyderabad/', '/web-development-company-in-hyderabad/', '/e-commerce-website-development-company-in-hyderabad/', '/packages/website-development-packages/'],
  }),
  makeWebsitePage({
    path: '/landing-page-design-company-in-hyderabad/', title: 'Landing Page Design Company in Hyderabad', keyword: 'landing page design company in Hyderabad', seoTitle: 'Landing Page Design Company in Hyderabad',
    description: 'Design landing pages that connect a specific offer with clear information, a focused action and reliable measurement. Plan page scope with Websitter.',
    sub: 'Give one audience and one offer a focused destination with enough information to make an informed next-step decision.',
    answer: 'A landing page design company in Hyderabad can create a focused page for a defined offer or audience. Align the message, evidence, page content and action with the source that brings visitors there. Test the form and mobile layout before launch, and avoid promising conversion gains without evidence.',
    need: 'A landing page works best when the visitor arrives with a clear reason to consider the offer. Identify the source message, audience, service, eligibility or location details and action. If the page must serve several unrelated audiences, consider whether separate content or a broader site structure would make the decision easier.',
    experience: 'Present the information a visitor needs in a logical order: what the offer is, who it is for, how it works, what conditions apply and what happens next. Use evidence only when it is approved and relevant. A form should request necessary information, explain required fields and provide a clear success or error response.',
    structure: 'The page should connect with its source. An advertisement, email or social post should set an expectation that the landing page then fulfils. Keep the headline, description and action consistent, while including enough context for someone who is still evaluating the decision. Avoid hiding essential conditions below a vague call to action.',
    build: 'Review the page at mobile widths, verify all links and submit the form using a safe test. Confirm where the submission is sent, who responds and whether the source page is recorded as intended. If analytics are used, test the success event and ensure the page still works when a tracking script is unavailable.',
    ownership: 'Agree who can edit the offer, price, availability and campaign links after launch. A focused page may need frequent updates, so document how copy and form settings can be changed safely. Confirm whether the page remains part of the main site, who maintains its redirects and how it should be handled when an offer ends.',
    related: ['/website-development-company-in-hyderabad/', '/website-designing-company-in-hyderabad/', '/google-ads-agency-in-hyderabad/', '/packages/website-and-ads-packages/'],
  }),
];
