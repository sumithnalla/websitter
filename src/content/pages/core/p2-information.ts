import { PageData, PageSection } from '../../../types/page';
import { routeManifest } from '../../routes';

const faqs: PageData = {
  path: '/faqs/', template: 'CorePage',
  seo: { title: 'Frequently Asked Questions | Websitter', description: 'Get answers about Websitter project scope, proposals, advertising spend, account ownership, timelines and enquiries before starting a discussion.', primaryKeyword: 'Websitter FAQs', secondaryKeywords: ['digital marketing questions', 'website project FAQs'], ogImage: '/images/generated/og/ss.webp' },
  hero: { eyebrow: 'Help · Websitter', h1: 'Websitter FAQs', sub: 'Straight answers about project planning, scope, ownership and the details to confirm before work begins.', ctaLabel: 'Ask a project question' },
  answer: 'These Websitter FAQs explain how to prepare for a project discussion, compare a proposal, understand separate advertising costs and confirm ownership. Exact scope, fees, timelines and responsibilities depend on the written agreement for each project. Share any requirement that needs owner or professional confirmation before committing.',
  sections: [
    { heading: 'Websitter FAQs: planning and project scope', paragraphs: [
      'A first conversation can begin with a clear description of the business, the audience and the decision the team is trying to make. Existing pages, campaigns, brand materials or account details may provide context, but a complete brief is not required to start a discussion. Identify what is confirmed and what still needs research or approval.',
      'Scope should be documented before work begins. A proposal should explain deliverables, client inputs, review rounds, timing assumptions, exclusions, account access and handoff. If the business needs a change, ask for the revised scope and any cost or schedule effect in writing. The page names a service area, but does not establish a project commitment or reservation.'
    ] },
    { heading: 'Costs, media spend and payment details', paragraphs: [
      'Advertising budgets, platform subscriptions, hosting, domains, production and other third-party charges may be separate from professional service fees. Ask which apply to the proposed work, who pays each supplier and whether any tax or recurring charge is involved. Do not rely on a package name or a verbal summary when comparing totals.',
      'Prices should be read alongside the written deliverables and conditions. If a proposal depends on existing material, account access or client approvals, understand how delays or missing inputs affect the work. A clear agreement helps both sides know what has been included and which items need a separate decision.'
    ] },
    { heading: 'Results, communication and ownership', paragraphs: [
      'No responsible proposal can guarantee a ranking, lead count, sale or revenue outcome. Results depend on the offer, audience, competition, customer decisions, platform changes and follow-up. Ask how progress will be reviewed, what evidence is available and which choices remain under the business’s control.',
      'The business should retain appropriate access to its website, domain, advertising accounts and analytics properties. Confirm who owns final files, who can change settings and how credentials are transferred. A handoff should identify ongoing tasks and any tools the business will continue to pay for or administer.',
      'If a service involves legal, tax, health, financial or other specialist decisions, ask which qualified person reviews that work. Marketing content should not replace professional advice. Confirm provider roles, responsibilities and document handling before sharing sensitive information.'
    ] },
    { heading: 'Find a page related to your question', links: [
      { label: 'Services', href: '/services/' }, { label: 'Packages', href: '/packages/' },
      { label: 'Free digital audit', href: '/free-digital-audit/' }, { label: 'Contact Websitter', href: '/contact-us/' },
    ], paragraphs: ['If a question is specific to a service, review that service page and the related package page. For information that depends on the business or a third-party platform, request written confirmation before making a decision.'] },
  ],
  faqs: [
    { q: 'What should I prepare for a first project conversation?', a: 'Bring a short description of the business, the audience, the goal and what is already in place. A website URL or current materials can help. Note timing, decision-makers and known constraints, and label any unconfirmed details. You do not need a completed specification before asking an initial question.' },
    { q: 'Does Websitter guarantee leads, rankings or sales?', a: 'No. Those outcomes depend on the offer, competition, audience behaviour, platforms and follow-up, among other factors. A proposal can define the work, assumptions and review process. Ask what can be measured and how the team will use evidence without promising an outcome it cannot control.' },
    { q: 'Is advertising spend included in a service fee?', a: 'Advertising spend is separate unless a written proposal clearly says otherwise. Confirm budgets, platform charges, taxes, subscriptions and management fees individually. Keep advertising accounts under appropriate business ownership and agree who can approve or change spend before a campaign launches.' },
    { q: 'Who owns my website and advertising accounts?', a: 'Confirm ownership and access in writing before work begins. The business should understand which accounts it controls, who can administer them, how billing works and what files or documentation will be handed over. Ask about any third-party tools that require continued payment after project delivery.' },
    { q: 'How do I request a change to an agreed scope?', a: 'Describe the requested change and ask for a written note explaining added or removed deliverables, timing, cost and dependencies. Review the revised scope before authorising work. This avoids relying on an informal conversation when the change affects responsibilities or the total commitment.' },
  ],
  related: ['/services/', '/packages/', '/case-studies/', '/sitemap/'], images: [], updated: '2026-12-13',
};

