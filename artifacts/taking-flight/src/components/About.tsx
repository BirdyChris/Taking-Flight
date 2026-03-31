import { FadeIn } from "./FadeIn";

const QUALITIES = [
  {
    title: "Practical Support",
    description: "We don't just deliver decks; we roll up our sleeves and build alongside you.",
  },
  {
    title: "Strategic Clarity",
    description: "Distilling complex chaos into actionable, focused roadmaps.",
  },
  {
    title: "Trusted Sounding Board",
    description: "An objective, experienced perspective when you need it most.",
  },
  {
    title: "Commercial Thinking",
    description: "Connecting brilliant innovation to real-world market demands.",
  },
];

export function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-background relative z-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-8">
          <div className="lg:col-span-5 flex flex-col justify-center">
            <FadeIn>
              <h2 className="text-primary font-mono font-medium tracking-widest uppercase text-xs mb-4">
                About The Studio
              </h2>
              <h3 className="font-display text-4xl lg:text-5xl font-medium text-foreground leading-[1.1] mb-6">
                We turn great ideas into real businesses.
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Taking Flight is a bespoke advisory studio. We partner with inventors, founders, startups, and emerging ventures — providing the strategic clarity, commercial thinking, and hands-on support required to navigate the journey from day one to scale.
              </p>
            </FadeIn>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-12">
              {QUALITIES.map((quality, index) => (
                <FadeIn key={quality.title} delay={0.1 * index}>
                  <div className="flex flex-col gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-primary font-display font-medium text-lg mb-2">
                      0{index + 1}
                    </div>
                    <h4 className="text-xl font-medium text-foreground">{quality.title}</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {quality.description}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
