import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Menu, Search, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { site } from '../../content/site';
import { megaMenuRouteCount, megaMenuSections } from './megaMenuData';

const quickLinks = [
  { label: 'All Services', to: '/services/' },
  { label: 'Packages', to: '/packages/' },
  { label: 'Industries', to: '/industries/' },
  { label: 'Areas We Serve', to: '/areas-we-serve/' },
  { label: 'Free Audit', to: '/free-digital-audit/' },
  { label: 'Full Sitemap', to: '/sitemap/' },
];

const mainLinks = [
  { label: 'Work', to: '/portfolio/' },
  { label: 'About', to: '/about-us/' },
  { label: 'Contact', to: '/contact-us/' },
];

const normalizePath = (path: string) => path.replace(/\/$/, '') || '/';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDesktopMenuOpen, setIsDesktopMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const location = useLocation();
  const desktopSearchRef = useRef<HTMLInputElement>(null);

  const filteredSections = useMemo(() => {
    const query = searchTerm.trim().toLocaleLowerCase();
    if (!query) return megaMenuSections;

    return megaMenuSections
      .map((section) => ({
        ...section,
        routes: section.routes.filter((route) => `${route.name} ${route.path}`.toLocaleLowerCase().includes(query)),
      }))
      .filter((section) => section.routes.length > 0);
  }, [searchTerm]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsDesktopMenuOpen(false);
    setSearchTerm('');
  }, [location.pathname]);

  const closeMenus = () => {
    setIsMobileMenuOpen(false);
    setIsDesktopMenuOpen(false);
  };

  const routeLink = (route: (typeof megaMenuSections)[number]['routes'][number], onClick?: () => void) => {
    const isCurrent = normalizePath(location.pathname) === normalizePath(route.path);
    return (
      <Link
        key={route.path}
        to={route.path}
        onClick={onClick}
        aria-current={isCurrent ? 'page' : undefined}
        className={`group flex min-w-0 items-start gap-2 rounded-md px-2 py-2 text-[12px] leading-4 transition-colors hover:bg-[#ccff00] hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8aa900] ${isCurrent ? 'bg-[#ccff00]/70 text-black' : 'text-black/75'}`}
      >
        <span className="mt-[5px] h-1.5 w-1.5 shrink-0 rounded-full bg-black/20 transition-colors group-hover:bg-black" />
        <span className="min-w-0">{route.name}</span>
        <ArrowUpRight className="ml-auto mt-0.5 h-3 w-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-70" aria-hidden="true" />
      </Link>
    );
  };

  const quickLink = (item: (typeof quickLinks)[number], onClick?: () => void, compact = false) => (
    <Link
      key={item.to}
      to={item.to}
      onClick={onClick}
      className={`inline-flex items-center gap-1 rounded-full border border-black/15 bg-white px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-black transition-colors hover:border-[#ccff00] hover:bg-[#ccff00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8aa900] ${compact ? 'w-full justify-between' : ''}`}
    >
      {item.label}<ArrowUpRight className="h-3 w-3" aria-hidden="true" />
    </Link>
  );

  return (
    <nav className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${isScrolled ? 'py-4 mix-blend-difference text-white' : 'py-6 text-black'}`} aria-label="Main navigation">
      <div className="mx-auto flex max-w-[95%] items-center justify-between">
        <Link
          to="/"
          onClick={() => {
            if (location.pathname === '/') window.scrollTo({ top: 0, behavior: 'smooth' });
            closeMenus();
          }}
          className="flex items-center gap-2 text-2xl font-bold tracking-tighter font-sans transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ccff00]"
          aria-label="Websitter home"
        >
          websitter<span className="text-[#ccff00]">.</span>
        </Link>

        <div className="hidden items-center gap-7 md:flex lg:gap-10">
          {mainLinks.slice(0, 2).map((item) => (
            <Link key={item.to} to={item.to} className="font-mono text-xs uppercase tracking-[0.16em] transition-colors hover:text-[#9ab600] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ccff00]">
              {item.label}
            </Link>
          ))}

          <Popover open={isDesktopMenuOpen} onOpenChange={setIsDesktopMenuOpen}>
            <PopoverTrigger asChild>
              <button
                type="button"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] transition-colors hover:text-[#9ab600] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ccff00]"
                aria-label="Explore all pages"
              >
                Explore
                <ChevronDown className={`h-3.5 w-3.5 transition-transform ${isDesktopMenuOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
            </PopoverTrigger>
            <PopoverContent
              align="center"
              side="bottom"
              sideOffset={14}
              onOpenAutoFocus={(event) => {
                event.preventDefault();
                desktopSearchRef.current?.focus();
              }}
              className="w-[min(95vw,1280px)] overflow-hidden rounded-xl border border-black/10 bg-[#f3f3f3] p-0 text-black shadow-[0_28px_80px_rgba(0,0,0,0.3)]"
            >
              <div className="flex max-h-[min(78vh,760px)] flex-col">
                <div className="flex items-start justify-between gap-6 bg-black px-6 py-5 text-white md:px-8">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#ccff00]">Explore Websitter</p>
                    <h2 className="mt-1 text-xl font-semibold tracking-tight">Find the right page</h2>
                    <p className="mt-1 text-sm text-white/60">Browse all {megaMenuRouteCount} pages by service, market, or resource.</p>
                  </div>
                  <Link to="/sitemap/" onClick={closeMenus} className="hidden items-center gap-2 rounded-full border border-white/25 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white transition-colors hover:border-[#ccff00] hover:bg-[#ccff00] hover:text-black sm:inline-flex">
                    Full sitemap<ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className="border-b border-black/10 bg-white px-5 py-4 md:px-8">
                  <label className="flex items-center gap-3 rounded-lg border border-black/10 bg-[#f7f7f7] px-4 py-3 focus-within:border-[#a9c600] focus-within:ring-2 focus-within:ring-[#ccff00]/50">
                    <Search className="h-4 w-4 shrink-0 text-black/45" aria-hidden="true" />
                    <input
                      ref={desktopSearchRef}
                      type="search"
                      value={searchTerm}
                      onChange={(event) => setSearchTerm(event.target.value)}
                      placeholder="Search services, industries, locations, guides…"
                      aria-label="Search all Websitter pages"
                      className="w-full bg-transparent text-sm outline-none placeholder:text-black/40"
                    />
                    <span className="hidden whitespace-nowrap font-mono text-[9px] uppercase tracking-widest text-black/35 lg:inline">{megaMenuRouteCount} routes</span>
                  </label>
                  <div className="mt-3 flex flex-wrap gap-2">{quickLinks.map((item) => quickLink(item, closeMenus))}</div>
                </div>

                <div className="min-h-0 overflow-y-auto p-4 md:p-6">
                  {filteredSections.length ? (
                    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                      {filteredSections.map((section) => (
                        <section key={section.id} aria-labelledby={`desktop-menu-${section.id}`} className="min-w-0 rounded-lg border border-black/10 bg-white p-3 md:p-4">
                          <div className="mb-2 border-b border-black/10 pb-3">
                            <h3 id={`desktop-menu-${section.id}`} className="font-mono text-[11px] font-semibold uppercase tracking-[0.13em]">{section.title}</h3>
                            <p className="mt-1 text-[11px] text-black/50">{section.description}</p>
                          </div>
                          <div className={`grid gap-0.5 ${section.routes.length > 12 ? 'lg:grid-cols-2' : 'grid-cols-1'}`}>
                            {section.routes.map((route) => routeLink(route, closeMenus))}
                          </div>
                        </section>
                      ))}
                    </div>
                  ) : (
                    <div className="rounded-lg border border-dashed border-black/20 bg-white p-10 text-center">
                      <p className="font-mono text-xs uppercase tracking-widest text-black/50">No pages found</p>
                      <button type="button" onClick={() => setSearchTerm('')} className="mt-3 text-sm underline underline-offset-4">Clear search</button>
                    </div>
                  )}
                </div>
              </div>
            </PopoverContent>
          </Popover>

          <Link to={mainLinks[2].to} className="font-mono text-xs uppercase tracking-[0.16em] transition-colors hover:text-[#9ab600] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ccff00]">
            {mainLinks[2].label}
          </Link>
        </div>

        <div className="flex items-center gap-4" style={{ isolation: 'isolate', mixBlendMode: 'normal' }}>
          <Button asChild className="hidden rounded-full bg-white px-6 py-6 font-mono text-xs text-black hover:bg-[#ccff00] hover:text-black md:inline-flex">
            <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer">LET&apos;S TALK</a>
          </Button>
          <button
            id="mobile-menu-toggle"
            type="button"
            className="rounded-full p-2 text-current transition-colors hover:bg-[#ccff00] hover:text-black focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ccff00] md:hidden"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-controls="mobile-nav-menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <Dialog open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
        {isMobileMenuOpen && (
          <DialogContent id="mobile-nav-menu" className="fixed inset-x-0 top-0 z-[60] max-h-[100dvh] w-full translate-x-0 translate-y-0 overflow-y-auto rounded-none border-0 bg-[#f3f3f3] px-4 pb-8 pt-20 text-black shadow-2xl duration-200 md:hidden">
            <DialogTitle className="sr-only">Explore all Websitter pages</DialogTitle>
            <DialogDescription className="sr-only">Search or browse services, industries, locations, packages and resources.</DialogDescription>
            <div className="mb-4 grid grid-cols-3 gap-2">
              {mainLinks.map((item) => (
                <Link key={item.to} to={item.to} onClick={closeMenus} className="rounded-md border border-black/10 bg-white px-3 py-3 text-center font-mono text-[10px] uppercase tracking-[0.12em] transition-colors hover:bg-[#ccff00]">
                  {item.label}
                </Link>
              ))}
            </div>

            <label className="flex items-center gap-3 rounded-lg border border-black/15 bg-white px-4 py-3 focus-within:border-[#a9c600] focus-within:ring-2 focus-within:ring-[#ccff00]/50">
              <Search className="h-4 w-4 shrink-0 text-black/45" aria-hidden="true" />
              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search all pages…"
                aria-label="Search all Websitter pages"
                className="w-full bg-transparent text-sm outline-none placeholder:text-black/40"
              />
            </label>

            <div className="my-4 flex flex-wrap gap-2">{quickLinks.map((item) => quickLink(item, closeMenus))}</div>

            {filteredSections.length ? (
              <Accordion type="multiple" className="border-t border-black/10">
                {filteredSections.map((section) => (
                  <AccordionItem key={section.id} value={section.id} className="border-black/10">
                    <AccordionTrigger className="py-4 text-left hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8aa900]">
                      <span>
                        <span className="block font-mono text-xs uppercase tracking-[0.13em]">{section.title}</span>
                        <span className="mt-1 block text-xs font-normal text-black/50">{section.description} · {section.routes.length}</span>
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="pb-3">
                      <div className="grid gap-1 sm:grid-cols-2">{section.routes.map((route) => routeLink(route, closeMenus))}</div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            ) : (
              <p className="py-8 text-center font-mono text-xs uppercase tracking-widest text-black/50">No pages found. Try another search.</p>
            )}

            <Button asChild className="mt-5 w-full rounded-full bg-black py-6 font-mono text-xs tracking-widest text-white hover:bg-[#ccff00] hover:text-black">
              <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" onClick={closeMenus}>LET&apos;S TALK</a>
            </Button>
          </DialogContent>
        )}
      </Dialog>
    </nav>
  );
};

export default Navigation;
