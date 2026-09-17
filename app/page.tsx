import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import RealMoments from "@/components/RealMoments";
import FeaturedStories from "@/components/FeaturedStories";
import Experience from "@/components/Experience";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import Packages from "@/components/Packages";
import HowItWorks from "@/components/HowItWorks";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import MobileStickyCTA from "@/components/MobileStickyCTA";

export default function Home() {
  return (
    <main className="pb-16 sm:pb-0">
      <Navigation />
      <Hero />
      <TrustStrip />
      <RealMoments />
      <FeaturedStories />
      <Experience />
      <Services />
      <Testimonials />
      <Packages />
      <HowItWorks />
      <FAQ />
      <FinalCTA />
      <Footer />
      <MobileStickyCTA />
    </main>
  );
}
