import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { InquiryForm } from '@/components/InquiryForm';

const ContactSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="contact" className="py-20 md:py-32 min-h-screen flex items-center bg-[#F3F3F3]">
      <div className="max-w-[95%] mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-20">
        <div ref={ref} className={`space-y-8 md:space-y-12 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'} transition-all duration-1000`}>
          <h2 className="text-6xl md:text-9xl font-bold tracking-tighter leading-[0.8]">LET'S<br/>WORK<br/>TOGETHER</h2>
          <div className="space-y-4 font-mono text-base md:text-lg">
            <p>websitter.in@gmail.com</p>
            <p>+91 6301251516</p>
            <div className="flex flex-wrap gap-4 md:gap-6 pt-5 md:pt-8">
              {[{ label: 'TWITTER', href: '#' }, { label: 'LINKEDIN', href: '#' }, { label: 'FACEBOOK', href: 'https://www.facebook.com/websitter.in/' }, { label: 'INSTAGRAM', href: 'https://www.instagram.com/websitter.in?igsh=dzVhYWlya2c0Y2Nu' }].map((social) => (
                <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className="hover:text-[#ccff00] hover:underline decoration-[#ccff00] underline-offset-4 transition-all">{social.label}</a>
              ))}
            </div>
          </div>
        </div>
        <div className={`bg-white p-6 sm:p-8 md:p-12 rounded-[24px] md:rounded-[32px] shadow-sm ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'} transition-all duration-1000 delay-200`}>
          <InquiryForm />
        </div>
      </div>
    </section>
  );
};

export default ContactSection;