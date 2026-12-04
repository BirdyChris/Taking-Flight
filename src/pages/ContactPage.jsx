import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { ArrowRight, Check } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { BIRD_MARK } from '@/lib/assets';

const EMPTY = { name: '', email: '', company: '', stage: '', message: '' };

const ContactPage = () => {
    const [form, setForm] = useState(EMPTY);
    const [status, setStatus] = useState('idle');

    const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

    const onSubmit = async (event) => {
        event.preventDefault();
        if (status === 'sending') return;
        setStatus('sending');
        try {
            const moduleUrl = '/little-bird/enquiry.mjs';
            const { sendEnquiry } = await import(/* @vite-ignore */ moduleUrl);
            await sendEnquiry({ ...form, request: 'General enquiry' });
            setStatus('received');
        } catch {
            setStatus('error');
        }
    };

    const inputClass =
        'block w-full rounded-xl bg-white/[0.06] border border-white/20 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-colors';

    return (
        <div className="bg-background min-h-screen text-foreground">
            <Helmet>
                <title>Contact Taking Flight | Start a Conversation</title>
                <meta
                    name="description"
                    content="Start a conversation with Taking Flight. Tell us about your idea, venture, or invention and we'll be in touch from the Northern Rivers, NSW."
                />
            </Helmet>

            <main className="relative overflow-hidden pt-40 pb-24 lg:pb-32">
                <img
                    alt=""
                    aria-hidden="true"
                    src={BIRD_MARK}
                    className="absolute -left-40 top-10 w-[720px] max-w-none opacity-[0.05] mix-blend-screen pointer-events-none select-none"
                />
                <div className="max-w-7xl mx-auto px-6 lg:px-8 relative grid lg:grid-cols-12 gap-16">
                    <div className="lg:col-span-5">
                        <Reveal>
                            <h1 className="text-primary font-mono font-medium tracking-[0.15em] uppercase text-xs mb-4">
                                Contact
                            </h1>
                            <h2 className="font-display text-5xl lg:text-6xl font-medium leading-[1.05] mb-6">
                                Let&apos;s start a conversation.
                            </h2>
                            <p className="text-lg text-muted-foreground leading-relaxed mb-10">
                                For licensing, strategic partnerships, investment enquiries or advisory support, tell us
                                what you&apos;d like to discuss. If your enquiry relates to a particular venture, include
                                its name. We read every message &amp; usually respond within two business days.
                            </p>
                            <div className="space-y-5 border-t border-white/5 pt-8">
                                <div>
                                    <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground/60 mb-1">
                                        Studio
                                    </p>
                                    <p className="text-foreground">Northern Rivers, NSW, Australia</p>
                                </div>
                                <div>
                                    <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground/60 mb-1">
                                        Enquiries
                                    </p>
                                    <p className="text-foreground">Please use the enquiry form.</p>
                                </div>
                            </div>
                        </Reveal>
                    </div>

                    <div className="lg:col-span-6 lg:col-start-7">
                        <div>
                            <div className="rounded-3xl border border-white/[0.08] bg-card p-8 lg:p-10">
                                {status === 'received' ? (
                                    <div className="flex flex-col items-start gap-4 py-6">
                                        <div className="w-12 h-12 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center text-primary">
                                            <Check size={22} />
                                        </div>
                                        <h3 className="font-display text-2xl font-medium">Enquiry received.</h3>
                                        <p className="text-muted-foreground text-sm leading-relaxed">
                                            Thank you. Taking Flight will review your enquiry.
                                        </p>
                                        <button
                                            type="button"
                                            onClick={() => setStatus('idle')}
                                            className="mt-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                                        >
                                            Return to the form
                                        </button>
                                    </div>
                                ) : (
                                    <form onSubmit={onSubmit} className="flex flex-col gap-5">
                                        {status === 'error' && <p role="alert">Delivery could not be confirmed. Your message is still here. <a className="underline" href="https://takingflight.com.au/contact">Open the current TF contact page</a>.</p>}
                                        <div className="grid sm:grid-cols-2 gap-5">
                                            <div className="flex flex-col gap-2">
                                                <label htmlFor="name" className="text-sm text-muted-foreground">
                                                    Name
                                                </label>
                                                <input
                                                    id="name"
                                                    name="name"
                                                    required
                                                    value={form.name}
                                                    onChange={update('name')}
                                                    className={inputClass}
                                                    placeholder="Your name"
                                                />
                                            </div>
                                            <div className="flex flex-col gap-2">
                                                <label htmlFor="email" className="text-sm text-muted-foreground">
                                                    Email
                                                </label>
                                                <input
                                                    id="email"
                                                    name="email"
                                                    type="email"
                                                    required
                                                    value={form.email}
                                                    onChange={update('email')}
                                                    className={inputClass}
                                                    placeholder="you@company.com"
                                                />
                                            </div>
                                        </div>

                                        <div className="grid sm:grid-cols-2 gap-5">
                                            <div className="flex flex-col gap-2">
                                                <label htmlFor="company" className="text-sm text-muted-foreground">
                                                    Company / Venture
                                                </label>
                                                <input
                                                    id="company"
                                                    name="company"
                                                    value={form.company}
                                                    onChange={update('company')}
                                                    className={inputClass}
                                                    placeholder="Optional"
                                                />
                                            </div>
                                            <div className="flex flex-col gap-2">
                                                <label htmlFor="stage" className="text-sm text-muted-foreground">
                                                    Venture stage — optional
                                                </label>
                                                <input
                                                    id="stage"
                                                    name="stage"
                                                    value={form.stage}
                                                    onChange={update('stage')}
                                                    className={inputClass}
                                                    placeholder="If relevant: idea, pilot, live product…"
                                                />
                                            </div>
                                        </div>

                                        <div className="flex flex-col gap-2">
                                            <label htmlFor="message" className="text-sm text-muted-foreground">
                                                What would you like to discuss?
                                            </label>
                                            <textarea
                                                id="message"
                                                name="message"
                                                required
                                                rows={6}
                                                value={form.message}
                                                onChange={update('message')}
                                                className={`${inputClass} resize-none`}
                                                placeholder="Tell us about the opportunity or support you need. For venture enquiries, include the venture name."
                                            />
                                            <p className="text-xs text-muted-foreground/60 leading-relaxed">
                                                Please do not include confidential invention details or commercially sensitive information in your initial enquiry.
                                            </p>
                                        </div>

                                        <button
                                            disabled={status === 'sending'} type="submit"
                                            className="mt-2 inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-60 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
                                        >
                                            {status === 'sending' ? 'Sending…' : 'Send enquiry'} <ArrowRight size={18} />
                                        </button>
                                    </form>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default ContactPage;
