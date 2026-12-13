import PageShell from '@/components/layout/PageShell';
import AboutSection from '@/components/home/AboutSection';
import ContactSection from '@/components/home/ContactSection';
import HeroSection from '@/components/home/HeroSection';
import PortfolioSection from '@/components/home/PortfolioSection';
import PricingSection from '@/components/home/PricingSection';
import ServicesSection from '@/components/home/ServicesSection';

export default function HomePage() {
  return (
    <PageShell>
      <HeroSection />
      <PortfolioSection />
      <PricingSection />
      <ServicesSection />
      <AboutSection />
      <ContactSection />
    </PageShell>
  );
}
