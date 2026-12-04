import React from 'react';
import { Helmet } from 'react-helmet';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Reveal from '@/components/Reveal';
import articles from '@/lib/articles.json';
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

const ArticlePage = () => {
    const { slug } = useParams();
    const article = articles.find(item => item.slug === slug);

    if (!article) {
        return (
            <div className="bg-background min-h-screen text-foreground">
                <Helmet>
                    <title>Article not found — Taking Flight</title>
                    <meta name="description" content="The article you were looking for could not be found." />
                </Helmet>
                <section className="pt-44 pb-32">
                    <div className="max-w-3xl mx-auto px-6 text-center">
                        <h1 className="font-display text-4xl lg:text-5xl font-medium text-foreground mb-6">
                            Article not found
                        </h1>
                        <p className="text-muted-foreground mb-10">
                            We couldn&apos;t find the article you were looking for.
                        </p>
                        <Link
                            to="/insights"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                        >
                            <ArrowLeft size={16} />
                            Back to Insights
                        </Link>
                    </div>
                </section>
            </div>
        );
    }

    const paragraphs = String(article.body || '').split(/\n{2,}/);

    return (
        <div className="bg-background min-h-screen text-foreground selection:bg-primary/30">
            <Helmet>
                <title>{article.title} — Taking Flight</title>
                <meta name="description" content={article.excerpt} />
            </Helmet>

            <main>
                {/* HEADER */}
                <section className="pt-36 pb-12 lg:pt-44 lg:pb-16 bg-background relative overflow-hidden">
                    <SectionTexture />
                    <div className="max-w-3xl mx-auto px-6 lg:px-8 relative">
                        <Reveal>
                            <Link
                                to="/insights"
                                className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mb-10"
                            >
                                <ArrowLeft size={15} />
                                Back to Insights
                            </Link>
                            <span className="inline-block self-start px-3 py-1 rounded-full text-xs font-mono bg-primary/10 text-primary border border-primary/20 mb-6">
                                {article.category}
                            </span>
                            <h1 className="font-display text-4xl lg:text-6xl font-medium text-foreground leading-[1.08] mb-6">
                                {article.title}
                            </h1>
                            <p className="text-sm font-mono text-muted-foreground/70 uppercase tracking-wider">
                                {formatDate(article.published, { month: 'long', year: 'numeric' })}
                            </p>
                        </Reveal>
                    </div>
                </section>

                {/* BODY */}
                <section className="py-16 lg:py-24 bg-background border-t border-white/5 relative overflow-hidden">
                    <div className="max-w-3xl mx-auto px-6 lg:px-8 relative">
                        <Reveal>
                            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                                {paragraphs.map((p, i) => (
                                    <p key={i} className="text-foreground/90">
                                        {p.trim()}
                                    </p>
                                ))}
                            </div>
                        </Reveal>

                        <div className="mt-16 pt-10 border-t border-white/5">
                            <Link
                                to="/insights"
                                className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
                            >
                                <ArrowLeft size={15} />
                                Back to Insights
                            </Link>
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="py-24 lg:py-32 bg-[#080808] border-t border-white/5 relative overflow-hidden">
                    <div className="absolute -bottom-1/3 left-1/2 -translate-x-1/2 w-[70%] h-[70%] rounded-full bg-primary/10 blur-[140px] pointer-events-none" />
                    <div className="max-w-3xl mx-auto px-6 text-center relative">
                        <Reveal>
                            <h3 className="font-display text-4xl sm:text-5xl font-medium text-foreground leading-[1.05] mb-6">
                                Working through something similar?
                            </h3>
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
};

export default ArticlePage;
