import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero/Hero";
import TrustBar from "@/components/sections/TrustBar/TrustBar";
import Bestsellers from "@/components/sections/Bestsellers/Bestsellers";
import FeaturedBanner from "@/components/sections/FeaturedBanner/FeaturedBanner";
import Story from "@/components/sections/Story/Story";
import Testimonials from "@/components/sections/Testimonials/Testimonials";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <div className="trust-strip"><TrustBar /></div>
        <Bestsellers />
        <FeaturedBanner />
        <Story />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
