import { FadeIn } from "./FadeIn";
import { Mail } from "lucide-react";

export function Cta() {
  return (
    <section id="contact" className="py-24 lg:py-32 bg-background relative overflow-hidden border-t border-white/5">
      {/* Decorative background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[60%] bg-primary/5 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-10">
        <FadeIn>
          <h2 className="font-display text-5xl lg:text-7xl font-medium text-foreground mb-8 tracking-tight">
            Ready to give your idea <span className="font-serif italic text-gradient-neon">wings?</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12 text-balance leading-relaxed">
            Whether you're at day one or navigating your next growth stage — we'd love to talk.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a
              href="mailto:hello@takingflight.com.au"
              className="px-8 py-4 rounded-full font-semibold bg-primary text-primary-foreground hover:bg-primary/90 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 shadow-[0_0_30px_rgba(207,245,4,0.2)] w-full sm:w-auto text-lg"
            >
              Book a Discovery Call
            </a>
            
            <a 
              href="mailto:hello@takingflight.com.au" 
              className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors font-medium px-4 py-2"
            >
              <Mail size={20} />
              hello@takingflight.com.au
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
