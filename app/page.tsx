import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import BannerCarousel from "./components/BannerCarousel";
import FeaturesSection from "./components/FeaturesSection";
import FAQSection from "./components/FAQSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Navbar />
      <HeroSection />
      <BannerCarousel />
      <FeaturesSection />
      <FAQSection />
      <Footer />
    </main>
  );
}
