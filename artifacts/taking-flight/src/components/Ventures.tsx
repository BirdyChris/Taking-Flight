import { FadeIn } from "./FadeIn";
import { ArrowUpRight, Circle } from "lucide-react";

const VENTURES = [
  {
    name: "Sidecar Dot",
    status: "Live",
    statusColor: "text-primary",
    tag: "Hardware · AI",
    description:
      "Give AI complete control of any Mac. A compact hardware device that bridges two Macs — enabling full login, system settings, CLI access, and software installation with no software required on the target machine.",
    detail: "Patent filed · Distributed by Taking Flight",
    href: "https://www.sidecardot.com",
    linkLabel: "sidecardot.com",
  },
  {
    name: "Patent Machine",
    status: "In Development",
    statusColor: "text-muted-foreground",
    tag: "AI · IP",
    description:
      "AI-assisted patent drafting and intellectual property management. Purpose-built to help inventors protect their ideas faster, more thoroughly, and at a fraction of traditional legal costs.",
    detail: "Built on Replit · Launching soon",
    href: "https://patent-machine.replit.app/",
    linkLabel: "patent-machine.replit.app",
  },
  {
    name: "Protected Payment",
    status: "In Development",
    statusColor: "text-muted-foreground",
    tag: "Fintech · Security",
    description:
      "Secure payment infrastructure that shields merchants and customers from fraud, chargebacks, and unauthorised transactions — across digital and physical payment environments.",
    detail: "Built on Replit · Launching soon",
    href: "https://protected-payment.replit.app/",
    linkLabel: "protected-payment.replit.app",
  },
  {
    name: "ThoroughProof",
    status: "In Development",
    statusColor: "text-muted-foreground",
    tag: "Web3 · Racing",
    description:
      "The immutable standard for wagering integrity. Every bet becomes a unique, credential-bound token with a complete lifecycle — issuance, validation, recording, settlement, and retirement — delivering uncompromising transparency for regulators, investors, and operators.",
    detail: "Built on Replit · Pilot stage",
    href: "https://thorough-proof.replit.app/",
    linkLabel: "thorough-proof.replit.app",
  },
  {
    name: "FaceIQ",
    status: "Live",
    statusColor: "text-primary",
    tag: "AI · Biometrics",
    description:
      "Intelligent facial recognition and identity verification technology. FaceIQ delivers fast, accurate, and privacy-conscious biometric solutions for businesses requiring secure, seamless identity authentication.",
    detail: "Live product",
    href: "https://faceiq.com.au/",
    linkLabel: "faceiq.com.au",
  },
];

export function Ventures() {
  return (
    <section id="ventures" className="py-24 lg:py-32 bg-background border-t border-white/5 relative overflow-hidden">
      <img src={`${import.meta.env.BASE_URL}images/hero-bg.png`} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover opacity-[0.07] mix-blend-screen pointer-events-none select-none" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <FadeIn className="mb-16 lg:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="text-primary font-mono font-medium tracking-[0.15em] uppercase text-xs mb-4">
              Active Ventures
            </h2>
            <h3 className="font-display text-6xl lg:text-8xl font-medium text-foreground leading-[1.05]">
              Ideas we're currently<br className="hidden sm:block" /> taking to market.
            </h3>
          </div>
          <p className="text-muted-foreground max-w-sm leading-relaxed text-sm md:text-right">
            Taking Flight is the go-to-market vehicle for Ric Richardson's active portfolio of innovation projects.
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {VENTURES.map((v, i) => (
            <FadeIn key={v.name} delay={i * 0.1}>
              <div className="group relative flex flex-col h-full rounded-2xl border border-white/8 bg-card hover:border-primary/30 transition-all duration-300 overflow-hidden">
                {/* Top bar accent on hover */}
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="p-8 flex flex-col flex-1 gap-6">
                  {/* Header */}
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Circle
                          size={7}
                          className={`fill-current ${v.statusColor} ${v.status === "Live" ? "animate-pulse" : "opacity-50"}`}
                        />
                        <span className={`font-mono text-xs ${v.statusColor}`}>
                          {v.status}
                        </span>
                      </div>
                      <h4 className="font-display text-2xl font-medium text-foreground">
                        {v.name}
                      </h4>
                    </div>
                    <span className="shrink-0 px-3 py-1 rounded-full text-xs font-mono bg-white/5 border border-white/8 text-muted-foreground whitespace-nowrap">
                      {v.tag}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                    {v.description}
                  </p>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-white/5">
                    <span className="text-xs text-muted-foreground font-mono opacity-60">
                      {v.detail}
                    </span>
                    {v.href ? (
                      <a
                        href={v.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-primary transition-colors group/link"
                      >
                        {v.linkLabel}
                        <ArrowUpRight
                          size={15}
                          className="opacity-60 group-hover/link:opacity-100 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform"
                        />
                      </a>
                    ) : (
                      <span className="text-sm font-medium text-muted-foreground opacity-40">
                        {v.linkLabel}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
