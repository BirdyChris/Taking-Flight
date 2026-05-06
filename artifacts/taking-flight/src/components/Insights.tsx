import { FadeIn } from "./FadeIn";
import { ArrowRight } from "lucide-react";

const ARTICLES = [
  {
    tag: "Strategy",
    title: "Why most startup strategies fail before they begin",
    excerpt: "The difference between a plan and a strategy, and why founders often confuse the two when building their roadmap.",
  },
  {
    tag: "Marketing",
    title: "The art of commercial storytelling",
    excerpt: "How to translate technical brilliance into a narrative that investors, partners, and customers actually care about.",
  },
  {
    tag: "Commercialisation",
    title: "From invention to market: a practical guide",
    excerpt: "Having a patent is not a business. Navigating the crucial gap between securing IP and generating revenue.",
  }
];

export function Insights() {
  return (
    <section id="insights" className="py-24 lg:py-32 bg-[#080808] relative overflow-hidden">
      <img src={`${import.meta.env.BASE_URL}images/hero-bg.png`} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover opacity-[0.07] mix-blend-screen pointer-events-none select-none" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 lg:mb-16 gap-6">
          <FadeIn>
            <h2 className="text-primary font-mono font-medium tracking-[0.15em] uppercase text-xs mb-4">
              Insights
            </h2>
            <h3 className="font-display text-6xl lg:text-8xl font-medium text-foreground leading-[1.05]">
              Thinking out loud.
            </h3>
          </FadeIn>
          <FadeIn delay={0.2}>
            <button className="text-foreground hover:text-primary font-medium flex items-center gap-2 transition-colors">
              Read all articles <ArrowRight size={16} />
            </button>
          </FadeIn>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {ARTICLES.map((article, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <a href="#" className="group block h-full p-8 rounded-3xl bg-card border border-border hover:border-primary/40 transition-all duration-300">
                <span className="inline-block px-3 py-1 rounded-md bg-white/5 text-primary text-xs font-medium mb-6">
                  {article.tag}
                </span>
                <h4 className="text-2xl font-display font-medium text-foreground mb-4 group-hover:text-primary transition-colors">
                  {article.title}
                </h4>
                <p className="text-muted-foreground text-sm leading-relaxed mb-8">
                  {article.excerpt}
                </p>
                <div className="flex items-center gap-2 text-sm font-medium text-foreground group-hover:text-primary transition-colors mt-auto">
                  Read Article <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </a>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
