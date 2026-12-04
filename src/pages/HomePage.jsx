import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { ArrowRight, Linkedin } from 'lucide-react';
import Reveal from '@/components/Reveal';
import IntakeActions from '@/components/IntakeActions';
import CountUp from '@/components/CountUp';
import { BIRD_MARK, CHRIS_BIRD } from '@/lib/assets';
import { CLIENTS, INSIGHTS, PILLARS } from '@/lib/content';

const SectionTexture = () => (
    <img
        alt=""
        aria-hidden="true"
        src={BIRD_MARK}
        className="absolute -right-24 -top-24 w-[560px] max-w-none opacity-[0.04] mix-blend-screen pointer-events-none select-none"
    />
);

const HomePage = () => (
    <div className="bg-background min-h-screen text-foreground selection:bg-primary/30">
        <Helmet>
            <title>Taking Flight | Big Ideas Given Wings</title>
            <meta
                name="description"
                content="Independent Australian innovation & commercialisation studio, connecting inventors, operators, strategic investors & enterprise partners since 2013."
            />
        </Helmet>

        <main>
            {/* HERO */}
            <section className="studio-hero relative min-h-[100dvh] flex items-center pt-40 lg:pt-48 pb-12 overflow-hidden">
                <div aria-hidden="true" className="studio-hero-network" />
                <svg aria-hidden="true" className="studio-hero-mark pointer-events-none" viewBox="0 0 799 818">
                    <defs>
                        <filter id="isolate-hero-bird" colorInterpolationFilters="sRGB">
                            {/* The source artwork has a grey grid. Only the white strokes and gold beak carry highlights. */}
                            <feColorMatrix type="matrix" values="1 0 0 0 0
                                                                 0 1 0 0 0
                                                                 0 0 1 0 0
                                                                 2.5 0 0 0 -1.35" />
                        </filter>
                    </defs>
                    <image href={BIRD_MARK} width="799" height="818" filter="url(#isolate-hero-bird)" />
                </svg>
                <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
                    <Reveal>
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-sm font-medium text-muted-foreground mb-8">
                            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                            Independent Innovation &amp; Commercialisation Studio
                        </div>
                    </Reveal>

                    <Reveal delay={0.08}>
                        <h1 className="font-display text-5xl sm:text-7xl lg:text-[6rem] leading-[1.05] tracking-tight font-medium text-foreground max-w-4xl mb-6">
                            Big Ideas
                            <br />
                            <span className="italic text-gradient-neon pr-[0.15em]">Given Wings</span>
                        </h1>
                    </Reveal>

                    <Reveal delay={0.16}>
                        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mb-6 leading-relaxed">
                            Taking Flight brings together inventors, operators, strategic investors &amp; enterprise partners to help defensible ideas find their way to market.
                        </p>
                    </Reveal>

                    <Reveal delay={0.24}>
                        <IntakeActions showVentures />
                    </Reveal>

                    <div className="mt-14 lg:mt-20 w-full max-w-4xl">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-0 py-10 border-t border-b border-white/10">
                            <div className="flex flex-col items-center md:items-start text-center md:text-left px-6">
                                <CountUp value={10} suffix="+" suffixClassName="text-[#F5A623]" delay={250} duration={2000} className="text-5xl md:text-6xl font-display font-bold text-white leading-none mb-3" />
                                <span className="text-sm text-muted-foreground">Years advising founders</span>
                            </div>
                            <div className="flex flex-col items-center md:items-start text-center md:text-left px-6 md:border-l border-white/10">
                                <CountUp value={6} delay={450} duration={2000} className="text-5xl md:text-6xl font-display font-bold text-white leading-none mb-3" />
                                <span className="text-sm text-muted-foreground">Active ventures in market</span>
                            </div>
                            <div className="flex flex-col items-center md:items-start text-center md:text-left px-6 md:border-l border-white/10">
                                <CountUp value={3} delay={650} duration={2000} className="text-5xl md:text-6xl font-display font-bold text-white leading-none mb-3" />
                                <span className="text-sm text-muted-foreground">Live products deployed</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ABOUT */}
            <section id="about" className="py-24 lg:py-32 bg-background relative z-10 overflow-hidden scroll-mt-24">
                <SectionTexture />
                <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
                    <div className="grid lg:grid-cols-12 gap-16 lg:gap-8 mb-24 lg:mb-32">
                        <div className="lg:col-span-5 flex flex-col justify-center">
                            <Reveal>
                                <h2 className="text-primary font-mono font-medium tracking-[0.15em] uppercase text-xs mb-4">
                                    About The Studio
                                </h2>
                                <h3 className="font-display text-5xl lg:text-7xl font-medium text-foreground leading-[1.05] mb-6">
                                    We turn great ideas into real businesses.
                                </h3>
                                <p className="text-lg text-muted-foreground leading-relaxed">
                                    Founded in 2013 by Chris Bird, Taking Flight is an independent innovation &amp; commercialisation studio based in the Northern Rivers of NSW. We work alongside inventors, founders &amp; emerging businesses, bringing together the people, commercial thinking &amp; strategic relationships needed to move promising ideas forward.
                                </p>
                            </Reveal>
                        </div>
                        <div className="lg:col-span-6 lg:col-start-7">
                            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-12">
                                {PILLARS.map((p, i) => (
                                    <Reveal key={p.n} delay={i * 0.06}>
                                        <div className="flex flex-col gap-3">
                                            <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-primary font-mono font-medium text-sm mb-2">
                                                {p.n}
                                            </div>
                                            <h4 className="text-xl font-medium text-foreground">{p.title}</h4>
                                            <p className="text-muted-foreground text-sm leading-relaxed">{p.body}</p>
                                        </div>
                                    </Reveal>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* FOUNDER */}
                    <Reveal>
                        <div className="border-t border-white/5 pt-20 mb-20 lg:mb-28">
                            <h2 className="text-primary font-mono font-medium tracking-[0.15em] uppercase text-xs mb-14">
                                The Founder
                            </h2>
                            <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                                <div className="lg:col-span-4">
                                    <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-card border border-white/[0.08]">
                                        <img
                                            alt="Chris Bird"
                                            src={CHRIS_BIRD}
                                            className="w-full h-full object-cover object-top grayscale opacity-90"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                                    </div>
                                </div>
                                <div className="lg:col-span-8">
                                    <h3 className="font-display text-5xl lg:text-7xl font-medium text-foreground mb-2">
                                        Chris Bird
                                    </h3>
                                    <p className="text-primary font-mono text-xs tracking-widest uppercase mb-8">
                                        Founder &amp; Managing Director — Taking Flight · Northern Rivers, NSW
                                    </p>
                                    <div className="space-y-4 text-muted-foreground leading-relaxed mb-10">
                                        <p>
                                            Chris founded Taking Flight in 2013 with a simple belief: great ideas need
                                            the right people behind them. Based in the Northern Rivers of NSW, he brings
                                            a blend of strategic advisory, go-to-market thinking, and hands-on project
                                            management to every venture he touches.
                                        </p>
                                        <p>
                                            A passionate advocate for start-ups, entrepreneurship &amp; sustainable
                                            innovation, Chris works at the intersection of technology &amp; business —
                                            helping inventors, founders &amp; emerging ventures navigate the journey
                                            from concept to market.
                                        </p>
                                        <p>
                                            One of the early Web3 converts, Chris is dedicated to supporting projects
                                            that create positive impact on the economy, the environment, and society —
                                            built on a triple bottom line approach:{' '}
                                            <span className="text-foreground font-medium">People, Planet, Profit.</span>
                                        </p>
                                    </div>
                                    <div className="flex flex-wrap gap-2 mb-8">
                                        {[
                                            'Founder — Taking Flight (est. 2013)',
                                            'Start-up & GTM Advisory',
                                            'Web3 & Blockchain',
                                            'Capital Raising',
                                            'Innovation & Sustainability',
                                            'Northern Rivers, NSW',
                                        ].map((t) => (
                                            <span
                                                key={t}
                                                className="px-3 py-1.5 rounded-full text-xs font-mono bg-white/5 border border-white/[0.08] text-muted-foreground"
                                            >
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                    <a
                                        href="https://www.linkedin.com/in/birdychris/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
                                    >
                                        <Linkedin size={14} className="opacity-60" />
                                        LinkedIn
                                    </a>
                                </div>
                            </div>
                        </div>
                    </Reveal>

                </div>
            </section>

            {/* TWO WAYS WE WORK */}
            <section
                id="services"
                className="py-24 lg:py-32 bg-background border-t border-white/5 relative overflow-hidden scroll-mt-24"
            >
                <SectionTexture />
                <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
                    <Reveal>
                        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
                            <h2 className="text-primary font-mono font-medium tracking-[0.15em] uppercase text-xs mb-4">
                                What We Do
                            </h2>
                            <h3 className="font-display text-5xl lg:text-7xl font-medium text-foreground leading-[1.05]">
                                Two ways we work.
                            </h3>
                        </div>
                    </Reveal>
                    <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
                        <Reveal>
                            <Link
                                to="/advisory"
                                className="group h-full p-10 rounded-3xl bg-card border border-border hover:border-primary/30 transition-all duration-500 flex flex-col relative overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                                <h4 className="font-display text-3xl font-medium text-foreground mb-4 relative">
                                    Advisory &amp; Consultancy
                                </h4>
                                <p className="text-muted-foreground leading-relaxed mb-10 flex-grow relative">
                                    Hire us to work alongside you. Strategy, business development, IP commercialisation
                                    and go-to-market support — for founders and inventors who need an experienced hand.
                                </p>
                                <span className="inline-flex items-center gap-2 text-sm font-semibold text-foreground group-hover:text-primary transition-colors relative">
                                    Explore Advisory
                                    <ArrowRight
                                        size={16}
                                        className="group-hover:translate-x-1 transition-transform"
                                    />
                                </span>
                            </Link>
                        </Reveal>
                        <Reveal delay={0.06}>
                            <Link
                                to="/ventures"
                                className="group h-full p-10 rounded-3xl bg-card border border-border hover:border-primary/30 transition-all duration-500 flex flex-col relative overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                                <h4 className="font-display text-3xl font-medium text-foreground mb-4 relative">
                                    Venture Commercialisation
                                </h4>
                                <p className="text-muted-foreground leading-relaxed mb-10 flex-grow relative">
                                    Taking Flight supports inventor &amp; client Ric Richardson across his portfolio of
                                    emerging technologies, helping develop commercial opportunities &amp; strategic
                                    partnerships.
                                </p>
                                <span className="inline-flex items-center gap-2 text-sm font-semibold text-foreground group-hover:text-primary transition-colors relative">
                                    Explore Ric&apos;s Portfolio
                                    <ArrowRight
                                        size={16}
                                        className="group-hover:translate-x-1 transition-transform"
                                    />
                                </span>
                            </Link>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* CLIENTS */}
            <section id="partners" className="py-20 lg:py-28 bg-background border-y border-white/5 overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center mb-12">
                    <p className="text-primary font-mono font-medium tracking-[0.15em] uppercase text-xs mb-3">
                        Who We&apos;ve Worked With
                    </p>
                    <h3 className="font-display text-3xl lg:text-4xl font-medium text-foreground">Selected past Taking Flight clients</h3>
                    <p className="text-sm text-muted-foreground mt-4">A selection of businesses Taking Flight has worked with since 2013.</p>
                </div>
                <div className="relative">
                    <div className="absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-background to-transparent pointer-events-none" />
                    <div className="absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-background to-transparent pointer-events-none" />
                    <div className="flex marquee-track gap-6 items-center">
                        {CLIENTS.map((c, i) => (
                            <div
                                key={`${c.name}-${i}`}
                                className="flex-shrink-0 flex items-center justify-center bg-white rounded-xl px-5 py-3 opacity-75 hover:opacity-100 transition-opacity duration-300"
                                style={{ minWidth: 160, height: 80 }}
                            >
                                {c.logo ? (
                                    <img
                                        alt={c.name}
                                        src={c.logo}
                                        className="w-auto object-contain h-12 max-w-[140px]"
                                    />
                                ) : (
                                    <span className="font-display text-sm font-semibold tracking-tight text-neutral-900 text-center leading-tight max-w-[140px]">
                                        {c.name}
                                    </span>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* INSIGHTS */}
            <section
                id="insights"
                className="py-24 lg:py-32 bg-background border-t border-white/5 relative overflow-hidden scroll-mt-24"
            >
                <SectionTexture />
                <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
                    <Reveal>
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
                            <div>
                                <h2 className="text-primary font-mono font-medium tracking-[0.15em] uppercase text-xs mb-4">
                                    Insights
                                </h2>
                                <h3 className="font-display text-5xl lg:text-7xl font-medium text-foreground leading-[1.05]">
                                    Thinking out loud.
                                </h3>
                            </div>
                            <Link
                                to="/insights"
                                className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
                            >
                                Read all articles
                                <ArrowRight size={16} />
                            </Link>
                        </div>
                    </Reveal>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {INSIGHTS.map((a, i) => (
                            <Reveal key={a.title} delay={i * 0.06}>
                                <article className="group h-full p-8 rounded-3xl bg-card border border-border hover:border-primary/30 transition-colors duration-300 flex flex-col">
                                    <span className="self-start px-3 py-1 rounded-full text-xs font-mono bg-primary/10 text-primary border border-primary/20 mb-6">
                                        {a.tag}
                                    </span>
                                    <h4 className="font-display text-2xl font-medium text-foreground mb-4 leading-snug">
                                        {a.title}
                                    </h4>
                                    <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-8">
                                        {a.body}
                                    </p>
                                    <Link
                                        to={`/insights/${a.slug}`}
                                        className="inline-flex items-center gap-2 text-sm font-medium text-foreground group-hover:text-primary transition-colors"
                                    >
                                        Read Article
                                        <ArrowRight size={15} />
                                    </Link>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 lg:py-32 bg-[#080808] border-t border-white/5 relative overflow-hidden">
                <div className="absolute -bottom-1/3 left-1/2 -translate-x-1/2 w-[70%] h-[70%] rounded-full bg-primary/10 blur-[140px] pointer-events-none" />
                <div className="max-w-3xl mx-auto px-6 text-center relative">
                    <Reveal>
                        <h3 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-foreground leading-[1.05] mb-6">
                            Let&apos;s explore what&apos;s possible.
                        </h3>
                        <p className="text-lg text-muted-foreground mb-10">
                            Explore a licensing opportunity, discuss a strategic partnership or get practical support for
                            your business.
                        </p>
                        <Link
                            to="/contact"
                            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold bg-primary text-primary-foreground hover:bg-primary/90 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 shadow-[0_0_40px_rgba(255,191,0,0.30)]"
                        >
                            Start a Conversation
                            <ArrowRight size={18} />
                        </Link>
                    </Reveal>
                </div>
            </section>
        </main>
    </div>
);

export default HomePage;
