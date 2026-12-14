import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Process from "@/components/Process";
import BeforeAfter from "@/components/BeforeAfter";
import Gallery from "@/components/Gallery";
import Films from "@/components/Films";
import Stories from "@/components/Stories";
import Album from "@/components/Album";
import Team from "@/components/Team";
import Reviews from "@/components/Reviews";
import InstagramGrid from "@/components/InstagramGrid";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Process />
        <BeforeAfter />
        <Gallery />
        <Films />
        <Stories />
        <Album />
        <Team />
        <Reviews />
        <InstagramGrid />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
