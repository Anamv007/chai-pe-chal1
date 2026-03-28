import Hero from "./components/Hero";
import Gallery from "./components/Gallery";
import MenuSection from "./components/MenuSection";
import AboutSection from "./components/AboutSection";
import ContactSection from "./components/ContactSection";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <Gallery />
      <MenuSection />
      <AboutSection />
      <ContactSection />
    </div>
  );
}
