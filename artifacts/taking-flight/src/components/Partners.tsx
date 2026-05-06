import { FadeIn } from "./FadeIn";

const CLIENTS = [
  { name: "Sense DMC", src: "/images/client-sense-dmc.jpg" },
  { name: "Ecoce", src: "/images/client-ecoce.jpg" },
  { name: "Liberate Style", src: "/images/client-liberate.png" },
  { name: "Boss Birdy", src: "/images/client-boss-birdy.jpg" },
  { name: "Drive + Deliver", src: "/images/client-drive-deliver.jpg" },
  { name: "Drop Bird", src: "/images/client-dropbird.jpg" },
  { name: "Mountain Air Projects", src: "/images/client-mountain-air.jpg" },
  { name: "Jali", src: "/images/client-jali.jpg" },
];

export function Partners() {
  const doubled = [...CLIENTS, ...CLIENTS];

  return (
    <section id="partners" className="py-20 lg:py-28 bg-background border-y border-white/5 overflow-hidden">
      <FadeIn className="max-w-7xl mx-auto px-6 lg:px-8 text-center mb-12">
        <p className="text-primary font-mono font-medium tracking-[0.15em] uppercase text-xs mb-3">
          Who We've Worked With
        </p>
        <h3 className="font-display text-3xl lg:text-4xl font-medium text-foreground">
          Past clients
        </h3>
      </FadeIn>

      {/* Marquee track */}
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-background to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-background to-transparent pointer-events-none" />

        <div className="flex marquee-track gap-16 items-center">
          {doubled.map((client, i) => (
            <div
              key={`${client.name}-${i}`}
              className="flex-shrink-0 h-16 flex items-center justify-center px-6"
            >
              <img
                src={client.src}
                alt={client.name}
                className="h-14 w-auto max-w-[180px] object-contain grayscale brightness-150 opacity-60 hover:opacity-100 hover:grayscale-0 transition-all duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
