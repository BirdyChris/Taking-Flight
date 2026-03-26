import { FadeIn } from "./FadeIn";

const PARTNERS = [
  "Inventors",
  "Startups",
  "Early-Stage Ventures",
  "Innovation Projects",
  "Sustainability-Led Businesses",
  "Strategic Partnerships"
];

export function Partners() {
  return (
    <section className="py-24 bg-background border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <FadeIn className="lg:w-1/3">
            <h3 className="font-display text-3xl font-medium text-foreground leading-tight">
              We partner with founders building the future.
            </h3>
          </FadeIn>
          
          <FadeIn delay={0.2} className="lg:w-2/3 flex flex-wrap gap-3 lg:justify-end">
            {PARTNERS.map((partner, i) => (
              <div 
                key={partner}
                className="px-6 py-4 rounded-full border border-white/10 bg-white/5 text-foreground font-medium whitespace-nowrap hover:bg-white/10 hover:border-primary/50 transition-all duration-300 cursor-default"
              >
                {partner}
              </div>
            ))}
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