const caseStudies: PageData = {
  path: '/case-studies/', template: 'CorePage',
  seo: { title: 'Case Studies | Websitter', description: 'Review how Websitter shares project evidence. Client names, work examples and results appear only after approval, permission and verification from each client.', primaryKeyword: 'Websitter case studies', secondaryKeywords: ['digital project examples', 'approved client work'], ogImage: '/images/generated/og/ss.webp' },
  hero: { eyebrow: 'Work · Evidence', h1: 'Websitter Case Studies', sub: 'A useful case study should show the project context and verified work with the client’s permission.', ctaLabel: 'Discuss a project brief' },
  answer: 'A case study documents a real project using approved client information, accurate deliverables and evidence that can be verified. Websitter does not publish client names, testimonials or outcome claims without permission and owner approval. Until approved case material is available, explore the portfolio and discuss a project based on its actual requirements.',
  sections: [
    { heading: 'Websitter case studies: how evidence is reviewed', paragraphs: [
      'A case study is more useful when it explains the situation before work began, the goals the client approved, the tasks delivered and the limitations of the available evidence. It should distinguish the client’s wider business outcome from work directly completed by the studio. Dates, metrics and conditions need a source that can be checked.',
      'Publishing a project requires appropriate client permission. That permission may cover the client name, brand assets, screenshots, quotations, platform details and any result statements. If a client authorises a visual but not a name, the page should respect that boundary and avoid clues that reveal the client indirectly.',
      'A short-term change in traffic or enquiries does not prove that a single campaign caused the result. A responsible case study describes the measurement period, other relevant conditions and what cannot be concluded. It avoids turning an individual experience into a guarantee for another business.'
    ] },
    { type: 'featureGrid', heading: 'What approved project evidence should explain', items: [
      { title: 'Context', body: 'Describe the business need and starting point using details the client has approved.' },
      { title: 'Scope', body: 'List the actual design, development, campaign or creative deliverables completed.' },
      { title: 'Evidence', body: 'Identify the source, period and limitations behind any stated observation or metric.' },
      { title: 'Permission', body: 'Confirm what names, images, quotes and account information may be published.' },
    ] },
    { heading: 'Current public work', paragraphs: [
      'The portfolio is the place to explore visual work currently presented on the site. Portfolio inclusion does not automatically provide permission to describe a project as a case study, name a client or add a performance result. Each expanded story requires a separate review of the source material and approved claims.',
      'No client case study has been approved for this page at the time of this draft. This is an honest status statement, not an implied result or customer endorsement. When the owner supplies authorised project evidence, the page can be updated with a clear description and publication permission.',
      'If you are evaluating Websitter, share your business context, audience and project question. A discussion can clarify relevant capabilities and the proposed scope. Where an example would materially help you decide, ask whether an approved example is available for the type of work you are considering.'
    ] },
  ],
  faqs: [
    { q: 'Why does this case studies page not show client results?', a: 'No approved case study material was supplied for publication in this batch. Client names, work examples, quotations and performance claims require verification and permission. The page will be updated only when the owner approves evidence and the client has authorised its public use.' },
    { q: 'Can Websitter share confidential project examples?', a: 'Only when the client has approved what may be shared and the material does not expose confidential information. An anonymised description still requires care if the details can identify a client. Ask what evidence is available and which publication limits apply before relying on an example.' },
    { q: 'What makes a project result verifiable?', a: 'A result should have an identified source, measurement period, definition and approval. The page should explain relevant conditions and avoid implying that a single factor caused a change unless the evidence supports that conclusion. A qualified owner should review the metric and wording before publication.' },
    { q: 'Does a portfolio item mean the client endorses Websitter?', a: 'No. A project image or portfolio entry does not itself represent a testimonial or endorsement. The client’s name, logo, quotation and relationship should appear only within the permission granted. Ask the owner to explain the exact work and approvals relevant to an example.' },
    { q: 'Can a past result be expected for a new project?', a: 'No. A past observation cannot guarantee a similar outcome for another business. Conditions, audiences, offer, timing and implementation differ. A proposal should define planned tasks and reasonable measures while stating assumptions and risks, rather than promising another client’s reported result.' },
  ],
  related: ['/portfolio/', '/services/', '/testimonials/', '/faqs/'], images: [], updated: '2026-12-13',
};

