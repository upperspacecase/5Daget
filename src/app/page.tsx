"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import PodcastDemo from "@/components/PodcastDemo";
import Pricing from "@/components/Pricing";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-[#030014] min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <PodcastDemo />
      <Pricing />
      <Footer />
    </main>
  );
}
