import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Route, Routes, useLocation } from 'react-router-dom';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Toaster } from '@/components/ui/sonner';
import PageShell from '@/components/layout/PageShell';
import { getRouteByPath } from '../content/routes';
import Head, { createPageMeta } from '../seo/Head';
import Analytics from './Analytics';
import HomePage from '../pages/home/HomePage';
import ManifestPage from '../pages/ManifestPage';
import NotFoundPage from '../pages/NotFound';
import ContentPage from '../templates/ContentPage';
import { getPageData } from '../content/pageData';
import BlogIndexPage from '../templates/BlogIndexPage';

const queryClient = new QueryClient();

function RouteContent() {
  const location = useLocation();
  const route = getRouteByPath(location.pathname);
  const page = route ? getPageData(route.path) : undefined;
  const meta = createPageMeta(route, location.pathname, page);

  return (
    <>
      <Head meta={meta} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="*"
          element={page ? <ContentPage page={page} /> : route?.template === 'BlogIndexPage' ? <BlogIndexPage /> : route ? <PageShell><ManifestPage route={route} /></PageShell> : <NotFoundPage />}
        />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Analytics />
        <RouteContent />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