const testimonials: PageData = {
  path: '/testimonials/', template: 'CorePage',
  seo: { title: 'Client Testimonials | Websitter', description: 'Read verified client feedback only when approved for publication. Learn how Websitter checks the source, attribution, context and permission before sharing.', primaryKeyword: 'Websitter client testimonials', secondaryKeywords: ['client feedback', 'approved reviews'], ogImage: '/images/generated/og/ss.webp' },
  hero: { eyebrow: 'Feedback · Websitter', h1: 'Websitter Client Testimonials', sub: 'Client feedback belongs here only when the source and publication permission are confirmed.', ctaLabel: 'Discuss your requirements' },
  answer: 'A testimonial is a client’s statement presented with accurate context and permission to publish. Websitter does not invent or paraphrase client endorsements. No approved testimonial copy was supplied for this page, so it explains the publication standard and links to the current portfolio instead of presenting fabricated feedback.',
  sections: [
    { heading: 'Websitter client testimonials: how feedback is handled', paragraphs: [
      'A public testimonial should come from a real client and remain faithful to the statement they made. The client should approve the final wording, attribution, channel and any accompanying image or logo. Editing for length must not change meaning, remove a qualification or turn an individual opinion into a claim about typical results.',
      'Specific outcome statements need support beyond a quote. If a testimonial mentions revenue, leads, rankings or another measurable result, the business should verify the source, period and conditions. A client’s personal account does not automatically establish that the same outcome is typical or caused solely by the work described.',
      'Permission should be recorded and scoped. A client may approve a name but not a photograph, or a quote for a proposal but not a public website. Keep a record of those limits and honour a later request to update or remove material where appropriate.'
    ] },
    { type: 'featureGrid', heading: 'Before a testimonial is published', items: [
      { title: 'Confirm the source', body: 'Verify the client identity and original statement with the person responsible for the relationship.' },
      { title: 'Get permission', body: 'Agree on attribution, image use, context and the channels where the statement may appear.' },
      { title: 'Check claims', body: 'Validate any measurable outcome and avoid presenting one experience as a typical result.' },
      { title: 'Keep context', body: 'Preserve relevant dates, scope and qualifications so a reader understands the statement.' },
    ] },
    { heading: 'Current status and other ways to evaluate fit', paragraphs: [
      'No approved testimonial copy has been supplied for this page. It therefore does not include invented names, ratings, quotations or review counts. The owner can add feedback after confirming its source, accuracy and permission for public use.',
      'Visitors can explore the portfolio for the visual work currently shown and review service pages for the planned scope. A portfolio image is not a testimonial, a client endorsement or proof of a business result. If you need a reference for a particular service, ask whether an approved reference can be shared directly.',
      'A project conversation can also clarify how Websitter proposes to work: what will be delivered, who supplies inputs, how review happens and who controls final assets. Those details give a prospective client concrete information to consider without relying on unsupported social proof.'
    ] },
  ],
  faqs: [
    { q: 'Why are there no quotes on the testimonials page?', a: 'No client statements with verified publication permission were supplied for this page. Publishing invented or unapproved endorsements would mislead visitors. The owner can add a testimonial after confirming the source, exact wording, attribution, context and permission for the channels where it will appear.' },
    { q: 'How does Websitter verify a client testimonial?', a: 'The responsible owner should confirm who made the statement and preserve the original wording. The client should approve the final text, attribution, image use and publication channel. Any measurable claim needs separate evidence and should not be presented as typical without support.' },
    { q: 'Can a client’s quote include performance results?', a: 'Only when the client has approved the statement and the business can verify the measurement, period and context. A quote should not imply that a result is guaranteed or typical. Review any causal wording carefully because other business and market factors may have contributed.' },
    { q: 'Does a project in the portfolio count as an endorsement?', a: 'No. A visual project entry shows work presented in the portfolio, but does not imply a client recommendation or measurable result. Use a separate, approved testimonial for an endorsement and make sure any portfolio description accurately reflects the permission granted.' },
    { q: 'Can Websitter provide a client reference privately?', a: 'A reference may be shared only if the client has agreed to be contacted for that purpose. The owner should confirm what information can be disclosed and whether the reference is relevant to the proposed service. Do not assume that public project material grants permission for a private introduction.' },
  ],
  related: ['/portfolio/', '/case-studies/', '/services/', '/faqs/'], images: [], updated: '2026-12-13',
};

