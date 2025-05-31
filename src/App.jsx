import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FeaturedSection from './components/FeaturedSection';
import ShopByIcons from './components/ShopByIcons';
import TrendingNow from './components/TrendingNow';
import NavigationMenu from './components/NavigationMenu';
import Footer from './components/Footer';
import './App.css';
export default function App() {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <FeaturedSection />
      <ShopByIcons />
      <TrendingNow />
      <NavigationMenu />
      <Footer />
    </div>
  );
}
