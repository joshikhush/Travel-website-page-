import React from "react";
import Hero from "./components/Hero";
import CallToAction from "./components/CallToActionBanner";
import TrendingPackages from "./components/TrendingPackages";
import OffersSection from "./components/OfferSection";
import BlogSection from "./components/BlogSection";
import Footer from "./components/footer";

export default function App() {
  return (
    <div className="container mx-auto px-4">
      <Hero />
      <CallToAction/>
      <TrendingPackages/>
      <OffersSection/>
      <BlogSection/>
      <Footer/>
    </div>
  );
}
