const services = [
  "CREATIVE DEVELOPMENT", "UI/UX DESIGN", "WEBGL", "INTERACTION DESIGN", 
  "FRONTEND ARCHITECTURE", "MOTION GRAPHICS", "BRAND IDENTITY", "ECOMMERCE"
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-32 bg-black text-[#F3F3F3] overflow-hidden">
      <div className="mb-16 px-[2.5%]">
        <p className="font-mono text-[#ccff00] mb-4">// CAPABILITIES</p>
        <h2 className="text-4xl md:text-6xl font-bold max-w-3xl leading-tight">
          We help brands stand out through <span className="text-[#ccff00]">immersive</span> digital experiences.
        </h2>
      </div>

      <div className="relative flex overflow-x-hidden py-12 border-y border-white/10 bg-black/50">
        <div className="animate-marquee websitter-marquee whitespace-nowrap flex items-center">
          {/* First Loop */}
          {services.map((service, index) => (
            <span key={index} className="mx-8 text-6xl md:text-8xl font-bold tracking-tighter hover:text-transparent hover:stroke-white hover:bg-clip-text hover:bg-gradient-to-r hover:from-[#ccff00] hover:to-white transition-all cursor-default select-none">
              {service} <span className="text-[#ccff00] text-4xl align-middle mx-4">•</span>
            </span>
          ))}
          {/* Second Loop for seamless effect */}
          {services.map((service, index) => (
            <span key={`duplicate-${index}`} className="mx-8 text-6xl md:text-8xl font-bold tracking-tighter hover:text-transparent hover:stroke-white hover:bg-clip-text hover:bg-gradient-to-r hover:from-[#ccff00] hover:to-white transition-all cursor-default select-none">
              {service} <span className="text-[#ccff00] text-4xl align-middle mx-4">•</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
