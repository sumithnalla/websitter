import { Code2, Clapperboard, Target, Workflow, type LucideIcon } from 'lucide-react';
import { routeManifest, type RouteManifestEntry } from '../../content/routes';

export type MegaMenuCategory = {
  id: string;
  title: string;
  to: string;
  icon: LucideIcon;
  routes: RouteManifestEntry[];
};

type MegaMenuCategoryDefinition = Omit<MegaMenuCategory, 'routes'> & { paths: string[] };

const categories: MegaMenuCategoryDefinition[] = [
  {
    id: 'marketing',
    title: 'Digital Marketing',
    to: '/digital-marketing-agency-in-hyderabad/',
    icon: Target,
    paths: [
      '/google-ads-agency-in-hyderabad/',
      '/best-seo-agency-in-hyderabad/',
      '/meta-ads-agency-in-hyderabad/',
      '/social-media-marketing-agency-in-hyderabad/',
    ],
  },
  {
    id: 'websites',
    title: 'Websites & Apps',
    to: '/website-development-company-in-hyderabad/',
    icon: Code2,
    paths: [
      '/website-designing-company-in-hyderabad/',
      '/web-development-company-in-hyderabad/',
      '/e-commerce-website-development-company-in-hyderabad/',
      '/web-application-development-company-in-hyderabad/',
      '/mobile-app-development-company-in-hyderabad/',
    ],
  },
  {
    id: 'creative',
    title: 'Video & Creative',
    to: '/video-production-company-in-hyderabad/',
    icon: Clapperboard,
    paths: [
      '/ai-video-production-company-in-hyderabad/',
      '/logo-design-and-branding-company-in-hyderabad/',
      '/graphic-design-services-in-hyderabad/',
      '/ai-content-creation-services/',
    ],
  },
  {
    id: 'business',
    title: 'Business Solutions',
    to: '/digital-growth-partnership/',
    icon: Workflow,
    paths: [
      '/custom-crm-development-company-in-hyderabad/',
      '/business-automation-services-in-hyderabad/',
      '/tax-filing-services-in-hyderabad/',
    ],
  },
];

export const megaMenuCategories: MegaMenuCategory[] = categories.map(({ paths, ...category }) => ({
  ...category,
  routes: paths.flatMap((path) => {
    const route = routeManifest.find((entry) => entry.path === path);
    return route ? [route] : [];
  }),
}));
