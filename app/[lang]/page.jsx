import Navbar from '../../components/sections/Navbar';
import HeroSection from '../../components/sections/HeroSection';
import AboutUsSection from '../../components/sections/AboutUsSection';
import MarqueeSection from '../../components/sections/MarqueeSection';
import StrategicSloutionsSection from '../../components/sections/StrategicSloutionsSection';
import ServicesSection from '../../components/sections/ServicesSection';
import WorksSection from '../../components/sections/WorksSection';
import VisionSection from '../../components/sections/VisionSection';
import OurMissionSection from '../../components/sections/OurMissionSection';
import PricingSection from '../../components/sections/PricingSection';
import TestimonialSection from '../../components/sections/TestimonialSection';
import FaqSection from '../../components/sections/FaqSection';
import CtaSection from '../../components/sections/CtaSection';
import FooterSection from '../../components/sections/FooterSection';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return [
    { lang: 'ru' },
    { lang: 'us' },
    { lang: 'ua' }
  ];
}

export default async function HomePage({ params }) {
  const { lang } = await params;

  if (!['ru', 'us', 'ua'].includes(lang)) {
    notFound();
  }

  return (
    <div className="page-wrapper">
        <Navbar lang={lang} />
        <HeroSection lang={lang} />
        <AboutUsSection lang={lang} />
        <MarqueeSection lang={lang} />
        <StrategicSloutionsSection lang={lang} />
        <ServicesSection lang={lang} />
        <WorksSection lang={lang} />
        <VisionSection lang={lang} />
        <OurMissionSection lang={lang} />
        <PricingSection lang={lang} />
        <TestimonialSection lang={lang} />
        <FaqSection lang={lang} />
        <CtaSection lang={lang} />
        <FooterSection lang={lang} />
    </div>
  );
}