const refundPolicy: PageData = {
  path: '/refund-policy/', template: 'LegalPage',
  seo: { title: 'Refund Policy | Websitter', description: 'Review the refund policy draft and request written terms for a specific project. The owner must confirm business practices and obtain legal review.', primaryKeyword: 'Websitter refund policy', secondaryKeywords: ['service cancellation terms', 'project payment terms'], ogImage: '/images/generated/og/ss.webp' },
  hero: { eyebrow: 'Legal · Draft for review', h1: 'Websitter Refund Policy', sub: 'This draft identifies payment and cancellation details the owner must confirm before publishing binding terms.', ctaLabel: 'Ask about project terms' },
  answer: 'This refund policy page is a draft because Websitter’s approved payment, cancellation and refund practices have not been supplied. A written proposal or agreement should state the terms that apply to a specific project. The owner must confirm the business process and have an India-qualified legal professional review the final policy before publication.',
  sections: [
    { type: 'legalBody', heading: 'Refund policy draft and scope', paragraphs: [
      'This page is not a final statement of Websitter’s refund, cancellation or payment rules. The business owner must confirm the contracting entity and actual practices before this policy can be relied on. For a project, the signed or otherwise accepted written agreement should state the applicable terms and take precedence where permitted by law.'
    ] },
    { heading: 'Websitter refund policy: terms that require owner confirmation', bullets: [
      'When a deposit or advance becomes due and whether it is refundable',
      'How cancellation requests must be submitted and when they take effect',
      'How completed work, booked resources and non-refundable third-party charges are treated',
      'Whether a rescheduling or scope change affects fees or delivery dates',
      'How approved refunds are calculated, processed and communicated',
      'Which contact handles a billing question or dispute',
    ], paragraphs: [
      'These items are a checklist for the owner and legal reviewer, not terms that are currently promised. No specific refund period, amount, deduction, cancellation window or processing time should be inferred from this draft. Ask for the applicable terms in writing before making a payment.'
    ] },
    { heading: 'Project agreements and third-party charges', paragraphs: [
      'A proposal should identify service fees separately from advertising spend, hosting, subscriptions, domains, production or other third-party costs. The agreement should explain who pays each provider and whether any charge has already been incurred when a project changes or stops. The owner should describe only practices that the business actually follows.',
      'If a project is paused because inputs, access or approvals are delayed, the parties should consult the written scope to understand the effect on schedule and cost. Any new arrangement should be documented. Nothing on this page creates a right or limit beyond what applies under the final agreement and applicable law.',
      'Questions about a payment or proposed cancellation should be sent to websitter.in@gmail.com with the relevant proposal or invoice reference. Do not include passwords or full payment card details in an email. The owner should confirm the correct billing contact and a process for acknowledging and resolving requests.'
    ] },
    { heading: 'Draft review notice', paragraphs: [
      'Before publication, the owner must confirm the legal entity, payment methods, invoicing process, cancellation workflow, refund practice, applicable third-party charges and dispute contact. A qualified legal professional in India should review the final language and confirm that it matches the business’s offers and applicable requirements. Until that review is complete, request the terms for your specific project in writing.'
    ] },
  ],
  faqs: [
    { q: 'Is this refund policy final?', a: 'No. It is a draft because the owner has not supplied approved payment, cancellation and refund practices. The business must confirm its process and have an India-qualified legal professional review the terms. Request the written conditions that apply to your specific proposal before paying.' },
    { q: 'Are deposits refundable?', a: 'The applicable treatment of deposits has not been confirmed for this draft. It may depend on the project agreement, work already completed and third-party costs. Ask the owner for the specific written term before making payment; this page does not promise that a deposit is refundable or non-refundable.' },
    { q: 'How do I cancel a project?', a: 'Check the accepted proposal or agreement for the method and timing of a cancellation request. The business owner must confirm its actual process before this page can state a general rule. Send a written request to the verified project contact and ask for confirmation of any scope, schedule or cost effects.' },
    { q: 'What happens to advertising and subscription charges?', a: 'Third-party charges may be billed directly by the platform or supplier and may follow their own terms. Ask who pays each charge and what has already been incurred. The project agreement should explain how such costs are handled if work is changed or cancelled.' },
    { q: 'Who can answer a refund question?', a: 'Use the billing contact stated in your project agreement or invoice and include the relevant reference. The owner should confirm the current contact and response process before publishing this policy. Avoid sending passwords or payment card details in an email or general enquiry form.' },
  ],
  related: ['/terms-and-conditions/', '/privacy-policy/', '/contact-us/'], images: [], updated: '2026-12-13', legalReview: true,
};

