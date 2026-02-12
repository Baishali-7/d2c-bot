import React from "react";
import { Navbar } from "../components/Header";
import HeroSection from "../components/Hero";
import Footer from "../components/Footer";
import FeaturesGrid from "../components/Features";
import PromotionsEngine from "../components/Engiene";
import InventoryBot from "../components/Bot";
import CompetitiveComparison from "../components/Comparison";
import CTASection from "../components/Contact";

const Preview = () => {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <FeaturesGrid />
      <PromotionsEngine />
      <InventoryBot />
      <CompetitiveComparison />
      <CTASection />
    </div>
  );
};

export default Preview;
