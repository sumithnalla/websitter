import React from 'react';

export const mockupKeys = [
  'google-search', 'google-dashboard', 'meta-feed', 'meta-story', 'meta-carousel',
  'analytics', 'tag-manager', 'local-pack', 'ai-answer', 'social-calendar',
  'instagram-grid', 'email-campaign', 'whatsapp-chat', 'website-business',
  'website-commerce', 'website-landing', 'website-real-estate', 'crm-pipeline',
  'lead-table', 'video-storyboard', 'gst-dashboard',
] as const;
export type MockupKey = typeof mockupKeys[number];

const details: Record<MockupKey, { eyebrow: string; title: string; lines: string[]; labels: string[] }> = {
  'google-search': { eyebrow: 'Sponsored · fictional example', title: 'Cedar & Stone Studio', lines: ['Thoughtful spaces, made for living.', 'Explore design services and request a project consultation.'], labels: ['Design studio', 'Project planning', 'View services'] },
  'google-dashboard': { eyebrow: 'Campaign overview · sample', title: 'Search campaign', lines: ['Campaign structure', 'Search themes · Landing pages · Conversion actions'], labels: ['Draft', 'Search', 'Review'] },
  'meta-feed': { eyebrow: 'Fictional feed advertisement', title: 'Good coffee, close to home.', lines: ['Meet the neighbourhood roast from fictional Northstar Coffee. See the menu and opening hours.'], labels: ['See menu', 'Sponsored'] },
  'meta-story': { eyebrow: 'Vertical story concept', title: 'A better morning ritual', lines: ['Small batch coffee from Northstar Coffee. A fictional creative concept.'], labels: ['Discover', 'Northstar'] },
  'meta-carousel': { eyebrow: 'Carousel concept', title: 'A service, step by step', lines: ['Card 01 · Plan', 'Card 02 · Create', 'Card 03 · Review'], labels: ['Fictional brand', 'Swipe concept'] },
  analytics: { eyebrow: 'Measurement · sample data', title: 'Lead journey summary', lines: ['Visits → enquiries → qualified conversations', 'Illustrative dashboard. No real account data.'], labels: ['Traffic', 'Enquiries', 'Attribution'] },
  'tag-manager': { eyebrow: 'Tag map · example', title: 'Measurement plan', lines: ['Page view · Form success · Phone click', 'Consent and event rules documented before launch.'], labels: ['Trigger', 'Event', 'Review'] },
  'local-pack': { eyebrow: 'Local search concept', title: 'Nearby design studios', lines: ['Example listing · Sample neighbourhood', 'Opening details and reviews are illustrative only.'], labels: ['Map result', 'Local intent'] },
  'ai-answer': { eyebrow: 'Answer layout · concept', title: 'How do you choose a studio?', lines: ['Compare the scope, process and communication style. Ask for a written plan that fits your project.'], labels: ['Source clarity', 'Helpful answer'] },
  'social-calendar': { eyebrow: 'Editorial planning · sample', title: 'A month of useful posts', lines: ['Teach · Show a process · Answer a question', 'A fictional calendar for a neighbourhood café.'], labels: ['Plan', 'Create', 'Measure'] },
  'instagram-grid': { eyebrow: 'Social grid · fictional', title: 'Northstar Coffee', lines: ['A consistent mix of product, people and place.', 'All brand names and examples are fictional.'], labels: ['Editorial', 'Product', 'Community'] },
  'email-campaign': { eyebrow: 'Email layout · sample', title: 'Notes from Northstar', lines: ['A short seasonal update with one clear next step.', 'Fictional copy. No customer list or account data.'], labels: ['Read the note', 'Preference centre'] },
  'whatsapp-chat': { eyebrow: 'Conversation flow · fictional', title: 'Hello, Northstar Coffee', lines: ['Customer: Are you open this afternoon?', 'Business: Yes. Today’s hours are shown on our sample page.'], labels: ['Welcome', 'Helpful reply'] },
  'website-business': { eyebrow: 'Website frame · concept', title: 'A clear home for your business', lines: ['What you do · Who you help · How to get started'], labels: ['About', 'Services', 'Contact'] },
  'website-commerce': { eyebrow: 'Store frame · concept', title: 'Objects for everyday rituals', lines: ['Product details · Shipping information · Simple checkout'], labels: ['Shop', 'Product', 'Basket'] },
  'website-landing': { eyebrow: 'Landing page · concept', title: 'One offer. One next step.', lines: ['A focused page connects a campaign promise with a useful action.'], labels: ['Offer', 'Proof', 'Enquire'] },
  'website-real-estate': { eyebrow: 'Property site · concept', title: 'Find a place that fits', lines: ['Explore sample homes, neighbourhood notes and viewing details.'], labels: ['Homes', 'Area guide', 'Contact'] },
  'crm-pipeline': { eyebrow: 'Pipeline board · sample', title: 'Enquiry follow-up', lines: ['New → First response → Discovery → Next step', 'Fictional stages; no real lead data.'], labels: ['New', 'In progress', 'Complete'] },
  'lead-table': { eyebrow: 'Lead register · sample', title: 'A tidy handoff', lines: ['Enquiry source · Service interest · Next action', 'Sample fields only. No personal information.'], labels: ['Source', 'Owner', 'Follow-up'] },
  'video-storyboard': { eyebrow: 'Storyboard · concept', title: 'A short story in three beats', lines: ['Open with a question · Show the process · Invite a next step'], labels: ['01 · Hook', '02 · Story', '03 · Action'] },
  'gst-dashboard': { eyebrow: 'Illustrative admin card', title: 'Records checklist', lines: ['Documents collected · Period selected · Review pending', 'Generic workflow illustration. Not tax advice or a live filing.'], labels: ['Prepare', 'Check', 'Submit'] },
};

export function Mockup({ mockup, compact = false }: { mockup: MockupKey; compact?: boolean }) {
  const item = details[mockup];
  return <div className={`mockup-card ${compact ? 'mockup-compact' : ''}`} data-mockup={mockup}>
    <div className="mockup-top"><span className="mockup-mark">W.</span><span>{item.eyebrow}</span><span className="mockup-dots">•••</span></div>
    <div className="mockup-body"><div className="mockup-label">WEBSITTER / FIELD NOTES</div><h2>{item.title}</h2><div className="mockup-lines">{item.lines.map((line) => <p key={line}>{line}</p>)}</div>
      <div className="mockup-ui"><div className="mockup-chart"><i/><i/><i/><i/><i/><i/><i/></div><div className="mockup-row">{item.labels.map((label, index) => <span key={label} className={index === 0 ? 'mockup-pill' : ''}>{label}</span>)}</div></div>
    </div><div className="mockup-foot"><span>Concept UI · fictional example</span><span aria-hidden="true">↗</span></div>
  </div>;
}