const routesByGroup = new Map<string, typeof routeManifest>();
for (const route of routeManifest) {
  const group = routesByGroup.get(route.group) ?? [];
  group.push(route);
  routesByGroup.set(route.group, group);
}
const labels: Record<string, string> = { core: 'Core pages', blog: 'Blog', 'digital-marketing': 'Digital marketing', 'website-services': 'Website services', 'video-creative': 'Video and creative', 'business-solutions': 'Business solutions', packages: 'Packages', industries: 'Industries', locations: 'Areas we serve', legal: 'Legal and site information' };
const sitemapSections: PageSection[] = Array.from(routesByGroup, ([group, routes]) => ({
  heading: labels[group] ?? group,
  links: routes.map((route) => ({ label: route.name, href: route.path })),
}));

const htmlSitemap: PageData = {
  path: '/sitemap/', template: 'CorePage',
  seo: { title: 'HTML Sitemap | Websitter', description: 'Browse Websitter pages by topic, including services, packages, industries, areas, articles and company information, all in one directory for visitors.', primaryKeyword: 'Websitter HTML sitemap', secondaryKeywords: ['website page directory', 'Websitter pages'], ogImage: '/images/generated/og/ss.webp' },
  hero: { eyebrow: 'Site guide · Websitter', h1: 'Websitter HTML Sitemap', sub: 'Browse the site by topic and follow links to the page most relevant to your question.', ctaLabel: 'Contact Websitter' },
  answer: 'The Websitter HTML sitemap groups pages by topic so visitors can browse services, packages, industries, areas and company information. It complements the XML sitemap used by search engines. Routes are generated from the site manifest, and each page should link to current content with an accurate title.',
  sections: [
    { heading: 'Websitter HTML sitemap: browse every page by topic', paragraphs: [
      'Use the topic groups below to find a service page, a package, an industry guide, a local area page, a blog article or company information. A page title should help you understand where a link leads. If a question needs a customised answer, use the contact page and share the relevant context.',
      'The HTML sitemap is generated from the route manifest used by the website. When a route is added or removed, rebuild the site so this list and the trailing-slash routing rules stay in sync. The XML sitemap provides machine-readable URLs and does not replace this visitor-facing directory.',
      'Routes can be present before their full content is ready. During the build process, the owner should confirm that every linked route has a completed page and that no temporary route is indexable. The sitemap itself does not make a claim about the availability of a particular service or the outcome of a project.'
    ] },
    ...sitemapSections,
    { heading: 'Need help choosing a page?', paragraphs: [
      'Start with the page that best describes your business question. A service page explains a type of work, while a package page describes a possible scope to discuss. Industry and area pages provide planning context and should be checked against the actual business facts. Contact Websitter if you are unsure which details to confirm.'
    ] },
  ],
  faqs: [
    { q: 'What is an HTML sitemap for?', a: 'An HTML sitemap gives visitors a grouped directory of site pages. It can help someone find a topic when navigation is not enough. It complements, rather than replaces, the XML sitemap used by search engines and should be kept aligned with the current route manifest.' },
    { q: 'Does this directory include every page?', a: 'It is generated from the route manifest, which lists site routes. A route may still require content review or owner approval. The production checklist should confirm that every indexable route has completed content and that temporary or incomplete routes are not exposed as finished pages.' },
    { q: 'How often is the HTML sitemap updated?', a: 'The sitemap is produced during the site build from the route manifest. When routes change, a new build updates this page. The owner should check the generated directory during release review and confirm that its links, labels and page availability match the intended site.' },
    { q: 'Is this the same as the XML sitemap?', a: 'No. This page is designed for people to browse by topic. The XML sitemap is machine-readable and lists URLs for search engines. Both should use the same current route data, but they serve different purposes and do not guarantee that a search engine will index a page.' },
    { q: 'Why might a page title or link change?', a: 'Page names and routes can be updated as the site evolves. The route manifest is the source used for generated navigation and sitemap links. If a link is broken or its label is unclear, report the page and the issue to Websitter so the owner can review the route data.' },
  ],
  related: ['/services/', '/packages/', '/industries/', '/areas-we-serve/'], images: [], updated: '2026-12-13',
};

export const informationP2: PageData[] = [caseStudies, testimonials, faqs, refundPolicy, htmlSitemap];
