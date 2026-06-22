import { FadeIn } from "./FadeIn";
import { ArrowUpRight, Circle } from "lucide-react";

const CONSUMER = [
  {
    name: "Patent Machine",
    status: "Active",
    statusColor: "text-primary",
    tag: "AI · IP",
    description:
      "Prepares structured Australian-style provisional patent draft packages for attorney handoff. Patent Machine helps inventors move from idea to protected IP faster, more thoroughly, and at a fraction of traditional legal costs.",
    detail: "Live product",
    href: "https://patent-machine.onrender.com",
    linkLabel: "patent-machine.onrender.com",
  },
  {
    name: "Privileged AI",
    status: "In Development",
    statusColor: "text-muted-foreground",
    tag: "AI · Enterprise",
    description:
      "Secure, governed AI access for enterprises and high-trust environments. Privileged AI ensures that sensitive workflows get the benefits of modern AI without sacrificing control, compliance, or confidentiality.",
    detail: "In development",
    href: "https://privileged-ai.onrender.com",
    linkLabel: "privileged-ai.onrender.com",
  },
  {
    name: "TripWyre",
    status: "In Development",
    statusColor: "text-muted-foreground",
    tag: "Security · SaaS",
    description:
      "Behaviour-based monitoring for Google Drive. TripWyre watches file access patterns, flags unusual activity, and alerts you before data is exposed — without ever scanning the contents of your files.",
    detail: "Beta · Invite only",
    href: "https://tripwyre.onrender.com",
    linkLabel: "tripwyre.onrender.com",
  },
];

const LICENSING = [
  {
    name: "GridCortex",
    status: "Active",
    statusColor: "text-primary",
    tag: "AI · Energy",
    description:
      "AI-enabled intelligence for distributed energy infrastructure. GridCortex delivers smart monitoring, optimisation, and decision support for modern energy networks — built for the demands of a decentralised grid.",
    detail: "Live product",
    href: "https://gridcortex.tech/",
    linkLabel: "gridcortex.tech",
  },
  {
    name: "WaterMint",
    status: "In Development",
    statusColor: "text-muted-foreground",
    tag: "Water Rights · IP",
    description:
      "Credential-bound infrastructure for water rights. WaterMint turns water entitlements, allocations, transfers, and usage events into verifiable lifecycle records for authorities, irrigators, market operators, and regulators.",
    detail: "Patent-pending · Licensing stage",
    href: "https://water-mint.replit.app",
    linkLabel: "water-mint.replit.app",
  },
  {
    name: "ThoroughProof",
    status: "In Development",
    statusColor: "text-muted-foreground",
    tag: "Web3 · Racing",
    description:
      "The immutable standard for wagering integrity. Every bet becomes a unique, credential-bound token with a complete lifecycle — issuance, validation, recording, settlement, and retirement — delivering uncompromising transparency for regulators, investors, and operators.",
    detail: "Pilot stage",
    href: "https://thorough-proof.replit.app/",
    linkLabel: "thorough-proof.replit.app",
  },
];

/*
  TODO: CryptoChargeback — temporarily removed, add back at a later date.
  Site: https://crypto-chargeback.replit.app/
  Tag: Web3 · Fintech | Brand: #C2ED3C | Status: In Development
  Description: Dispute, recovery, and buyer-protection workflows for crypto merchants, exchanges, and wallets.
*/

type Venture = (typeof CONSUMER)[number];

function VentureCard({ v }: { v: Venture }) {
  return (
    <div className="group relative flex flex-col h-full rounded-2xl border border-white/8 bg-card hover:border-primary/30 transition-all duration-300 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="p-8 flex flex-col flex-1 gap-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Circle
                size={7}
                className={`fill-current ${v.statusColor} ${v.status === "Active" ? "opacity-100" : "opacity-50"}`}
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

        <p className="text-muted-foreground text-sm leading-relaxed flex-1">
          {v.description}
        </p>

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
            v.linkLabel && (
              <span className="text-sm font-medium text-muted-foreground opacity-40">
                {v.linkLabel}
              </span>
            )
          )}
        </div>
      </div>
    </div>
  );
}

export function Ventures() {
  return (
    <section id="ventures" className="py-24 lg:py-32 bg-background border-t border-white/5 relative overflow-hidden">
      <img src={`${import.meta.env.BASE_URL}images/hero-bg.png`} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover opacity-[0.07] mix-blend-screen pointer-events-none select-none" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Section header */}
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

        {/* Consumer row */}
        <FadeIn className="mb-4">
          <p className="font-mono text-xs tracking-[0.15em] uppercase text-muted-foreground/60">
            Consumer
          </p>
        </FadeIn>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {CONSUMER.map((v, i) => (
            <FadeIn key={v.name} delay={i * 0.08}>
              <VentureCard v={v} />
            </FadeIn>
          ))}
        </div>

        {/* Licensing row */}
        <FadeIn className="mb-4">
          <p className="font-mono text-xs tracking-[0.15em] uppercase text-muted-foreground/60">
            Licensing
          </p>
        </FadeIn>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {LICENSING.map((v, i) => (
            <FadeIn key={v.name} delay={i * 0.08}>
              <VentureCard v={v} />
            </FadeIn>
          ))}
        </div>

      </div>
    </section>
  );
}
