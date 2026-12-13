import { routeManifest, type RouteManifestEntry } from '../../content/routes';

type MenuSectionDefinition = {
  id: string;
  title: string;
  description: string;
  groups: string[];
};

export type MegaMenuSection = MenuSectionDefinition & {
  routes: RouteManifestEntry[];
};

const definitions: MenuSectionDefinition[] = [
  { id: 'digital-marketing', title: 'Digital Marketing', description: 'Search, ads, social and growth', groups: ['digital-marketing'] },
  { id: 'website-services', title: 'Websites & Apps', description: 'Design, development and support', groups: ['website-services'] },
  { id: 'video-creative', title: 'Video & Creative', description: 'Video, identity and content', groups: ['video-creative'] },
  { id: 'business-solutions', title: 'Business Solutions', description: 'Tools and services for operations', groups: ['business-solutions'] },
  { id: 'packages', title: 'Packages', description: 'Clear starting points for projects', groups: ['packages'] },
  { id: 'industries', title: 'Industries', description: 'Explore sector pages', groups: ['industries'] },
  { id: 'locations', title: 'Areas We Serve', description: 'Browse Hyderabad and nearby areas', groups: ['locations'] },
  { id: 'resources', title: 'Company & Resources', description: 'Guides, company pages and policies', groups: ['core', 'blog', 'legal'] },
];

export const megaMenuSections: MegaMenuSection[] = definitions.map((section) => ({
  ...section,
  routes: routeManifest.filter((route) => section.groups.includes(route.group)),
}));

export const megaMenuRouteCount = routeManifest.length;
