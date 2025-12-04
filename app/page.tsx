import Hero from "./components/Hero";
import QuoteSection from "./components/QuoteSection";
import Services from "./components/Services";
import Benefits from "./components/Benefits";
import Features from "./components/Features";
import Team from "./components/Team";
import Process from "./components/Process";
import CTA from "./components/CTA";
import Comparison from "./components/Comparison";
import Integrations from "./components/Integrations";
import Reviews from "./components/Reviews";
import SuccessStories from "./components/SuccessStories";
import FAQ from "./components/FAQ";

export default function Home() {
  return (
    <main>
      <Hero />
      <QuoteSection />
      <Services />
      <Benefits />
      <Features />
      <Comparison />
      <Integrations />
      {/* <SuccessStories /> */}
      <Reviews />
      <Team />
      {/* <Process /> */}
      <FAQ />
      <CTA />
    </main>
  );
}
