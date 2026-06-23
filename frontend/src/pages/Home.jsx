import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/sections/Hero";
import ProductShowcase from "@/sections/ProductShowcase";
import WhyChooseUs from "@/sections/WhyChooseUs";
import Gallery from "@/sections/Gallery";
import StoneVisualizer from "@/sections/StoneVisualizer";
import CompanyStory from "@/sections/CompanyStory";
import Stats from "@/sections/Stats";
import Testimonials from "@/sections/Testimonials";
import Inquiry from "@/sections/Inquiry";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProductShowcase />
        <WhyChooseUs />
        <Gallery />
        <StoneVisualizer />
        <CompanyStory />
        <Stats />
        <Testimonials />
        <Inquiry />
      </main>
      <Footer />
    </>
  );
}
