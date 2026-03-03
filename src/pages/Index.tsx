import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import WhyBISection from "@/components/WhyBISection";
import StatsSection from "@/components/StatsSection";
import SolutionsSection from "@/components/SolutionsSection";
import PortfolioSection from "@/components/PortfolioSection";
import ProcessSection from "@/components/ProcessSection";
import DifferentialsSection from "@/components/DifferentialsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <WhyBISection />
      <StatsSection />
      <SolutionsSection />
      <PortfolioSection />
      <ProcessSection />
      <DifferentialsSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;
