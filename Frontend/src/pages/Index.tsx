import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { B2BSolutions } from "@/components/B2BSolutions";
import { D2CServices } from "@/components/D2CServices";
import { Marketplace } from "@/components/Marketplace";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <B2BSolutions />
      <D2CServices />
      <Marketplace />
    </div>
  );
};

export default Index;
