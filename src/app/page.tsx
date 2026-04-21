import { HeroSection } from "@/components/hero/HeroSection";
import { BrandStatement } from "@/components/sections/BrandStatement";
import { CuratedCollections } from "@/components/sections/CuratedCollections";
import { FeaturedSaree } from "@/components/sections/FeaturedSaree";
import { Craftsmanship } from "@/components/sections/Craftsmanship";
import { Testimonials } from "@/components/sections/Testimonials";
import { CTABanner } from "@/components/sections/CTABanner";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BrandStatement />
      <CuratedCollections />
      <FeaturedSaree />
      <Craftsmanship />
      <Testimonials />
      <CTABanner />
    </>
  );
}
