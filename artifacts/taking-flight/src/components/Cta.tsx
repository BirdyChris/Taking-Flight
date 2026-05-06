import { FadeIn } from "./FadeIn";
import { ArrowRight } from "lucide-react";

export function Cta() {
  return (
    <section id="contact" className="py-24 lg:py-32 bg-background relative overflow-hidden border-t border-white/5">
      {/* Decorative background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[60%] bg-primary/5 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-10">
        <FadeIn>
          <h2 className="font-display text-5xl lg:text-7xl font-medium text-foreground mb-8 tracking-tight">
            Ready to give your idea <span className="italic text-gradient-neon pr-[0.15em]">wings?</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12 text-balance leading-relaxed">
            Whether you're at day one or navigating your next growth stage — we'd love to talk.
          </p>
          
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-10 py-4 rounded-full font-semibold bg-primary text-primary-foreground hover:bg-primary/90 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 shadow-[0_0_30px_rgba(255,191,0,0.25)] text-lg"
          >
            Book a free discovery call
            <ArrowRight size={18} />
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
