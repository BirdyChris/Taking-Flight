import React from 'react';
import { Helmet } from 'react-helmet';
import IntakeActions from '@/components/IntakeActions';
import Reveal from '@/components/Reveal';
import { BIRD_MARK } from '@/lib/assets';
import { SERVICES } from '@/lib/content';
const SectionTexture = () => <img alt="" aria-hidden="true" src={BIRD_MARK} className="absolute -right-24 -top-24 w-[560px] max-w-none opacity-[0.04] mix-blend-screen pointer-events-none select-none" />;
const AdvisoryPage = () => <div className="bg-background min-h-screen text-foreground selection:bg-primary/30">
        <Helmet>
            <title>Advisory &amp; Consultancy — Taking Flight</title>
            <meta name="description" content="Strategic, commercial and hands-on advisory support for founders, inventors and emerging ventures — from concept to market." />
        </Helmet>

        <main>
            {/* HEADER */}
            <section className="pt-36 pb-16 lg:pt-44 lg:pb-20 bg-background relative overflow-hidden">
                <SectionTexture />
                <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
                    <Reveal>
                        <h2 className="text-primary font-mono font-medium tracking-[0.15em] uppercase text-xs mb-4">
                            Advisory
                        </h2>
                        <h1 className="font-display text-5xl lg:text-7xl font-medium text-foreground leading-[1.05] mb-6">
                            Advisory &amp; Consultancy
                        </h1>
                        <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
                            We work alongside founders, inventors and emerging ventures — providing the strategic
                            clarity, commercial thinking and hands-on support required to navigate the journey from
                            concept to market.
                        </p>
                        <div className="mt-7"><IntakeActions /></div>
                    </Reveal>
                </div>
            </section>

            {/* SERVICES */}
            <section id="services" className="py-24 lg:py-32 bg-[#080808] relative overflow-hidden scroll-mt-24 border-t border-white/5">
                <SectionTexture />
                <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
                    <Reveal>
                        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-24">
                            <h2 className="text-primary font-mono font-medium tracking-[0.15em] uppercase text-xs mb-4">
                                Our Services
                            </h2>
                            <h3 className="font-display text-5xl lg:text-7xl font-medium text-foreground leading-[1.05] mb-6">
                                Everything you need to gain altitude.
                            </h3>
                        </div>
                    </Reveal>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                        {SERVICES.map((s, i) => {
            const Icon = s.icon;
            return <Reveal key={s.title} delay={i * 0.05}>
                                    <div className="group h-full p-8 rounded-3xl bg-card border border-border hover:border-primary/30 transition-all duration-500 flex flex-col relative overflow-hidden">
                                        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                                        <div className="w-14 h-14 rounded-2xl bg-background border border-border flex items-center justify-center mb-6 text-foreground group-hover:text-primary transition-colors duration-300">
                                            <Icon size={28} strokeWidth={1.5} />
                                        </div>
                                        <h4 className="text-2xl font-display font-medium text-foreground mb-3">
                                            {s.title}
                                        </h4>
                                        <p className="text-muted-foreground mb-8 flex-grow">{s.body}</p>
                                        <div className="flex flex-wrap gap-2 mt-auto">
                                            {s.tags.map(t => <span key={t} className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 text-muted-foreground border border-white/5">
                                                    {t}
                                                </span>)}
                                        </div>
                                    </div>
                                </Reveal>;
          })}
                    </div>
                </div>
            </section>

            {/* CURRENT ENGAGEMENTS — temporarily hidden while empty. Retain the
                section markup and data structure so genuine future engagements can
                be re-enabled by flipping the flag below. */}
            {false && (
            <section className="py-24 lg:py-32 bg-background border-t border-white/5 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
                    <Reveal>
                        <h2 className="text-primary font-mono font-medium tracking-[0.15em] uppercase text-xs mb-4">
                            Current Engagements
                        </h2>
                        <h3 className="font-display text-4xl lg:text-5xl font-medium text-foreground leading-[1.05] mb-5">
                            Active clients we are currently working with.
                        </h3>
                        <p className="text-muted-foreground leading-relaxed max-w-2xl mb-14">
                            Services shown reflect the nature of our engagement.
                        </p>
                    </Reveal>
                    <Reveal>
                        <div className="rounded-3xl border border-dashed border-white/10 bg-white/[0.02] py-20 px-8 text-center">
                            <p className="font-mono text-sm tracking-wider uppercase text-muted-foreground/50">
                                New engagements coming soon.
                            </p>
                        </div>
                    </Reveal>
                </div>
            </section>
            )}

            {/* CTA */}
            <section className="py-24 lg:py-32 bg-[#080808] border-t border-white/5 relative overflow-hidden">
                <div className="absolute -bottom-1/3 left-1/2 -translate-x-1/2 w-[70%] h-[70%] rounded-full bg-primary/10 blur-[140px] pointer-events-none" />
                <div className="max-w-3xl mx-auto px-6 text-center relative">
                    <Reveal>
                        <h3 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-foreground leading-[1.05] mb-6">
                            Ready to work together?
                        </h3>
                        <div className="flex justify-center [&_.intake-buttons]:justify-center"><IntakeActions /></div>
                    </Reveal>
                </div>
            </section>
        </main>
    </div>;
export default AdvisoryPage;