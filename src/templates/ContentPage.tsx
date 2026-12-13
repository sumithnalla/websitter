import PageShell from '@/components/layout/PageShell';
import { AnswerBlock, BreadcrumbBar, CtaBand, ContentSection, FaqAccordion, LegalNotice, PageHero, RelatedLinks, ArticleBody } from '@/components/sections/PageSections';
import { PageData } from '../types/page';
import { routeManifest } from '../content/routes';

export default function ContentPage({ page }: { page: PageData }) {
  return <PageShell>
    {page.template !== 'HubPage' && <BreadcrumbBar page={page} />}
    <PageHero page={page} />
    {page.template !== 'LegalPage' && <AnswerBlock answer={page.answer} />}
    {page.template === 'HubPage' && <section className="px-[5%] py-16 md:py-24 bg-white"><div className="max-w-6xl mx-auto"><p className="font-mono text-xs uppercase tracking-widest text-gray-500 mb-4">Explore the services</p><h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-8">WHAT WE CAN HELP WITH</h2><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">{routeManifest.filter((route) => route.parent === page.path).map((route) => <a key={route.path} href={route.path} className="rounded-2xl border border-black/10 p-5 hover:bg-[#ccff00]"><span className="font-mono text-xs uppercase text-gray-500">{route.group}</span><span className="mt-3 block font-bold">{route.name} <span aria-hidden="true">↗</span></span></a>)}</div></div></section>}
    {page.template === 'BlogPostPage'
      ? <ArticleBody page={page} sections={page.sections} />
      : page.sections.map((section, index) => <ContentSection key={section.heading} section={section} index={index} />)}
    <LegalNotice review={page.legalReview} />
    {page.faqs.length > 0 && <FaqAccordion faqs={page.faqs} />}
    {page.related.length > 0 && <RelatedLinks page={page} />}
    <CtaBand label={page.hero.ctaLabel} />
  </PageShell>;
}
