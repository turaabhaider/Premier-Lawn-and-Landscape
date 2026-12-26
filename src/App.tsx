import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import ServicesSection from "./components/ServicesSection";
import GallerySection from "./components/GallerySection";
import WhyChooseUs from "./components/WhyChooseUs";
import ReviewsSection from "./components/ReviewsSection";
import EstimateSection from "./components/EstimateSection";
import ServiceAreaSection from "./components/ServiceAreaSection";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F7F0] text-[#242B27]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <AboutSection />
        <ServicesSection />
        <GallerySection />
        <WhyChooseUs />
        <ReviewsSection />
        <EstimateSection />
        <ServiceAreaSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;