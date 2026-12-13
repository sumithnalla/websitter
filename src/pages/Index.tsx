import { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import PortfolioSection from '@/components/PortfolioSection';
import PricingSection from '@/components/PricingSection';
import ServicesSection from '@/components/ServicesSection';
import AboutSection from '@/components/AboutSection';
import ContactSection from '@/components/ContactSection';
import { makeImageTransparent } from '@/lib/imageUtils';

export default function Index() {
  const [footerLogoSrc, setFooterLogoSrc] = useState('/images/notransp.png');

  useEffect(() => {
    // Process and save transparent versions on the filesystem during development
    makeImageTransparent('/images/transp.jpeg', 45).then((processedSrc) => {
      if (processedSrc.startsWith('data:')) {
        fetch('/api/save-image', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ base64Data: processedSrc, filename: 'transp.png' })
        }).catch(err => console.log("Failed to auto-save transp.png:", err));
      }
    });

    makeImageTransparent('/images/notransp.jpeg', 45).then((processedSrc) => {
      // Set processed state first as immediate fallback
      setFooterLogoSrc(processedSrc);
      
      if (processedSrc.startsWith('data:')) {
        fetch('/api/save-image', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ base64Data: processedSrc, filename: 'notransp.png' })
        }).then(() => {
          // Once saved, point directly to the static png file
          setFooterLogoSrc('/images/notransp.png');
        }).catch(err => console.log("Failed to auto-save notransp.png:", err));
      }
    });
  }, []);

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
                src={footerLogoSrc}
                alt="Websitter Logo"
                className="align-middle translate-y-[2px]"
                style={{ height: '1.5rem', width: 'auto', objectFit: 'contain' }}
                onError={(e) => {
                  // If transparent PNG does not exist yet on disk, fallback to JPEG
                  e.currentTarget.src = '/images/notransp.jpeg';
                }}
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