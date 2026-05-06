import { FadeIn } from "./FadeIn";

const STEPS = [
  {
    num: "01",
    title: "Discover",
    desc: "We get to know your idea, your goals, and the terrain. No assumptions, just deep understanding."
  },
  {
    num: "02",
    title: "Clarify",
    desc: "We distil the complex into a clear, actionable strategy. Finding the signal through the noise."
  },
  {
    num: "03",
    title: "Build Momentum",
    desc: "We work alongside you to execute, iterate, and unlock new commercial opportunities."
  },
  {
    num: "04",
    title: "Connect & Grow",
    desc: "We open doors, forge vital partnerships, and help you scale the business with confidence."
  }
];

export function Process() {
  return (
    <section id="process" className="py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src={`${import.meta.env.BASE_URL}images/texture-glow.png`}
          alt="Abstract dark texture"
          className="w-full h-full object-cover opacity-30 mix-blend-screen"
        />
        <div className="absolute inset-0 bg-background/80"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <FadeIn className="mb-16 lg:mb-24">
          <h2 className="text-primary font-mono font-medium tracking-[0.15em] uppercase text-xs mb-4">
            How We Work
          </h2>
          <h3 className="font-display text-6xl lg:text-8xl font-medium text-foreground leading-[1.05]">
            A proven methodology <br className="hidden sm:block" />
            for gaining traction.
          </h3>
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {STEPS.map((step, i) => (
            <FadeIn key={step.num} delay={i * 0.1} className="relative">
              {/* Connector line for desktop */}
              {i !== STEPS.length - 1 && (
                <div className="hidden lg:block absolute top-6 left-16 right-0 h-[1px] bg-gradient-to-r from-primary/30 to-transparent z-0"></div>
              )}
              
              <div className="relative z-10 flex flex-col">
                <div className="w-12 h-12 rounded-full bg-background border border-primary/30 text-primary flex items-center justify-center font-mono font-medium text-sm mb-6 shadow-[0_0_15px_rgba(255,191,0,0.22)]">
                  {step.num}
                </div>
                <h4 className="text-xl font-medium text-foreground mb-3">{step.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed pr-4">
                  {step.desc}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
