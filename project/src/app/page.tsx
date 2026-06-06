import AboutMaharajSection from '@/components/home/about-maharaj-section';
import AboutWebsiteSection from '@/components/home/about-website-section';
import HeroSection from '@/components/home/hero-section';
import ServicesSection from '@/components/home/services-section';

export default function Home() {
  return (
    <div className="flex flex-col gap-16 md:gap-24">
      <HeroSection />
      <div className="container grid gap-16 md:gap-24">
        <AboutWebsiteSection />
        <AboutMaharajSection />
      </div>
      <ServicesSection />
    </div>
  );
}
