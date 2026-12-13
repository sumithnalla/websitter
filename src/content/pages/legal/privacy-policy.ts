import { PageData } from '../../../types/page';

const page: PageData = {
  path: '/privacy-policy/', template: 'LegalPage', legalReview: true,
  seo: { title: 'Privacy Policy | Websitter', description: 'Read how Websitter may receive, use and protect information shared through this website and enquiry forms. Contact Websitter with privacy questions or requests.', primaryKeyword: 'Websitter privacy policy', secondaryKeywords: ['website privacy', 'personal information'], ogImage: '/images/generated/og/ss.webp' },
  hero: { eyebrow: 'Legal · Draft for review', h1: 'Websitter privacy policy', sub: 'This draft describes the website’s enquiry and analytics practices in general terms. The owner must confirm the actual tools, retention periods and business process before publication.', ctaLabel: 'Ask a privacy question' },
  answer: 'This draft explains how Websitter may handle information shared through its website, contact forms and digital services. It is a starting point for owner and professional review, not a legal opinion. The final notice should match the tools in use, the actual data flow, retention practices and applicable Indian requirements.',
  sections: [
    { type: 'legalBody', heading: 'Websitter privacy policy: who this notice concerns', paragraphs: [
      'Websitter is a design, development and digital marketing studio based in India. This notice concerns information a visitor provides when browsing websitter.in, contacting the business, or discussing a potential project. It should be read alongside any separate terms or notices that apply to a specific service.',
      'The business contact details currently supplied for the website are websitter.in@gmail.com and +91 63012 51516. The owner should confirm the legal entity name, responsible privacy contact and public address or service-area description before this draft is approved.'
    ]},
    { heading: 'Information you may provide', paragraphs: [
      'An enquiry may include a name, email address, telephone number, company or project details and the message you choose to send. A form may also record a source page so the business can understand which page led to the enquiry. Do not include passwords, payment card details or sensitive personal information in a general enquiry form.',
      'When the website is used, hosting or analytics systems may process technical information such as a browser, device, approximate location derived from network data, pages requested and timestamps. The exact information depends on the hosting, security and analytics tools enabled at the time.'
    ]},
    { heading: 'How information may be used', bullets: [
      'Respond to a message, request or project discussion',
      'Assess whether a requested service is available and prepare a proposal',
      'Maintain website security, troubleshoot faults and prevent abuse',
      'Understand aggregate website activity when analytics are enabled',
      'Keep business records and meet applicable legal obligations',
    ], paragraphs: ['The business should use information only for a stated, relevant purpose and limit access to people who need it for that purpose. Do not reuse enquiry details for unrelated promotional messaging without a valid basis and appropriate choice for the person.'] },
    { heading: 'Forms, analytics and third-party services', paragraphs: [
      'Website enquiries may be transmitted to a form processing service or email provider so Websitter can receive and answer them. The current implementation uses a hosted form endpoint configured outside the public page. The owner must identify the current provider and verify its handling terms before approving this notice.',
      'Google Tag Manager may load when a container ID is configured. Tags deployed through that container can affect what is collected, so the owner should review the current configuration, analytics consent choices and any advertising tags. The privacy notice must not claim that tracking is absent if a tag is active.',
      'Third-party websites, messaging platforms, payment providers or advertising services have their own privacy information and practices. A link or integration may take you to a service that Websitter does not operate. Review that service’s terms before sharing information there.'
    ]},
    { heading: 'Retention, security and your choices', paragraphs: [
      'The business should retain enquiry records only for as long as needed for the purpose, legitimate business records and applicable legal requirements. A specific retention period has not yet been confirmed for this draft. The owner should document the current process and remove or anonymise information when it is no longer needed.',
      'Reasonable technical and organisational steps should be used to protect information. No website or transmission method can be described as completely secure. If a person believes their information was sent in error or wants to ask about a record, they can contact Websitter using the details below.',
      'Depending on applicable law and the circumstances, a person may be able to request access, correction, deletion or other action. The business should verify identity where appropriate and respond through a documented process. This notice does not attempt to state a complete list of legal rights.'
    ]},
    { heading: 'Children, updates and contact', paragraphs: [
      'The website is intended for people seeking business or professional services and is not designed for children. If a child’s personal information is submitted unintentionally, a parent or guardian can contact the business to ask that it be reviewed.',
      'This notice may change when the website, service providers or data practices change. The owner should update the effective date and publish a new version when material practices change. Privacy questions can be sent to websitter.in@gmail.com; a response contact and escalation process should be confirmed before publication.',
      'Draft status: the business owner must confirm the actual form processor, analytics tags, retention process, legal entity and grievance contact. A qualified legal professional in India should review the final notice for the business and its services.'
    ]},
  ],
  faqs: [
    { q: 'What information does a website enquiry collect?', a: 'A visitor chooses what to include in the message. The form may request contact details and a project description, and it may include a source page field. Technical logs may also be created by hosting or security services. The owner should confirm the exact fields and providers before this policy is approved.' },
    { q: 'Does Websitter use analytics cookies?', a: 'Google Tag Manager can load when a container ID is set, and tags in that container determine whether analytics or advertising technologies run. The current configuration and consent behaviour should be checked before publication. This draft intentionally does not make a blanket claim that tracking or cookies are absent.' },
    { q: 'How long are enquiry details kept?', a: 'A retention period has not been confirmed in the information supplied for this draft. The business should document how long enquiries and project records are retained, who can access them and how they are deleted or anonymised. The published policy should describe that actual process.' },
    { q: 'How can I ask about information I submitted?', a: 'Contact Websitter at websitter.in@gmail.com and include enough detail to locate the enquiry without sending passwords or sensitive data. The business may need to confirm identity before responding. The owner should establish a documented process and response contact before this notice is final.' },
    { q: 'Is this a final legal notice?', a: 'No. This page is a general draft that highlights business practices the owner must confirm, including form processing, analytics, retention and contact responsibility. It should be reviewed by a qualified legal professional in India and updated to match the actual service providers and data flows before publication.' },
  ],
  related: ['/terms-and-conditions/', '/contact-us/', '/refund-policy/'],
  images: [], updated: '2026-12-13',
};

export default page;
