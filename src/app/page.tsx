import Hero from "@/components/home/hero";
import TrustBar from "@/components/home/trust-bar";
import Services from "@/components/home/services";
import Industries from "@/components/home/industries";
import About from "@/components/home/about";
import WhyChoose from "@/components/home/why-choose";
import TechnologyStack from "@/components/home/technology-stack";
import OurProcess from "@/components/home/our-process";
import FeaturedSolutions from "@/components/home/featured-solutions";
import TrustSignals from "@/components/home/trust-signals";
import Insights from "@/components/home/insights";
import Testimonials from "@/components/home/testimonials";

export default function Home() {
  return (
    <main>
      <Hero />
      <TrustBar />
      <Services />
      <Industries />
      <About />
      <WhyChoose />
      <TechnologyStack />
      <OurProcess />
      <FeaturedSolutions />
      <TrustSignals />
      <Insights />
      <Testimonials />

    </main>
  );
}