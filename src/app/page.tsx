import { HeroSection } from "@/components/home/hero-section";
import { AboutSection } from "@/components/home/about-section";
import { ServicesSection } from "@/components/home/services-section";
import { TeamSection } from "@/components/home/team-section";
import { BookingCtaSection } from "@/components/home/booking-cta-section";

export default function HomePage() {
  return (
    <div className="flex w-full flex-col">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <TeamSection />
      <BookingCtaSection />
    </div>
  );
}