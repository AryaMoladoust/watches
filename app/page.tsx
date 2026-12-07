import Hero from "@/components/sections/Hero/Hero";
import TrustBar from "@/components/sections/TrustBar/TrustBar";
import Bestsellers from "@/components/sections/Bestsellers/Bestsellers";
import FeaturedBanner from "@/components/sections/FeaturedBanner/FeaturedBanner";
import Story from "@/components/sections/Story/Story";
import Lookbook from "@/components/sections/Lookbook/Lookbook";
import Testimonials from "@/components/sections/Testimonials/Testimonials";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <div className="trust-strip"><TrustBar /></div>
        <Bestsellers />
        <FeaturedBanner />
        <Story />
        <Lookbook />
        <Testimonials />
      </main>
    </>
  );
}
