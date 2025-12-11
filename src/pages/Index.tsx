import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import ProductShowcase from "@/components/ProductShowcase";
import ProductsSection from "@/components/ProductsSection";
import StatsSection from "@/components/StatsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="relative overflow-hidden">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <ProductShowcase />
      <ProductsSection />
      <StatsSection />
      <CTASection />
      <Footer />
    </main>
  );
};

export default Index;
