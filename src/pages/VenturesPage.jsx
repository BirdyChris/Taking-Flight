import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Circle, ExternalLink, Linkedin } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { BIRD_MARK, RIC_RICHARDSON } from '@/lib/assets';
import { CONSUMER_VENTURES, LICENSING_VENTURES } from '@/lib/content';

const SectionTexture = () => (
    <img
        alt=""
        aria-hidden="true"
        src={BIRD_MARK}
        className="absolute -right-24 -top-24 w-[560px] max-w-none opacity-[0.04] mix-blend-screen pointer-events-none select-none"
    />
);

const VentureCard = ({ v }) => (
    <div className="group relative flex flex-col h-full rounded-2xl border border-white/[0.08] bg-card hover:border-primary/30 transition-all duration-300 overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="p-8 flex flex-col flex-1 gap-6">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <Circle
                            size={7}
                            className={`fill-current ${v.active ? 'text-primary' : 'text-muted-foreground opacity-50'}`}
                        />
                        <span className={`font-mono text-xs ${v.active ? 'text-primary' : 'text-muted-foreground'}`}>
                            {v.status}
                        </span>
                    </div>
                    <h4 className="font-display text-2xl font-medium text-foreground">{v.name}</h4>
                </div>
                <span className="shrink-0 px-3 py-1 rounded-full text-xs font-mono bg-white/5 border border-white/[0.08] text-muted-foreground whitespace-nowrap">
                    {v.tag}
                </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed flex-1">{v.body}</p>
            <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-muted-foreground/50 uppercase tracking-wider">Taking Flight&apos;s role</span>
                <span className="px-2.5 py-1 rounded-full text-xs font-mono bg-white/5 border border-white/[0.06] text-muted-foreground">
                    {v.serviceTag}
                </span>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <span className="text-xs text-muted-foreground font-mono opacity-60">{v.foot}</span>
                {v.link && (
                    <a
                        href={v.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-primary transition-colors group/link"
                    >
                        {v.link.label}
                        <ArrowUpRight
                            size={15}
                            className="opacity-60 group-hover/link:opacity-100 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform"
                        />
                    </a>
                )}
            </div>
        </div>
    </div>
);

const VenturesPage = () => (
    <div className="bg-background min-h-screen text-foreground selection:bg-primary/30">
        <Helmet>
            <title>Ventures — Taking Flight</title>
            <meta
                name="description"
                content="Ric Richardson's venture portfolio — commercialisation, business development and strategic partnership support from Taking Flight."
            />
        </Helmet>

        <main>
            {/* HEADER */}
            <section className="pt-36 pb-16 lg:pt-44 lg:pb-20 bg-background relative overflow-hidden">
                <SectionTexture />
                <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
                    <Reveal>
                        <h2 className="text-primary font-mono font-medium tracking-[0.15em] uppercase text-xs mb-4">
                            Ventures
                        </h2>
                        <h1 className="font-display text-5xl lg:text-7xl font-medium text-foreground leading-[1.05] mb-6">
                            Ric Richardson&apos;s Venture Portfolio
                        </h1>
                        <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
                            Ric Richardson is a client of Taking Flight. We work alongside him across his venture
                            portfolio, supporting commercialisation, business development &amp; strategic partnerships.
                        </p>
                        <a
                            href="#ventures"
                            onClick={(e) => {
                                e.preventDefault();
                                const el = document.getElementById('ventures');
                                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                            }}
                            className="inline-flex items-center gap-1.5 mt-6 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                        >
                            View ventures ↓
                        </a>
                    </Reveal>
                </div>
            </section>

            {/* RIC PROFILE */}
            <section className="py-16 lg:py-24 bg-background border-t border-white/5 relative overflow-hidden">
                <SectionTexture />
                <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
                    <Reveal>
                        <div className="border-t border-white/5 pt-20">
                            <h2 className="text-primary font-mono font-medium tracking-[0.15em] uppercase text-xs mb-14">
                                Featured Client · The Inventor
                            </h2>
                            <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                                <div className="lg:col-span-4">
                                    <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-card border border-white/[0.08]">
                                        <img
                                            alt="Ric Richardson"
                                            src={RIC_RICHARDSON}
                                            className="w-full h-full object-cover object-top grayscale opacity-90"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                                    </div>
                                </div>
                                <div className="lg:col-span-8">
                                    <h3 className="font-display text-5xl lg:text-7xl font-medium text-foreground mb-2">
                                        Ric Richardson
                                    </h3>
                                    <p className="text-primary font-mono text-xs tracking-widest uppercase mb-8">
                                        Serial Inventor · Byron Bay, NSW, Australia
                                    </p>
                                    <div className="space-y-4 text-muted-foreground leading-relaxed mb-10">
                                        <p>
                                            Ric is a serial inventor with a remarkable track record of taking bold ideas
                                            from concept to global significance. He is internationally recognised as the
                                            inventor of Software Activation — the technology used by the world&apos;s
                                            biggest software companies to prevent piracy — and won a jury verdict of{' '}
                                            <span className="text-foreground font-medium">
                                                $530 million AUD against Microsoft
                                            </span>
                                            , subsequently settling the case.
                                        </p>
                                        <p>
                                            His story was featured across two episodes of the ABC&apos;s{' '}
                                            <span className="text-foreground font-medium italic">Australian Story</span>
                                            . Since then, Ric has continued to invent: founding Haventec to eliminate
                                            passwords (2016), Deadbolt to stop ransomware (2019), co-founding Wallet
                                            Nation, and inventing Web3 delegation technology for decentralised identity
                                            — developed in part through his role as advisor to the NSW Government on
                                            digital identity.
                                        </p>
                                        <p>
                                            Taking Flight provides independent commercialisation &amp; business
                                            development support across Ric&apos;s current venture portfolio.
                                        </p>
                                    </div>
                                    <div className="flex flex-wrap gap-2 mb-8">
                                        {[
                                            'Inventor of Software Activation',
                                            '$530m jury verdict vs. Microsoft',
                                            'Australian Story (ABC)',
                                            'Founder — Haventec',
                                            'Founder — Deadbolt',
                                            'NSW Govt advisor, Digital Identity',
                                        ].map((t) => (
                                            <span
                                                key={t}
                                                className="px-3 py-1.5 rounded-full text-xs font-mono bg-white/5 border border-white/[0.08] text-muted-foreground"
                                            >
                                                {t}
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
                                            <Linkedin size={14} className="opacity-60" />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* CURRENT VENTURES */}
            <section id="ventures" className="py-16 lg:py-24 bg-background border-t border-white/5 relative overflow-hidden scroll-mt-28">
                <SectionTexture />
                <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
                    <Reveal>
                        <p className="font-mono text-xs tracking-[0.15em] uppercase text-muted-foreground/60 mb-4">
                            Products &amp; Services
                        </p>
                    </Reveal>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                        {CONSUMER_VENTURES.map((v, i) => (
                            <Reveal key={v.name} delay={i * 0.06}>
                                <VentureCard v={v} />
                            </Reveal>
                        ))}
                    </div>

                    <Reveal>
                        <p className="font-mono text-xs tracking-[0.15em] uppercase text-muted-foreground/60 mb-4">
                            Licensing
                        </p>
                    </Reveal>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {LICENSING_VENTURES.map((v, i) => (
                            <Reveal key={v.name} delay={i * 0.06}>
                                <VentureCard v={v} />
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
                            Interested in a venture?
                        </h3>
                        <p className="text-lg text-muted-foreground mb-10">
                            For licensing, strategic partnership or investment enquiries, contact Taking Flight and
                            tell us which venture you&apos;d like to discuss.
                        </p>
                        <Link
                            to="/contact"
                            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold bg-primary text-primary-foreground hover:bg-primary/90 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 shadow-[0_0_40px_rgba(255,191,0,0.30)]"
                        >
                            Discuss an Opportunity
                            <ArrowRight size={18} />
                        </Link>
                    </Reveal>
                </div>
            </section>
        </main>
    </div>
);

export default VenturesPage;
