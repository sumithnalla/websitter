import PageShell from '@/components/layout/PageShell';
import { AnswerBlock, BreadcrumbBar, CtaBand, ContentSection, FaqAccordion, LegalNotice, PageHero, RelatedLinks, ArticleBody } from '@/components/sections/PageSections';
import { PageData } from '../types/page';
import { routeManifest } from '../content/routes';
import { pageImages } from '../content/shared/images';

export default function ContentPage({ page }: { page: PageData }) {
  return <PageShell>
    {page.template !== 'HubPage' && <BreadcrumbBar page={page} />}
    <PageHero page={page} />
    {pageImages[page.path] && <figure className="px-[5%] py-10 md:py-14"><img className="mx-auto w-full max-w-6xl rounded-3xl border border-black/10" src={pageImages[page.path].src} srcSet={pageImages[page.path].srcSet} sizes="(max-width: 768px) 90vw, 1152px" alt={pageImages[page.path].alt} width={pageImages[page.path].width} height={pageImages[page.path].height} loading="eager" fetchPriority="high" decoding="async" /><figcaption className="mx-auto mt-3 max-w-6xl font-mono text-xs text-gray-600">Illustrative interface concept. Names and data shown are fictional.</figcaption></figure>}
    {page.template !== 'LegalPage' && <AnswerBlock answer={page.answer} />}
    {page.template === 'HubPage' && <section className="px-[5%] py-16 md:py-24 bg-white"><div className="max-w-6xl mx-auto"><p className="font-mono text-xs uppercase tracking-widest text-gray-600 mb-4">Explore the services</p><h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-8">WHAT WE CAN HELP WITH</h2><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">{routeManifest.filter((route) => route.parent === page.path).map((route) => <a key={route.path} href={route.path} className="rounded-2xl border border-black/10 p-5 hover:bg-[#ccff00]"><span className="font-mono text-xs uppercase text-gray-600">{route.group}</span><span className="mt-3 block font-bold">{route.name} <span aria-hidden="true">↗</span></span></a>)}</div></div></section>}
    {page.template === 'BlogPostPage'
      ? <ArticleBody page={page} sections={page.sections} />
      : page.sections.map((section, index) => <ContentSection key={section.heading} section={section} index={index} />)}
    <LegalNotice review={page.legalReview} />
    {page.faqs.length > 0 && <FaqAccordion faqs={page.faqs} />}
    {page.related.length > 0 && <RelatedLinks page={page} />}
    <CtaBand label={page.hero.ctaLabel} />
  </PageShell>;
}
