export type TemplateName = 'ServicePage' | 'HubPage' | 'PackagePage' | 'IndustryPage' | 'LocationPage' | 'LegalPage' | 'BlogPostPage' | 'CorePage' | 'AuditLandingPage' | 'PortfolioPage';

export type PageSection = {
  type?: 'featureGrid' | 'processSteps' | 'deliverablesList' | 'packageCards' | 'comparisonTable' | 'mockupShowcase' | 'locationFacts' | 'industryChallenges' | 'statsRow' | 'projectStrip' | 'articleBody' | 'legalBody';
  heading: string;
  intro?: string;
  paragraphs?: string[];
  items?: { title: string; body: string }[];
  steps?: { title: string; body: string }[];
  bullets?: string[];
  table?: { heading: string; cells: string[] }[];
  links?: { label: string; href: string }[];
  stats?: { value: string; label: string }[];
  image?: { src: string; alt: string; width: number; height: number; caption: string };
};

export type PageData = {
  path: string;
  template: TemplateName;
  seo: { title: string; description: string; primaryKeyword: string; secondaryKeywords: string[]; ogImage: string; noindex?: boolean };
  hero: { eyebrow: string; h1: string; sub: string; ctaLabel: string };
  answer: string;
  sections: PageSection[];
  faqs: { q: string; a: string }[];
  related: string[];
  images: { src: string; alt: string; width: number; height: number }[];
  updated: string;
  legalReview?: boolean;
};
