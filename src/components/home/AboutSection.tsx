import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const AboutSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="about" className="py-32 bg-white rounded-[40px] mx-4 md:mx-8 my-20">
      <div className="max-w-[90%] mx-auto">
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          <div className="lg:col-span-4">
            <h2 className="text-sm font-mono uppercase tracking-widest text-gray-500 mb-8">
              (About Us)
            </h2>
            <div className={`aspect-[3/4] rounded-2xl overflow-hidden bg-gray-100 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'} transition-all duration-1000`}>
              <img
                src="/images/portfolio/profileimage.jpg"
                alt="Websitter team discussing a project"
                width={1200}
                height={1200}
                loading="lazy"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </div>

          <div className="lg:col-span-8 flex flex-col justify-between">
            <div className={`space-y-8 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'} transition-all duration-1000 delay-200`}>
              <h3 className="text-4xl md:text-6xl font-bold leading-tight tracking-tight">
                We are a creative team that bridges the gap between <span className="text-[#ccff00] bg-black px-2">design</span> and <span className="text-[#ccff00] bg-black px-2">technology</span>.
              </h3>
              <p className="text-xl text-gray-600 leading-relaxed max-w-2xl font-mono">
                With over 5 years of experience, we specialize in building immersive web experiences that are not just functional, but memorable. Our approach combines Swiss design principles with cutting-edge web technologies.
              </p>
            </div>

            <div className={`grid grid-cols-2 md:grid-cols-3 gap-8 mt-16 border-t border-gray-100 pt-16 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'} transition-all duration-1000 delay-400`}>
              <div>
                <h4 className="font-mono text-xs uppercase text-gray-400 mb-4">Frontend</h4>
                <ul className="space-y-2 font-bold text-lg">
                  <li>React / Next.js</li>
                  <li>TypeScript</li>
                  <li>Tailwind CSS</li>
                  <li>WebGL / Three.js</li>
                </ul>
              </div>
              <div>
                <h4 className="font-mono text-xs uppercase text-gray-400 mb-4">Design</h4>
                <ul className="space-y-2 font-bold text-lg">
                  <li>Figma</li>
                  <li>Motion Design</li>
                  <li>Prototyping</li>
                  <li>Design Systems</li>
                </ul>
              </div>
              <div>
                <h4 className="font-mono text-xs uppercase text-gray-400 mb-4">Backend</h4>
                <ul className="space-y-2 font-bold text-lg">
                  <li>Node.js</li>
                  <li>PostgreSQL</li>
                  <li>Supabase</li>
                  <li>AWS</li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;


