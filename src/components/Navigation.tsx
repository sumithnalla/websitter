import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { makeImageTransparent } from '@/lib/imageUtils';

const navItems = ['Home', 'Work', 'About', 'Contact'];

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [logoSrc, setLogoSrc] = useState('/images/transp.png');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    makeImageTransparent('/images/transp.jpeg', 45).then((processedSrc) => {
      setLogoSrc(processedSrc);
      if (processedSrc.startsWith('data:')) {
        fetch('/api/save-image', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ base64Data: processedSrc, filename: 'transp.png' }) })
          .then(() => setLogoSrc('/images/transp.png'))
          .catch((error) => console.log('Failed to auto-save transp.png:', error));
      }
    });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when tapping anywhere outside
  const closeMobileMenu = useCallback(() => {
    if (isMobileMenuOpen) setIsMobileMenuOpen(false);
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    // Close menu on any tap/click on the page body
    const handleTap = (e: MouseEvent | TouchEvent) => {
      const target = e.target as HTMLElement;
      // Don't close if tapping inside the mobile menu itself
      const mobileMenu = document.getElementById('mobile-nav-menu');
      const menuToggle = document.getElementById('mobile-menu-toggle');
      if (mobileMenu?.contains(target) || menuToggle?.contains(target)) return;
      setIsMobileMenuOpen(false);
    };

    document.addEventListener('click', handleTap, true);
    document.addEventListener('touchstart', handleTap, true);

    return () => {
      document.removeEventListener('click', handleTap, true);
      document.removeEventListener('touchstart', handleTap, true);
    };
  }, [isMobileMenuOpen]);

  const scrollToSection = (item: string) => {
    const sectionId = item.toLowerCase() === 'work' ? 'portfolio' : item.toLowerCase();
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  const logoImage = (className = '') => <img src={logoSrc} alt="Websitter Logo" className={`align-middle ${className}`} style={{ height: '1.5rem', width: 'auto', objectFit: 'contain' }} onError={(event) => { event.currentTarget.src = '/images/transp.jpeg'; }} />;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'py-4 mix-blend-difference text-white' : 'py-6 text-black'}`}>
      <div className="max-w-[95%] mx-auto flex items-center justify-between">
        {/* Logo — clicking it closes the mobile menu */}
        <button
          onClick={() => {
            closeMobileMenu();
            document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="text-2xl font-bold tracking-tighter font-sans transition-colors duration-300 cursor-pointer bg-transparent border-none outline-none"
        >
          websitter<span className="text-[#ccff00]">.</span>
        </button>
        <div className="hidden md:flex items-center space-x-12">
          {navItems.map((item) => <button key={item} onClick={() => scrollToSection(item)} className="text-sm uppercase tracking-widest transition-colors duration-300 hover:text-[#ccff00] font-mono">{item}</button>)}
        </div>
        <div className="flex items-center gap-3" style={{ isolation: 'isolate', mixBlendMode: 'normal' }}>
          <button
            id="mobile-menu-toggle"
            type="button"
            className="md:hidden rounded-full p-2 -m-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ccff00]"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
          >
            {logoImage(`transition-transform duration-500 ease-in-out ${isMobileMenuOpen ? 'rotate-180 scale-x-[-1]' : 'rotate-0 scale-x-100'}`)}
          </button>
          <div className="hidden md:block">{logoImage()}</div>
          <Button asChild className="hidden md:inline-flex rounded-full bg-white text-black hover:bg-[#ccff00] hover:text-black font-mono text-xs px-6 py-6">
            <a href="https://wa.me/916301251516" target="_blank" rel="noopener noreferrer">LET'S TALK</a>
          </Button>
        </div>
      </div>
      <div
        id="mobile-nav-menu"
        className={`absolute right-[2.5%] top-full mt-1 w-56 overflow-hidden border border-[#ccff00] bg-black p-2 shadow-2xl transition-all duration-300 md:hidden ${isMobileMenuOpen ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-3 opacity-0'}`}
      >
        <p className="px-3 py-3 font-mono text-[10px] tracking-[0.2em] text-[#ccff00]">NAVIGATION</p>
        {navItems.map((item, index) => <button key={item} onClick={() => scrollToSection(item)} className="flex w-full items-center justify-between px-3 py-4 text-left font-mono text-sm uppercase tracking-widest text-white transition-colors hover:bg-[#ccff00] hover:text-black"><span>{item}</span><span className="text-xs">0{index + 1}</span></button>)}
      </div>
    </nav>
  );
};

export default Navigation;