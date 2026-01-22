import LiveDemoSection from "@/presentation/components/features/landing/live-demo-section/live-demo-section";
import HeroV3 from "@/presentation/components/features/landing/hero-section/hero-section-v3";
import ProductShowcaseV3 from "@/presentation/components/features/product/product-showcase-v3";

export default function Page() {
  return (
    <>
      <HeroV3 />
      <LiveDemoSection />
      <ProductShowcaseV3 />
    </>
  );
}
