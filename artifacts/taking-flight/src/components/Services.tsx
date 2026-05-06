import { FadeIn } from "./FadeIn";
import { Compass, Briefcase, Lightbulb, Rocket, Layers, Zap } from "lucide-react";

const SERVICES = [
  {
    icon: Compass,
    title: "Business Strategy",
    description: "Clear, actionable roadmaps that align your vision with market realities.",
    tags: ["Planning", "Positioning", "Growth"],
  },
  {
    icon: Briefcase,
    title: "Business Development",
    description: "Opening doors and structuring deals that accelerate your commercial traction.",
    tags: ["Partnerships", "Sales", "Negotiation"],
  },
  {
    icon: Lightbulb,
    title: "Founder Advisory",
    description: "1-on-1 strategic sounding board for leaders navigating complex decisions.",
    tags: ["Mentorship", "Clarity", "Support"],
  },
  {
    icon: Rocket,
    title: "Go-To-Market Support",
    description: "Executing precise launch strategies to put your product in the right hands.",
    tags: ["Launch", "Marketing", "Distribution"],
  },
  {
    icon: Layers,
    title: "Creative Development",
    description: "Crafting compelling narratives and brand foundations that resonate.",
    tags: ["Brand", "Storytelling", "Design"],
  },
  {
    icon: Zap,
    title: "Innovation & IP",
    description: "Protecting and commercializing your novel inventions effectively.",
    tags: ["Commercialisation", "Structuring", "Strategy"],
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-[#080808] relative overflow-hidden">
      <img src={`${import.meta.env.BASE_URL}images/hero-bg.png`} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover opacity-[0.07] mix-blend-screen pointer-events-none select-none" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <FadeIn className="text-center max-w-3xl mx-auto mb-16 lg:mb-24">
          <h2 className="text-primary font-mono font-medium tracking-[0.15em] uppercase text-xs mb-4">
            Our Services
          </h2>
          <h3 className="font-display text-6xl lg:text-8xl font-medium text-foreground leading-[1.05] mb-6">
            Everything you need to gain altitude.
          </h3>
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <FadeIn key={service.title} delay={index * 0.1}>
                <div className="group h-full p-8 rounded-3xl bg-card border border-border hover:border-primary/30 transition-all duration-500 flex flex-col relative overflow-hidden">
                  {/* Subtle hover gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  
                  <div className="w-14 h-14 rounded-2xl bg-background border border-border flex items-center justify-center mb-6 text-foreground group-hover:text-primary transition-colors duration-300">
                    <Icon strokeWidth={1.5} size={28} />
                  </div>
                  
                  <h4 className="text-2xl font-display font-medium text-foreground mb-3">
                    {service.title}
                  </h4>
                  
                  <p className="text-muted-foreground mb-8 flex-grow">
                    {service.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {service.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 text-muted-foreground border border-white/5">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
