import { FadeIn } from "./FadeIn";
import { ExternalLink } from "lucide-react";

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

const RIC_CREDENTIALS = [
  "Inventor of Software Activation",
  "$530m jury verdict vs. Microsoft",
  "Australian Story (ABC)",
  "Founder — Haventec",
  "Founder — Deadbolt",
  "NSW Govt advisor, Digital Identity",
];

export function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-background relative z-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Studio intro */}
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-8 mb-24 lg:mb-32">
          <div className="lg:col-span-5 flex flex-col justify-center">
            <FadeIn>
              <h2 className="text-primary font-mono font-medium tracking-widest uppercase text-xs mb-4">
                About The Studio
              </h2>
              <h3 className="font-display text-5xl lg:text-6xl font-medium text-foreground leading-[1.1] mb-6">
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
                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-primary font-mono font-medium text-sm mb-2">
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

        {/* Ric Richardson profile */}
        <FadeIn>
          <div className="border-t border-white/5 pt-20">
            <h2 className="text-primary font-mono font-medium tracking-widest uppercase text-xs mb-14">
              The Inventor
            </h2>
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">

              {/* Photo */}
              <div className="lg:col-span-4">
                <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-card border border-white/8">
                  <img
                    src="https://takingflight.com.au/wp-content/uploads/2024/07/Ricleaning-e1721731134552.jpeg"
                    alt="Ric Richardson"
                    className="w-full h-full object-cover object-top grayscale opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                </div>
              </div>

              {/* Bio */}
              <div className="lg:col-span-8">
                <h3 className="font-display text-5xl lg:text-6xl font-medium text-foreground mb-2">
                  Ric Richardson
                </h3>
                <p className="text-primary font-mono text-xs tracking-widest uppercase mb-8">
                  Serial Inventor · Byron Bay, NSW, Australia
                </p>

                <div className="space-y-4 text-muted-foreground leading-relaxed mb-10">
                  <p>
                    Ric is a serial inventor with a remarkable track record of taking bold ideas from concept to global significance. He is internationally recognised as the inventor of Software Activation — the technology used by the world's biggest software companies to prevent piracy — and won a jury verdict of <span className="text-foreground font-medium">$530 million AUD against Microsoft</span>, subsequently settling the case.
                  </p>
                  <p>
                    His story was featured across two episodes of the ABC's <span className="text-foreground font-medium italic">Australian Story</span>. Since then, Ric has continued to invent: founding Haventec to eliminate passwords (2016), Deadbolt to stop ransomware (2019), co-founding Wallet Nation, and inventing Web3 delegation technology for decentralised identity — developed in part through his role as advisor to the NSW Government on digital identity.
                  </p>
                  <p>
                    Taking Flight is the go-to-market studio bringing Ric's current portfolio of innovations to the world.
                  </p>
                </div>

                {/* Credential tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {RIC_CREDENTIALS.map((cred) => (
                    <span
                      key={cred}
                      className="px-3 py-1.5 rounded-full text-xs font-mono bg-white/5 border border-white/8 text-muted-foreground"
                    >
                      {cred}
                    </span>
                  ))}
                </div>

                <a
                  href="https://en.wikipedia.org/wiki/Ric_Richardson"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
                >
                  View Wikipedia
                  <ExternalLink size={14} className="opacity-60" />
                </a>
              </div>

            </div>
          </div>
        </FadeIn>

      </div>
    </section>
  );
}
