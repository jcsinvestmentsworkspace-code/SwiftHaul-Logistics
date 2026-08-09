import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Routes from "@/components/Routes";
import Pricing from "@/components/Pricing";
import WhySwiftHaul from "@/components/WhySwiftHaul";
import Trust from "@/components/Trust";
import Safety from "@/components/Safety";
import FAQ from "@/components/FAQ";

export default function Home() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <Routes />
      <Pricing />
      <WhySwiftHaul />
      <Trust />
      <Safety />
      <FAQ />
    </>
  );
}
