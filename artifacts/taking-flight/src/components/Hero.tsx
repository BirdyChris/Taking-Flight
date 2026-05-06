import { FadeIn } from "./FadeIn";
import { ArrowRight } from "lucide-react";
import largeLogo from "@assets/TF_Website_Large_Logo_1778033942979.png";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={`${import.meta.env.BASE_URL}images/hero-bg.png`}
          alt="Abstract dark background"
          className="w-full h-full object-cover opacity-60 mix-blend-screen"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background"></div>
        {/* Faint glow top right */}
        <div className="absolute -top-[30%] -right-[10%] w-[70%] h-[70%] rounded-full bg-primary/10 blur-[120px] pointer-events-none"></div>
        {/* Large bird mark — centred, blended into background */}
        <img
          src={largeLogo}
          alt=""
          aria-hidden="true"
          className="absolute left-1/2 -translate-x-1/2 top-[48%] -translate-y-1/2 w-[90%] max-w-[1100px] opacity-[0.32] mix-blend-screen pointer-events-none select-none"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full flex flex-col items-center text-center">
        <FadeIn delay={0.1}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-sm font-medium text-muted-foreground mb-8">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            Boutique Founder Advisory Studio
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <h1 className="font-display text-5xl sm:text-7xl lg:text-[6rem] leading-[1.05] tracking-tight font-medium text-foreground max-w-5xl mx-auto mb-6">
            Big ideas, <br />
            <span className="italic text-gradient-neon">given wings.</span>
          </h1>
        </FadeIn>

        <FadeIn delay={0.3}>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 text-balance leading-relaxed">
            Strategy, business development, and creative support for founders building what's next.
          </p>
        </FadeIn>

        <FadeIn delay={0.4} className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <a
            href="#contact"
            className="w-full sm:w-auto px-8 py-4 rounded-full font-semibold bg-primary text-primary-foreground hover:bg-primary/90 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_0_40px_rgba(255,191,0,0.30)]"
          >
            Start a Conversation
            <ArrowRight size={18} />
          </a>
          <a
            href="#services"
            className="w-full sm:w-auto px-8 py-4 rounded-full font-semibold bg-white/5 text-foreground border border-white/10 hover:bg-white/10 transition-all duration-300 flex items-center justify-center"
          >
            See Our Work
          </a>
        </FadeIn>

        {/* Info Panel */}
        <FadeIn delay={0.6} className="mt-24 lg:mt-32 w-full max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4 py-8 border-t border-b border-white/10">
            <div className="flex flex-col items-center md:items-start text-center md:text-left px-4">
              <span className="text-3xl font-display font-medium text-foreground mb-1">10+</span>
              <span className="text-sm text-muted-foreground">Years advising founders</span>
            </div>
            <div className="flex flex-col items-center md:items-start text-center md:text-left px-4 md:border-l border-white/10">
              <span className="text-lg font-display font-medium text-foreground mb-1">Northern Rivers</span>
              <span className="text-sm text-muted-foreground">NSW, Australia</span>
            </div>
            <div className="flex flex-col items-center md:items-start text-center md:text-left px-4 md:border-l border-white/10">
              <span className="text-lg font-display font-medium text-foreground mb-1">Independent</span>
              <span className="text-sm text-muted-foreground">Boutique & Strategic</span>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
