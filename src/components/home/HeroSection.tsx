import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ContactModal from '@/components/forms/ContactModal';

const HeroSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <section id="home" className="min-h-screen flex flex-col justify-center pt-20 relative overflow-hidden">
      <div className="max-w-[95%] mx-auto w-full z-10">
        <div ref={ref} className="space-y-0">
          <div className={`transition-all duration-1000 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
            <h1 className="text-massive font-bold text-black leading-[0.85] tracking-tighter">
              BUILDING
            </h1>
          </div>
          <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
            <h1 className="text-massive font-bold text-black leading-[0.85] tracking-tighter pl-[5vw] md:pl-[10vw]">
              DIGITAL
            </h1>
          </div>
          <div className={`transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
            <h1 className="text-massive font-bold text-transparent bg-clip-text bg-gradient-to-r from-black to-gray-500 leading-[0.85] tracking-tighter">
              EXPERIENCES
            </h1>
          </div>
        </div>

        <div className="mt-20 flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
          <div className="max-w-md space-y-6">
            <p className="font-mono text-sm md:text-base text-gray-600 leading-relaxed uppercase tracking-wide">
              // Creative Developer & Designer<br/>
              Based in India<br/>
              Crafting award-winning digital products
            </p>
            
            <div className="relative top-[120px] md:top-0">
              <Button
                onClick={() => setIsContactOpen(true)}
                className="rounded-full bg-black text-white hover:bg-[#ccff00] hover:text-black font-mono text-xs px-8 py-6 tracking-widest transition-all duration-300"
              >
                CONTACT US
              </Button>
            </div>
          </div>
          
          <button
            type="button"
            aria-label="Scroll to selected works"
            className="animate-bounce websitter-bounce inline-flex items-center justify-center self-end md:self-auto border-0 bg-transparent p-0"
            onClick={() => {
              const portfolio = document.getElementById('portfolio');
              if (portfolio) portfolio.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <ArrowDown className="w-12 h-12 text-black cursor-pointer" />
          </button>
        </div>
      </div>
      <ContactModal open={isContactOpen} onOpenChange={setIsContactOpen} />
    </section>
  );
};

export default HeroSection;
