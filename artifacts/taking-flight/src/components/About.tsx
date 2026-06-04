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

const CHRIS_CREDENTIALS = [
  "Founder — Taking Flight (est. 2013)",
  "Start-up & GTM Advisory",
  "Web3 & Blockchain",
  "Capital Raising",
  "Innovation & Sustainability",
  "Northern Rivers, NSW",
];

const RIC_CREDENTIALS = [
  "Inventor of Software Activation",
  "$530m jury verdict vs. Microsoft",
  "Australian Story (ABC)",
  "Founder — Haventec",
  "Founder — Deadbolt",
  "NSW Govt advisor, Digital Identity",
];

const JAMES_CREDENTIALS = [
  "Operations & Execution",
  "Business Development",
  "Partnership Strategy",
  "Project Delivery",
  "Northern Rivers, NSW",
];

export function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-background relative z-10 overflow-hidden">
      <img src={`${import.meta.env.BASE_URL}images/hero-bg.png`} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover opacity-[0.07] mix-blend-screen pointer-events-none select-none" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Studio intro */}
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-8 mb-24 lg:mb-32">
          <div className="lg:col-span-5 flex flex-col justify-center">
            <FadeIn>
              <h2 className="text-primary font-mono font-medium tracking-[0.15em] uppercase text-xs mb-4">
                About The Studio
              </h2>
              <h3 className="font-display text-6xl lg:text-8xl font-medium text-foreground leading-[1.05] mb-6">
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

        {/* Chris Bird profile */}
        <FadeIn>
          <div className="border-t border-white/5 pt-20 mb-20 lg:mb-28">
            <h2 className="text-primary font-mono font-medium tracking-[0.15em] uppercase text-xs mb-14">
              The Founder
            </h2>
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">

              {/* Bio — left */}
              <div className="lg:col-span-8 lg:order-1 order-2">
                <h3 className="font-display text-6xl lg:text-8xl font-medium text-foreground mb-2">
                  Chris Bird
                </h3>
                <p className="text-primary font-mono text-xs tracking-widest uppercase mb-8">
                  Founder & Managing Director · Northern Rivers, NSW
                </p>

                <div className="space-y-4 text-muted-foreground leading-relaxed mb-10">
                  <p>
                    Chris founded Taking Flight in 2013 with a simple belief: great ideas need the right people behind them. Based in the Northern Rivers of NSW, he brings a blend of strategic advisory, go-to-market thinking, and hands-on project management to every venture he touches.
                  </p>
                  <p>
                    A passionate advocate for start-ups, entrepreneurship, and sustainable innovation, Chris works at the intersection of technology and business — helping inventors and founders navigate the complex journey from concept to market. He is currently working alongside Australian inventor Ric Richardson, curating and commercialising a portfolio of breakthrough innovations.
                  </p>
                  <p>
                    One of the early Web3 converts, Chris is dedicated to supporting projects that create positive impact on the economy, the environment, and society — built on a triple bottom line approach: <span className="text-foreground font-medium">People, Planet, Profit.</span>
                  </p>
                </div>

                {/* Credential tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {CHRIS_CREDENTIALS.map((cred) => (
                    <span
                      key={cred}
                      className="px-3 py-1.5 rounded-full text-xs font-mono bg-white/5 border border-white/8 text-muted-foreground"
                    >
                      {cred}
                    </span>
                  ))}
                </div>

                <a
                  href="https://www.linkedin.com/in/birdychris/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="opacity-60">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                  LinkedIn
                </a>
              </div>

              {/* Photo — right */}
              <div className="lg:col-span-4 lg:order-2 order-1">
                <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-card border border-white/8">
                  <img
                    src="https://takingflight.com.au/wp-content/uploads/2023/05/LinkedIn-Profile-pic.jpg"
                    alt="Chris Bird"
                    className="w-full h-full object-cover object-top grayscale opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                </div>
              </div>

            </div>
          </div>
        </FadeIn>

        {/* James Harvey profile */}
        <FadeIn>
          <div className="border-t border-white/5 pt-20 mb-20 lg:mb-28">
            <h2 className="text-primary font-mono font-medium tracking-[0.15em] uppercase text-xs mb-14">
              The Operator
            </h2>
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">

              {/* Photo — left */}
              <div className="lg:col-span-4">
                <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-card border border-white/8">
                  <img
                    src={`${import.meta.env.BASE_URL}images/james-harvey.jpeg`}
                    alt="James Harvey"
                    className="w-full h-full object-cover object-top grayscale opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                </div>
              </div>

              {/* Bio — right */}
              <div className="lg:col-span-8">
                <h3 className="font-display text-6xl lg:text-8xl font-medium text-foreground mb-2">
                  James Harvey
                </h3>
                <p className="text-primary font-mono text-xs tracking-widest uppercase mb-8">
                  The Operator · Northern Rivers, NSW
                </p>

                <div className="space-y-4 text-muted-foreground leading-relaxed mb-10">
                  <p>
                    James is the operational backbone of Taking Flight — the person who turns strategy into execution. With a sharp commercial instinct and a track record of getting things done, he bridges the gap between big-picture vision and the day-to-day reality of building businesses.
                  </p>
                  <p>
                    He brings deep experience in business development, partnership strategy, and project delivery — ensuring that the ventures and founders Taking Flight works with have the operational rigour required to move fast and grow sustainably.
                  </p>
                  <p>
                    Grounded in the Northern Rivers and connected across industry, James is the steady hand that keeps every engagement on track and on target.
                  </p>
                </div>

                {/* Credential tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {JAMES_CREDENTIALS.map((cred) => (
                    <span
                      key={cred}
                      className="px-3 py-1.5 rounded-full text-xs font-mono bg-white/5 border border-white/8 text-muted-foreground"
                    >
                      {cred}
                    </span>
                  ))}
                </div>

                <a
                  href="https://www.linkedin.com/in/james-harvey-1b06bb28/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="opacity-60">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                  LinkedIn
                </a>
              </div>

            </div>
          </div>
        </FadeIn>

        {/* Ric Richardson profile */}
        <FadeIn>
          <div className="border-t border-white/5 pt-20">
            <h2 className="text-primary font-mono font-medium tracking-[0.15em] uppercase text-xs mb-14">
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
                <h3 className="font-display text-6xl lg:text-8xl font-medium text-foreground mb-2">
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

                <div className="flex items-center gap-6">
                  <a
                    href="https://en.wikipedia.org/wiki/Ric_Richardson"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
                  >
                    View Wikipedia
                    <ExternalLink size={14} className="opacity-60" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/ricricho/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
                  >
                    LinkedIn
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="opacity-60"
                    >
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </a>
                </div>
              </div>

            </div>
          </div>
        </FadeIn>

      </div>
    </section>
  );
}
