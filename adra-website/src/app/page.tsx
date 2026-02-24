import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import HowWeWork from "@/components/HowWeWork";
import Tools from "@/components/Tools";
import WhyChooseUs from "@/components/WhyChooseUs";
import CallToAction from "@/components/CallToAction";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <AboutSection />
      <ServicesSection />
      <HowWeWork />
      <Tools />
      <WhyChooseUs />
      <CallToAction />
    </>
  );
}
