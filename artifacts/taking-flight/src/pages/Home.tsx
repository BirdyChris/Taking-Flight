import { useEffect } from "react";
import { LittleBird } from "@/components/LittleBird";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Ventures } from "@/components/Ventures";
import { Services } from "@/components/Services";
import { Partners } from "@/components/Partners";
import { Process } from "@/components/Process";
import { Insights } from "@/components/Insights";
import { Cta } from "@/components/Cta";
import { Footer } from "@/components/Footer";

export default function Home() {
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 150);
    }
  }, []);

  return (
    <div className="bg-background min-h-screen text-foreground selection:bg-primary/30 selection:text-primary-foreground">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Ventures />
        <Partners />
        <Services />
        <Process />
        <Insights />
        <Cta />
      </main>
      <Footer />
      <LittleBird />
    </div>
  );
}
