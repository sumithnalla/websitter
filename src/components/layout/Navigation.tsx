import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { site } from '../../content/site';
import { megaMenuCategories } from './megaMenuData';

const mainLinks = [
  { label: 'Work', to: '/portfolio/' },
  { label: 'About', to: '/about-us/' },
  { label: 'Industries', to: '/industries/' },
  { label: 'Packages', to: '/packages/' },
  { label: 'Contact', to: '/contact-us/' },
];

const normalizePath = (path: string) => path.replace(/\/$/, '') || '/';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDesktopMenuOpen, setIsDesktopMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsDesktopMenuOpen(false);
  }, [location.pathname]);

  const closeMenus = () => {
    setIsMobileMenuOpen(false);
    setIsDesktopMenuOpen(false);
  };

  const routeLink = (route: (typeof megaMenuCategories)[number]['routes'][number], onClick?: () => void) => {
    const isCurrent = normalizePath(location.pathname) === normalizePath(route.path);
    return (
      <Link
        key={route.path}
        to={route.path}
        onClick={onClick}
        aria-current={isCurrent ? 'page' : undefined}
        className={`group flex min-w-0 items-start gap-2 rounded-md px-2.5 py-2 text-[13px] leading-5 transition-colors hover:bg-[#ccff00]/60 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8aa900] ${isCurrent ? 'bg-[#ccff00]/60 text-black' : 'text-black/75'}`}
      >
        <span className="min-w-0">{route.name}</span>
        <ArrowUpRight className="ml-auto mt-1 h-3 w-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-70" aria-hidden="true" />
      </Link>
    );
  };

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

        <div className="hidden items-center gap-5 lg:flex xl:gap-7">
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
                aria-label="Browse services"
              >
                Services
                <ChevronDown className={`h-3.5 w-3.5 transition-transform ${isDesktopMenuOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
            </PopoverTrigger>
            <PopoverContent
              align="center"
              side="bottom"
              sideOffset={14}
              className="w-[min(96vw,1180px)] overflow-hidden rounded-[22px] border border-[#ccff00]/70 bg-white p-0 text-black shadow-[0_24px_70px_rgba(0,0,0,0.2)]"
            >
              <div className="p-5 sm:p-7 lg:p-8">
                <div className="grid gap-x-7 gap-y-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8">
                  {megaMenuCategories.map((category) => {
                    const Icon = category.icon;
                    return (
                      <section key={category.id} aria-labelledby={`desktop-menu-${category.id}`} className="min-w-0">
                        <Link
                          to={category.to}
                          onClick={closeMenus}
                          id={`desktop-menu-${category.id}`}
                          className="mb-3 flex min-h-12 items-center gap-3 border-b border-black/10 pb-3 text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8aa900]"
                        >
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#ccff00]">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <span className="text-[11px] font-semibold uppercase tracking-[0.14em]">{category.title}</span>
                          <ArrowUpRight className="ml-auto h-3.5 w-3.5 shrink-0 text-black/45" aria-hidden="true" />
                        </Link>
                        <div className="grid gap-0.5">
                          {category.routes.map((route) => routeLink(route, closeMenus))}
                        </div>
                      </section>
                    );
                  })}
                </div>

                <div className="mt-7 flex flex-col items-start justify-between gap-4 border-t border-black/10 pt-5 sm:flex-row sm:items-center">
                  <p className="text-sm font-medium text-black/65">Not sure where to start? We’ll map the right mix for your goals.</p>
                  <Link to="/free-digital-audit/" onClick={closeMenus} className="inline-flex items-center gap-2 rounded-full bg-[#ccff00] px-5 py-3 text-xs font-semibold text-black transition-colors hover:bg-black hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8aa900]">
                    Get a free audit<ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </PopoverContent>
          </Popover>

          {mainLinks.slice(2).map((item) => (
            <Link key={item.to} to={item.to} className="font-mono text-xs uppercase tracking-[0.16em] transition-colors hover:text-[#9ab600] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ccff00]">
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4" style={{ isolation: 'isolate', mixBlendMode: 'normal' }}>
          <Button asChild className="hidden rounded-full bg-white px-6 py-6 font-mono text-xs text-black hover:bg-[#ccff00] hover:text-black md:inline-flex">
            <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer">LET&apos;S TALK</a>
          </Button>
          <button
            id="mobile-menu-toggle"
            type="button"
            className="rounded-full p-2 text-current transition-colors hover:bg-[#ccff00] hover:text-black focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ccff00] lg:hidden"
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
          <DialogContent id="mobile-nav-menu" className="fixed inset-x-0 top-0 z-[60] max-h-[100dvh] w-full translate-x-0 translate-y-0 overflow-y-auto rounded-none border-0 bg-white px-4 pb-8 pt-20 text-black shadow-2xl duration-200 lg:hidden">
            <DialogTitle className="sr-only">Browse Websitter</DialogTitle>
            <DialogDescription className="sr-only">Browse services, industries and packages.</DialogDescription>
            <div className="mb-5 grid grid-cols-2 gap-2">
              {mainLinks.map((item) => (
                <Link key={item.to} to={item.to} onClick={closeMenus} className="rounded-md border border-black/10 bg-white px-3 py-3 text-center font-mono text-[10px] uppercase tracking-[0.12em] transition-colors hover:bg-[#ccff00]">
                  {item.label}
                </Link>
              ))}
            </div>

            <Accordion type="multiple" className="border-t border-black/10">
              {megaMenuCategories.map((category) => {
                const Icon = category.icon;
                return (
                  <AccordionItem key={category.id} value={category.id} className="border-black/10">
                    <AccordionTrigger className="py-4 text-left hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8aa900]">
                      <span>
                        <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em]">
                          <Icon className="h-4 w-4" aria-hidden="true" />{category.title}
                        </span>
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="pb-3">
                      <div className="grid gap-1">
                        <Link to={category.to} onClick={closeMenus} className="rounded-md px-2.5 py-2 text-xs font-semibold text-black underline decoration-[#ccff00] decoration-2 underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8aa900]">
                          View all {category.title}
                        </Link>
                        {category.routes.map((route) => routeLink(route, closeMenus))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>

            <Button asChild className="mt-5 w-full rounded-full bg-[#ccff00] py-6 font-mono text-xs tracking-widest text-black hover:bg-black hover:text-white">
              <Link to="/free-digital-audit/" onClick={closeMenus}>GET A FREE AUDIT</Link>
            </Button>
          </DialogContent>
        )}
      </Dialog>
    </nav>
  );
};

export default Navigation;
