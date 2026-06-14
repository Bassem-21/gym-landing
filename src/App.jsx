import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import MobileMenu from "./components/MobileMenu";
import Hero from "./components/Hero";
import WhyChooseUs from "./components/WhyChooseUs";
import AboutOurGym from "./components/AboutUs";
import OurCoaches from "./components/OurCoaches";
import ClassSchedule from "./components/ClassSchedule";
import Footer from "./components/Footer";
import SuccessStories from "./components/SuccessStories";
import PricingPasses from "./components/PricingPasses";
import FAQ from "./components/FAQ";
import StickyCTA from "./components/StickyCTA";
export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const sectionIds = [
      "hero",
      "why",
      "about",
      "coaches",
      "schedule",
      "pricing",
      "stories",
      "faq",
      "contact",
    ];

    const handleScroll = () => {
      const offset = 120;

      setIsScrolled(window.scrollY > 50);

      const current = sectionIds.reduce((latest, id) => {
        const section = document.getElementById(id);
        if (!section) return latest;

        const top = section.getBoundingClientRect().top;
        return top <= offset ? id : latest;
      }, "hero");

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <>
      <Navbar
        activeSection={activeSection}
        isScrolled={isScrolled}
        onOpenMenu={() => setIsMenuOpen(true)}
      />
      <MobileMenu
        activeSection={activeSection}
        open={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
      />
      <Hero />
      <WhyChooseUs />
      <AboutOurGym />
      <OurCoaches />
      <ClassSchedule />
      <PricingPasses />
      <SuccessStories />
      <FAQ />
      <Footer />
      <StickyCTA />
    </>
  );
}
