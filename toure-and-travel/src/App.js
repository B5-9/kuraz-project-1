import React from "react";
import HeroSection from "./components/HeroSection";
import ServicesSection from "./components/ServicesSection";
import DestinationsSection from "./components/DestinationsSection";
import StepsSection from "./components/StepsSection";
import TestimonialsSection from "./components/TestimonialsSection";
import BrandsSection from "./components/BrandsSection";
import SubscribeSection from "./components/SubscribeSection";
import Footer from "./components/Footer";

function App() {
  return (
    <div style={{ fontFamily: "Poppins, Arial, sans-serif", background: "#fff" }}>
      <HeroSection />
      <ServicesSection />
      <DestinationsSection />
      <StepsSection />
      <TestimonialsSection />
      <BrandsSection />
      <SubscribeSection />
      <Footer />
    </div>
  );
}



export default App;
