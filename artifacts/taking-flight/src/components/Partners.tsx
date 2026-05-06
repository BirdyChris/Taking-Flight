import { FadeIn } from "./FadeIn";

const CLIENTS = [
  { name: "StartInno", src: "/images/client-start.png" },
  { name: "Motion Films", src: "/images/client-mf.png", large: true },
  { name: "Sense DMC", src: "/images/client-sense-dmc.jpg" },
  { name: "Tiger Wolf", src: "/images/client-tiger-wolf.png", large: true },
  { name: "Electric Owl", src: "/images/client-electric-owl.png" },
  { name: "Green Building Centre", src: "/images/client-green.png" },
  { name: "ESS", src: "/images/client-ess.png" },
  { name: "Ecoce", src: "/images/client-ecoce.png", large: true },
  { name: "Liberate Style", src: "/images/client-liberate.png" },
  { name: "Boss Birdy", src: "/images/client-boss-birdy.jpg", xl: true },
  { name: "Blackbird", src: "/images/client-blackbird.jpg" },
  { name: "Drive + Deliver", src: "/images/client-drive-deliver.jpg", xl: true },
  { name: "Drop Bird", src: "/images/client-dropbird.jpg" },
  { name: "Mountain Air Projects", src: "/images/client-mountain-air.jpg", large: true },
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

        <div className="flex marquee-track gap-6 items-center">
          {doubled.map((client, i) => (
            <div
              key={`${client.name}-${i}`}
              className="flex-shrink-0 flex items-center justify-center bg-white rounded-xl px-5 py-3 opacity-75 hover:opacity-100 transition-opacity duration-300"
              style={{ minWidth: "160px", height: "80px" }}
            >
              <img
                src={client.src}
                alt={client.name}
                className={`w-auto object-contain ${client.xl ? "h-20 max-w-[170px]" : client.large ? "h-16 max-w-[155px]" : "h-12 max-w-[140px]"}`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
