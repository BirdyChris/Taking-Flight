import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Loader2, Radar } from 'lucide-react';
import Reveal from '@/components/Reveal';
import articles from '@/lib/articles.json';
import apiServerClient from '@/lib/apiServerClient';
import { BIRD_MARK } from '@/lib/assets';
import { formatDate } from '@/lib/format';

const SectionTexture = () => (
    <img
        alt=""
        aria-hidden="true"
        src={BIRD_MARK}
        className="absolute -right-24 -top-24 w-[560px] max-w-none opacity-[0.04] mix-blend-screen pointer-events-none select-none"
    />
);

const InsightsPage = () => {
    // Industry Radar is temporarily hidden: the automated feed was returning
    // unrelated / miscategorised stories. The section markup and feed config
    // are preserved below — flip SHOW_RADAR to true to reinstate.
    const SHOW_RADAR = false;

    const [feed, setFeed] = useState([]);
    const [feedLimit, setFeedLimit] = useState(9);
    const [loadingFeed, setLoadingFeed] = useState(true);
    const [feedError, setFeedError] = useState(null);

    useEffect(() => {
        if (!SHOW_RADAR) {
            setLoadingFeed(false);
            return;
        }
        const controller = new AbortController();
        let active = true;

        // Lazy-load: wait until after the page has painted and the browser is
        // idle before kicking off the feed request, so it never blocks initial
        // render or interaction on the Insights page (or anywhere else).
        const start = () => {
            if (!active) return;

            // Hard client-side timeout — if the backend is slow or unreachable,
            // abort after 12s and show the graceful error state instead of
            // hanging indefinitely.
            const timeoutId = setTimeout(() => controller.abort(), 12000);

            apiServerClient
                .fetch('/industry-feed', { signal: controller.signal })
                .then((r) => {
                    if (!r.ok) throw new Error(`industry-feed failed: ${r.status} ${r.statusText}`);
                    return r.json();
                })
                .then((data) => {
                    if (active) {
                        setFeed(data.items || []);
                        setFeedLimit(9);
                    }
                })
                .catch((err) => {
                    if (err?.name === 'AbortError') {
                        // Timeout or unmount — treat as a graceful failure.
                    } else {
                        console.error('industry feed failed', err);
                    }
                    if (active) setFeedError('Unable to load the industry feed right now.');
                })
                .finally(() => {
                    clearTimeout(timeoutId);
                    if (active) setLoadingFeed(false);
                });
        };

        const schedule =
            typeof window.requestIdleCallback === 'function'
                ? window.requestIdleCallback(start, { timeout: 1500 })
                : setTimeout(start, 300);

        return () => {
            active = false;
            controller.abort();
            if (typeof window.cancelIdleCallback === 'function' && typeof schedule === 'number') {
                window.cancelIdleCallback(schedule);
            } else {
                clearTimeout(schedule);
            }
        };
    }, []);

    const visibleFeed = feed.slice(0, feedLimit);

    return (
        <div className="bg-background min-h-screen text-foreground selection:bg-primary/30">
            <Helmet>
                <title>Insights — Taking Flight</title>
                <meta
                    name="description"
                    content="Taking Flight perspectives on strategy, commercialisation and storytelling — plus a live industry radar across IP, startups, AI, clean energy and Web3."
                />
            </Helmet>

            <main>
                {/* HEADER */}
                <section className="pt-32 pb-12 sm:pt-36 sm:pb-16 lg:pt-44 lg:pb-20 bg-background relative overflow-hidden">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                        <Reveal>
                            <h2 className="text-primary font-mono font-medium tracking-[0.15em] uppercase text-xs mb-4">
                                Insights
                            </h2>
                            <h1 className="font-display text-4xl sm:text-5xl lg:text-7xl font-medium text-foreground leading-[1.05] mb-5 sm:mb-6">
                                Thinking out loud.
                            </h1>
                            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-3xl">
                                Perspectives from the studio on strategy, commercialisation &amp; the craft of building ventures.
                            </p>
                        </Reveal>
                    </div>
                </section>

                {/* SECTION 1 — TAKING FLIGHT PERSPECTIVES */}
                <section
                    id="perspectives"
                    className="py-16 sm:py-24 lg:py-32 bg-background border-t border-white/5 relative overflow-hidden scroll-mt-24"
                >
                    <SectionTexture />
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                        <Reveal>
                            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-16">
                                <div>
                                    <h2 className="text-primary font-mono font-medium tracking-[0.15em] uppercase text-xs mb-4">
                                        Taking Flight Perspectives
                                    </h2>
                                    <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-foreground leading-[1.05]">
                                        Featured writing from the studio.
                                    </h3>
                                </div>
                            </div>
                        </Reveal>

                        {articles.length === 0 ? (
                            <div className="rounded-3xl border border-dashed border-white/10 bg-white/[0.02] py-20 px-8 text-center">
                                <p className="font-mono text-sm tracking-wider uppercase text-muted-foreground/50">
                                    Articles coming soon.
                                </p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                                {articles.map((a, i) => (
                                    <Reveal key={a.slug} delay={i * 0.06}>
                                        <Link
                                            to={`/insights/${a.slug}`}
                                            className="group h-full min-w-0 p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-card border border-border hover:border-primary/30 transition-colors duration-300 flex flex-col"
                                        >
                                            <span className="self-start px-3 py-1 rounded-full text-xs font-mono bg-primary/10 text-primary border border-primary/20 mb-6">
                                                {a.category}
                                            </span>
                                            <h4 className="font-display text-2xl font-medium text-foreground mb-4 leading-snug">
                                                {a.title}
                                            </h4>
                                            <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-8">
                                                {a.excerpt}
                                            </p>
                                            <div className="flex items-center justify-between pt-4 border-t border-white/5">
                                                <span className="text-xs font-mono text-muted-foreground/60">
                                                    {formatDate(a.published, { month: 'long', year: 'numeric' })}
                                                </span>
                                                <span className="inline-flex items-center gap-2 text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                                                    Read Article
                                                    <ArrowRight
                                                        size={15}
                                                        className="group-hover:translate-x-1 transition-transform"
                                                    />
                                                </span>
                                            </div>
                                        </Link>
                                    </Reveal>
                                ))}
                            </div>
                        )}
                    </div>
                </section>

                {/* SECTION 2 — INDUSTRY RADAR — temporarily hidden; code & feed
                     config preserved for future reinstatement. */}
                {SHOW_RADAR && (
                <section
                    id="radar"
                    className="py-16 sm:py-24 lg:py-32 bg-[#080808] border-t border-white/5 relative overflow-hidden scroll-mt-24"
                >
                    <div className="absolute -top-1/4 right-0 w-[50%] h-[50%] rounded-full bg-primary/10 blur-[140px] pointer-events-none" />
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                        <Reveal>
                            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
                                <div>
                                    <div className="flex items-center gap-3 mb-4">
                                        <Radar size={18} className="text-primary" />
                                        <h2 className="text-primary font-mono font-medium tracking-[0.15em] uppercase text-xs">
                                            Industry Radar
                                        </h2>
                                    </div>
                                    <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-foreground leading-[1.05]">
                                        What we&apos;re watching.
                                    </h3>
                                </div>
                                <p className="text-sm text-muted-foreground max-w-sm leading-relaxed md:text-right">
                                    A live feed of headlines across IP, startups, AI, clean energy, venture capital and
                                    Web3 — pulled from industry sources and refreshed throughout the day.
                                </p>
                            </div>
                        </Reveal>

                        {loadingFeed ? (
                            <div className="flex items-center justify-center py-20 text-muted-foreground">
                                <Loader2 size={22} className="animate-spin" />
                            </div>
                        ) : feedError ? (
                            <div className="rounded-3xl border border-dashed border-white/10 bg-white/[0.02] py-16 px-8 text-center">
                                <p className="font-mono text-sm tracking-wider uppercase text-muted-foreground/50">
                                    {feedError}
                                </p>
                            </div>
                        ) : feed.length === 0 ? (
                            <div className="rounded-3xl border border-dashed border-white/10 bg-white/[0.02] py-16 px-8 text-center">
                                <p className="font-mono text-sm tracking-wider uppercase text-muted-foreground/50">
                                    No headlines available right now.
                                </p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                                {visibleFeed.map((item, i) => (
                                    <Reveal key={`${item.link}-${i}`} delay={Math.min(i, 8) * 0.04}>
                                        <a
                                            href={item.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="group h-full min-w-0 p-5 sm:p-6 rounded-xl sm:rounded-2xl bg-card border border-white/[0.08] hover:border-primary/30 transition-colors duration-300 flex flex-col"
                                        >
                                            <div className="flex items-center justify-between gap-3 mb-4">
                                                <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-white/5 border border-white/[0.08] text-muted-foreground whitespace-nowrap">
                                                    {item.topic}
                                                </span>
                                                <ArrowUpRight
                                                    size={15}
                                                    className="text-muted-foreground/50 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                                                />
                                            </div>
                                            <h4 className="text-[15px] sm:text-base font-medium text-foreground leading-snug mb-4 flex-1 break-words group-hover:text-primary transition-colors">
                                                {item.title}
                                            </h4>
                                            <div className="flex items-center justify-between pt-4 border-t border-white/5">
                                                <span className="text-xs font-mono text-muted-foreground/70 truncate max-w-[55%]">
                                                    {item.source}
                                                </span>
                                                <span className="text-xs font-mono text-muted-foreground/50 whitespace-nowrap">
                                                    {item.date ? formatDate(item.date, { month: 'short', day: 'numeric' }) : ''}
                                                </span>
                                            </div>
                                        </a>
                                    </Reveal>
                                ))}
                            </div>
                        )}

                        {feed.length > feedLimit && (
                            <div className="mt-8 sm:mt-10 flex justify-center">
                                <button
                                    type="button"
                                    onClick={() => setFeedLimit((current) => current + 9)}
                                    className="w-full sm:w-auto min-h-11 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-white/10 bg-white/5 text-sm font-semibold text-foreground hover:bg-white/10 hover:border-primary/30 active:scale-[0.98] transition-all duration-300"
                                >
                                    Load more
                                    <ArrowRight size={16} />
                                </button>
                            </div>
                        )}

                        <Reveal>
                            <p className="mt-8 sm:mt-10 text-xs font-mono text-muted-foreground/40 text-center">
                                Headlines via Google News. Links open the original source in a new tab.
                            </p>
                        </Reveal>
                    </div>
                </section>
                )}

                {/* CTA */}
                <section className="py-16 sm:py-24 lg:py-32 bg-background border-t border-white/5 relative overflow-hidden">
                    <div className="absolute -bottom-1/3 left-1/2 -translate-x-1/2 w-[70%] h-[70%] rounded-full bg-primary/10 blur-[140px] pointer-events-none" />
                    <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center relative">
                        <Reveal>
                            <h3 className="font-display text-3xl sm:text-5xl lg:text-6xl font-medium text-foreground leading-[1.05] mb-6">
                                Got an idea worth giving wings?
                            </h3>
                            <Link
                                to="/contact"
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-4 rounded-full font-semibold bg-primary text-primary-foreground hover:bg-primary/90 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 shadow-[0_0_40px_rgba(255,191,0,0.30)]"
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
};

export default InsightsPage;
