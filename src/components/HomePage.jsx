import React from "react";
import Navbar from "./Navbar";
import Hero from "./HeroSection";
import Featured from "./FeaturedSection";
import Footer from "./Footer";

export default function HomePage() {
  return (
    <div className="bg-[#111111] text-white min-h-screen font-sans">
      <Navbar />
      <Hero />
      <Featured />
      <Footer />
    </div>
  );
}
