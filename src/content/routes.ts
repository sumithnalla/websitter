import manifest from '../../md files/routes.manifest.json';

export type RouteManifestEntry = {
  path: string;
  name: string;
  priority: 'P1' | 'P2' | 'P3';
  group: string;
  template: string;
  parent: string | null;
  note?: string;
};

export const routeManifest = manifest as RouteManifestEntry[];

export function normalizePath(path: string) {
  const pathname = path.split(/[?#]/, 1)[0] || '/';
  const compact = pathname.replace(/\/{2,}/g, '/');
  return compact === '/' ? '/' : `/${compact.replace(/^\/+|\/+$/g, '')}/`;
}

export function getRouteByPath(path: string) {
  const normalized = normalizePath(path);
  return routeManifest.find((route) => route.path === normalized);
}
