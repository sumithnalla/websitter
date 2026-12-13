import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import PortfolioSection from '@/components/PortfolioSection';
import PricingSection from '@/components/PricingSection';
import ServicesSection from '@/components/ServicesSection';
import AboutSection from '@/components/AboutSection';
import ContactSection from '@/components/ContactSection';

export default function Index() {
  return (
    <div className="min-h-screen bg-[#F3F3F3] text-black selection:bg-[#ccff00] selection:text-black">
      {/* Fixed Grid Background */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-grid-pattern opacity-100" />
      
      <div className="relative z-10">
        <Navigation />
        <HeroSection />
        <PortfolioSection />
        <PricingSection />
        <ServicesSection />
        <AboutSection />
        <ContactSection />
        
        <footer className="bg-black text-white py-12 border-t border-white/10">
          <div className="max-w-[95%] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-1">
              <div className="text-2xl font-bold tracking-tighter">
                websitter<span className="text-[#ccff00]">.</span>
              </div>
              <img
                src="/images/notransp.png"
                width={1024}
                height={1024}
                alt="Websitter Logo"
                className="align-middle translate-y-[2px]"
                style={{ height: '1.5rem', width: 'auto', objectFit: 'contain' }}
              />
            </div>
            <div className="flex flex-col md:flex-row items-center gap-6 font-mono text-xs text-gray-500">
              <a href="mailto:websitter.in@gmail.com" className="hover:text-[#ccff00] transition-colors">websitter.in@gmail.com</a>
              <a href="tel:+916301251516" className="hover:text-[#ccff00] transition-colors">+91 6301251516</a>
            </div>
            <p className="font-mono text-xs text-gray-500">
              © 2024 ALL RIGHTS RESERVED.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
