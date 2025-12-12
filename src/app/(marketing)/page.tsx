import BetaSection from "@/presentation/components/features/landing/beta-section/beta-section";
import CTASection from "@/presentation/components/features/landing/cta-section/cta-section";
import FeaturesSection from "@/presentation/components/features/landing/features-section/features-section";
import Hero from "@/presentation/components/features/landing/hero-section/hero-section";

export default function Page() {
  return (
    <>
      <Hero />
      <FeaturesSection />
      <BetaSection />
      <CTASection />
    </>
  );
}
