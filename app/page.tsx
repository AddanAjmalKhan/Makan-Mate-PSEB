"use client"

import HeaderBar from "./components/HeaderBar"
import Navbar from "./components/Navbar"
import HeroSection from "./components/HeroSection"
import MenuSection from "./components/MenuSection"
import HealthyFamilySection from "./components/HealthyFamilySection"
import EventsServicesSection from "./components/EventsServicesSection"
import FastestDeliverySection from "./components/FastestDeliverySection"
import TestimonialsSection from "./components/TestimonialsSection"
import BlogArticlesSection from "./components/BlogArticlesSection"
import FooterSection from "./components/FooterSection" // added FooterSection import
import "./makan-mate.css"
import "./components/FooterSection.css" // added FooterSection CSS import

export default function Home() {
  return (
    <main className="makan-mate-app">
      <HeaderBar />
      <Navbar />
      <HeroSection />
      <MenuSection />
      <HealthyFamilySection />
      <EventsServicesSection />
      <FastestDeliverySection />
      <TestimonialsSection />
      <BlogArticlesSection />
      <FooterSection /> {/* added FooterSection component */}
    </main>
  )
}
