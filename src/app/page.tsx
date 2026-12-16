import Navbar from "@/components/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import FiturSection from "@/components/sections/FiturSection";
import KeunggulanSection from "@/components/sections/KeunggulanSection";
import CaraPakaiSection from "@/components/sections/CaraPakaiSection";
import PricingWithModal from "@/components/PricingWithModal";
import TestimoniSection from "@/components/sections/TestimoniSection";
import FooterSection from "@/components/sections/FooterSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F7F4ED]">
      <Navbar />
      <HeroSection />
      <FiturSection />
      <KeunggulanSection />
      <CaraPakaiSection />
      <PricingWithModal />
      <TestimoniSection />
      <FooterSection />
    </main>
  );
}
