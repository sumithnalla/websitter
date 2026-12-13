import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Check } from 'lucide-react';
import { site } from '../../content/site';

const pricingPlans = [
  {
    title: "Business Website",
    price: "₹15,000",
    period: "onwards",
    description: "Professional business presence that converts visitors into clients.",
    features: [
      "Up to 8 pages",
      "Responsive & Mobile Optimized",
      "SEO Friendly Structure",
      "Contact Form Integration",
      "Google Maps Integration",
      "3 Months Support",
    ],
    highlight: false,
  },
  {
    title: "E-Commerce Website",
    price: "₹35,000",
    period: "onwards",
    description: "Full-featured online store ready to scale your business globally.",
    features: [
      "Unlimited Products",
      "Payment Gateway Integration",
      "Order Management Dashboard",
      "Inventory Tracking",
      "Mobile Optimized",
      "6 Months Support",
    ],
    highlight: true,
  },
  {
    title: "Portfolio Website",
    price: "₹5,000",
    period: "onwards",
    description: "Stunning personal portfolio to showcase your work and attract clients.",
    features: [
      "Up to 5 pages",
      "Custom Animations",
      "Project Showcase Gallery",
      "Contact Form",
      "Mobile Optimized",
      "2 Months Support",
    ],
    highlight: false,
  },
  {
    title: "Landing Page",
    price: "₹5,000",
    period: "onwards",
    description: "High-converting single page designed to capture leads and drive sales.",
    features: [
      "Single Page Design",
      "CTA Optimization",
      "Lead Capture Form",
      "Fast Load Speed",
      "Mobile Optimized",
      "1 Month Support",
    ],
    highlight: false,
  },
  {
    title: "SEO Services",
    price: "₹8,000",
    period: "/ month",
    description: "Dominate search rankings and drive organic traffic to your website.",
    features: [
      "Keyword Research & Strategy",
      "On-Page & Off-Page SEO",
      "Technical SEO Audit",
      "Monthly Performance Report",
      "Backlink Building",
      "Google Analytics Setup",
    ],
    highlight: false,
  },
  {
    title: "Digital Marketing",
    price: "",
    period: "",
    description: "Complete digital marketing to grow your brand across all channels.",
    features: [
      "Social Media Management",
      "Paid Ads (Google & Meta)",
      "Content Creation",
      "Email Marketing",
      "Monthly Analytics Report",
      "Brand Strategy",
    ],
    highlight: false,
  },
];

const PricingSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="pricing" className="py-32 bg-[#F3F3F3]">
      <div className="max-w-[95%] mx-auto">
        <div className="flex justify-between items-end mb-20 border-b border-black/10 pb-8">
          <h2 className="text-6xl md:text-8xl font-bold tracking-tighter text-black">
            HOW DO WE<br/>CHARGE?
          </h2>
          <span className="font-mono text-sm hidden md:block">(TRANSPARENT PRICING)</span>
        </div>

        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {pricingPlans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-[24px] overflow-hidden transition-all duration-500 ease-out cursor-pointer group ${
                plan.highlight
                  ? 'bg-black text-white shadow-2xl scale-[1.02]'
                  : 'bg-white text-black shadow-sm hover:shadow-xl'
              } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {plan.highlight && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-[#ccff00]" />
              )}
              <div className="p-8 md:p-10">
                {/* Popular Badge */}
                {plan.highlight && (
                  <div className="inline-flex items-center bg-[#ccff00] text-black text-xs font-mono uppercase tracking-widest px-3 py-1 rounded-full mb-6">
                    Most Popular
                  </div>
                )}

                {/* Title */}
                <h3 className={`text-xl font-bold tracking-tight mb-2 font-sans ${plan.highlight ? 'text-white' : 'text-black'}`}>
                  {plan.title}
                </h3>

                {/* Price */}
                <div className="flex items-end gap-2 mb-4">
                  {plan.price ? (
                    <>
                      <span className={`text-5xl font-bold tracking-tighter font-sans ${plan.highlight ? 'text-[#ccff00]' : 'text-black'}`}>
                        {plan.price}
                      </span>
                      <span className={`font-mono text-sm mb-2 ${plan.highlight ? 'text-gray-400' : 'text-gray-500'}`}>
                        {plan.period}
                      </span>
                    </>
                  ) : (
                    <span className={`text-3xl font-bold tracking-tighter font-sans ${plan.highlight ? 'text-[#ccff00]' : 'text-black'}`}>
                      Contact Us
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className={`font-mono text-sm leading-relaxed mb-8 ${plan.highlight ? 'text-gray-400' : 'text-gray-500'}`}>
                  {plan.description}
                </p>

                {/* Divider */}
                <div className={`border-t mb-8 ${plan.highlight ? 'border-white/10' : 'border-gray-100'}`} />

                {/* Features */}
                <ul className="space-y-4 mb-10">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${plan.highlight ? 'bg-[#ccff00]' : 'bg-black'}`}>
                        <Check size={12} className={plan.highlight ? 'text-black' : 'text-white'} />
                      </div>
                      <span className={`font-mono text-sm ${plan.highlight ? 'text-gray-300' : 'text-gray-600'}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <a
                  href={`${site.whatsappUrl}?text=${encodeURIComponent(`Hi, I'm interested in your ${plan.title} service. Can we discuss?`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full rounded-full py-4 text-sm font-mono uppercase tracking-widest transition-all duration-300 text-center block ${
                    plan.highlight
                      ? 'bg-[#ccff00] text-black hover:bg-white hover:text-black'
                      : 'bg-black text-white hover:bg-[#ccff00] hover:text-black'
                  }`}
                >
                  Contact Us
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
};

export default PricingSection;
