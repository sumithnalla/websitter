import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { PageData, PageSection } from '../../types/page';
import { routeManifest } from '../../content/routes';
import ContactAction from './ContactAction';
import { site } from '../../content/site';

const sectionClass = 'px-[5%] py-16 md:py-24';

export function BreadcrumbBar({ page }: { page: PageData }) {
  const crumbs = page.path.split('/').filter(Boolean);
  return <nav aria-label="Breadcrumb" className="px-[5%] pt-28 md:pt-36 font-mono text-xs uppercase tracking-widest text-gray-600"><a className="hover:text-black" href="/">Home</a>{crumbs.map((crumb, index) => {
    const href = `/${crumbs.slice(0, index + 1).join('/')}/`;
    const route = routeManifest.find((item) => item.path === href);
    return <span key={href}> <span aria-hidden="true">/</span> {index === crumbs.length - 1 ? <span aria-current="page">{route?.name ?? crumb.replaceAll('-', ' ')}</span> : <a href={href} className="hover:text-black">{route?.name ?? crumb.replaceAll('-', ' ')}</a>}</span>;
  })}</nav>;
}

export function PageHero({ page }: { page: PageData }) {
  return <header className="px-[5%] pt-10 pb-16 md:pb-24 border-b border-black/10">
    <p className="font-mono text-xs uppercase tracking-[0.18em] text-gray-600 mb-6">{page.hero.eyebrow}</p>
    <h1 className="text-5xl sm:text-6xl md:text-8xl font-bold uppercase tracking-tighter leading-[0.92] max-w-6xl">{page.hero.h1}</h1>
    <p className="font-mono text-base md:text-lg text-gray-600 leading-relaxed max-w-3xl mt-8">{page.hero.sub}</p>
    <div className="mt-8 flex flex-wrap items-center gap-3"><ContactAction label={page.hero.ctaLabel} service={page.hero.h1} /><a href={`${site.whatsappUrl}?text=${encodeURIComponent(`Hi, I'd like to discuss ${page.hero.h1}.`)}`} target="_blank" rel="noreferrer" className="inline-flex rounded-full border border-black/20 px-7 py-5 font-mono text-xs uppercase tracking-widest hover:bg-white">Chat on WhatsApp</a></div>
  </header>;
}

export function AnswerBlock({ answer }: { answer: string }) {
  return <section className={`${sectionClass} bg-white`}><div className="max-w-4xl mx-auto"><p className="font-mono text-xs uppercase tracking-widest text-gray-600 mb-4">In brief</p><p className="text-xl md:text-2xl leading-relaxed tracking-tight">{answer}</p></div></section>;
}

function SectionFrame({ section, index }: { section: PageSection; index: number }) {
  return <section className={`${sectionClass} ${index % 2 ? 'bg-white' : ''}`}>
    <div className="max-w-6xl mx-auto grid md:grid-cols-[0.65fr_1.35fr] gap-8 md:gap-16">
      <div><p className="font-mono text-xs uppercase tracking-widest text-gray-600 mb-3">{String(index + 1).padStart(2, '0')} / Websitter</p><h2 className="text-3xl md:text-5xl font-bold tracking-tighter leading-tight">{section.heading}</h2></div>
      <div className="space-y-5 text-gray-700 leading-relaxed">
        {section.intro && <p className="text-lg">{section.intro}</p>}
        {section.paragraphs?.map((text) => <p key={text}>{text}</p>)}
        {section.items && <div className="grid sm:grid-cols-2 gap-4">{section.items.map((item) => <article key={item.title} className="rounded-2xl border border-black/10 bg-white p-6"><h3 className="font-bold text-lg tracking-tight text-black">{item.title}</h3><p className="mt-3 text-sm">{item.body}</p></article>)}</div>}
        {section.steps && <ol className="space-y-4">{section.steps.map((step, i) => <li key={step.title} className="flex gap-4 border-b border-black/10 pb-4"><span className="font-mono text-xs text-gray-600">{String(i + 1).padStart(2, '0')}</span><div><h3 className="font-bold text-black">{step.title}</h3><p className="mt-2 text-sm">{step.body}</p></div></li>)}</ol>}
        {section.bullets && <ul className="grid sm:grid-cols-2 gap-3">{section.bullets.map((bullet) => <li key={bullet} className="rounded-xl bg-black text-white p-4 text-sm">{bullet}</li>)}</ul>}
        {section.links && <ul className="flex flex-wrap gap-3">{section.links.map((link) => <li key={link.href}><a className="underline underline-offset-4 hover:text-black" href={link.href} target="_blank" rel="noreferrer">{link.label} ↗</a></li>)}</ul>}
        {section.image && <figure><img src={section.image.src} alt={section.image.alt} width={section.image.width} height={section.image.height} loading="lazy" className="w-full rounded-2xl" /><figcaption className="mt-3 font-mono text-xs text-gray-600">{section.image.caption}</figcaption></figure>}
        {section.stats && section.stats.length > 0 && <dl className="grid grid-cols-2 gap-4">{section.stats.map((stat) => <div key={stat.label} className="rounded-2xl bg-black p-5 text-white"><dt className="font-mono text-xs text-gray-400">{stat.label}</dt><dd className="mt-2 text-3xl font-bold">{stat.value}</dd></div>)}</dl>}
        {section.table && <div className="overflow-x-auto rounded-2xl border border-black/10"><table className="w-full min-w-[520px] text-left text-sm"><thead className="bg-black text-white"><tr>{section.table.map((col) => <th className="p-4 font-mono font-normal" key={col.heading}>{col.heading}</th>)}</tr></thead><tbody><tr>{section.table.map((col) => <td className="p-4 align-top border-t border-black/10" key={col.heading}>{col.cells.join(' · ')}</td>)}</tr></tbody></table></div>}
      </div>
    </div>
  </section>;
}

type SectionProps = { section: PageSection; index: number };
export const FeatureGrid = ({ section, index }: SectionProps) => <SectionFrame section={section} index={index} />;
export const ProcessSteps = ({ section, index }: SectionProps) => <SectionFrame section={section} index={index} />;
export const DeliverablesList = ({ section, index }: SectionProps) => <SectionFrame section={section} index={index} />;
export const PackageCards = ({ section, index }: SectionProps) => <SectionFrame section={section} index={index} />;
export const ComparisonTable = ({ section, index }: SectionProps) => <SectionFrame section={section} index={index} />;
export const LocationFacts = ({ section, index }: SectionProps) => <SectionFrame section={section} index={index} />;
export const IndustryChallenges = ({ section, index }: SectionProps) => <SectionFrame section={section} index={index} />;
export const LegalBody = ({ section, index }: SectionProps) => <SectionFrame section={section} index={index} />;
export const MockupShowcase = ({ section, index }: SectionProps) => section.image ? <SectionFrame section={section} index={index} /> : null;
export const StatsRow = ({ section, index }: SectionProps) => section.stats?.length ? <SectionFrame section={section} index={index} /> : null;
export const ProjectStrip = ({ section, index }: SectionProps) => section.items?.length ? <SectionFrame section={section} index={index} /> : null;

export function ContentSection(props: SectionProps) {
  const type = props.section.type;
  if (type === 'featureGrid') return <FeatureGrid {...props} />;
  if (type === 'processSteps') return <ProcessSteps {...props} />;
  if (type === 'deliverablesList') return <DeliverablesList {...props} />;
  if (type === 'packageCards') return <PackageCards {...props} />;
  if (type === 'comparisonTable') return <ComparisonTable {...props} />;
  if (type === 'locationFacts') return <LocationFacts {...props} />;
  if (type === 'industryChallenges') return <IndustryChallenges {...props} />;
  if (type === 'mockupShowcase') return <MockupShowcase {...props} />;
  if (type === 'statsRow') return <StatsRow {...props} />;
  if (type === 'projectStrip') return <ProjectStrip {...props} />;
  if (type === 'legalBody') return <LegalBody {...props} />;
  return <SectionFrame {...props} />;
}

export function FaqAccordion({ faqs }: { faqs: PageData['faqs'] }) {
  return <section className={`${sectionClass} bg-black text-white`}><div className="max-w-4xl mx-auto"><p className="font-mono text-xs uppercase tracking-widest text-[#ccff00] mb-4">Questions & answers</p><h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-10">GOOD TO KNOW</h2><Accordion type="single" collapsible className="border-t border-white/20">{faqs.map((faq, index) => <AccordionItem key={faq.q} value={`faq-${index}`} className="border-white/20"><AccordionTrigger className="text-left text-lg md:text-xl hover:no-underline">{faq.q}</AccordionTrigger><AccordionContent className="font-mono text-sm leading-relaxed text-gray-300">{faq.a}</AccordionContent></AccordionItem>)}</Accordion></div></section>;
}

export function RelatedLinks({ page }: { page: PageData }) {
  const related = page.related.map((path) => routeManifest.find((route) => route.path === path)).filter(Boolean);
  return <section className={`${sectionClass}`}><div className="max-w-6xl mx-auto"><h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-8">KEEP EXPLORING</h2><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">{related.map((route) => route && <a key={route.path} href={route.path} className="group rounded-2xl border border-black/10 bg-white p-5 hover:bg-[#ccff00]"><span className="font-mono text-xs text-gray-600">{route.group}</span><span className="mt-3 flex items-center justify-between font-bold">{route.name}<span aria-hidden="true">↗</span></span></a>)}</div></div></section>;
}

export function CtaBand({ label }: { label: string }) {
  return <section className="px-[5%] py-20 md:py-28 bg-[#ccff00]"><div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-8"><h2 className="text-5xl md:text-7xl max-w-3xl font-bold uppercase tracking-tighter leading-[0.9]">Have a project in mind?</h2><ContactAction label={label} service="General enquiry" /></div></section>;
}

export function ArticleBody({ page, sections }: { page: PageData; sections: PageSection[] }) {
  return <article><div className="max-w-3xl mx-auto px-[5%] py-12 font-mono text-xs text-gray-600">Websitter editorial · Updated {page.updated}</div>{sections.map((section, i) => <ContentSection key={section.heading} section={section} index={i} />)}</article>;
}

export function LegalNotice({ review }: { review?: boolean }) {
  if (!review) return null;
  return <p className="mx-[5%] my-8 rounded-xl border border-amber-300 bg-amber-50 p-4 font-mono text-xs leading-relaxed text-amber-900">Owner review required: this draft is general information and should be checked by an India-qualified legal professional before publication.</p>;
}

