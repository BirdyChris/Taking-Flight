import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const NAV = [
    { label: 'About', hash: 'about' },
    { label: 'Advisory', to: '/advisory' },
    { label: 'Ventures', to: '/ventures' },
    { label: 'Insights', to: '/insights' },
    { label: 'Contact', to: '/contact' },
];

const SiteHeader = () => {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    // Lock body scroll while the mobile menu is open and close on Escape.
    useEffect(() => {
        if (!open) return;
        const onKey = (e) => e.key === 'Escape' && setOpen(false);
        document.addEventListener('keydown', onKey);
        const prev = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = prev;
        };
    }, [open]);

    const goTo = (e, item) => {
        e.preventDefault();
        setOpen(false);
        if (item.to) {
            navigate(item.to);
            return;
        }
        if (location.pathname !== '/') {
            navigate('/#' + item.hash);
            return;
        }
        const el = document.getElementById(item.hash);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            window.history.replaceState(null, '', '/#' + item.hash);
        }
    };

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => setOpen(false), [location]);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
                scrolled ? 'bg-background/90 backdrop-blur-md border-b border-white/5' : 'bg-transparent'
            }`}
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-8 h-[120px] flex items-center justify-between">
                <Link
                    to="/"
                    onClick={() => {
                        if (location.pathname !== '/') {
                            navigate('/');
                        } else {
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                        }
                    }}
                    className="flex items-center shrink-0 cursor-pointer"
                    aria-label="Taking Flight — home"
                >
                    <img src="/images/taking-flight-wordmark.png" alt="Taking Flight" className="w-40 sm:w-44 h-auto object-contain mix-blend-screen pointer-events-none" />
                </Link>

                <nav className="hidden lg:flex items-center gap-8">
                    {NAV.map((item) => (
                        <a
                            key={item.label}
                            href={item.to || `/#${item.hash}`}
                            onClick={(e) => goTo(e, item)}
                            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                        >
                            {item.label}
                        </a>
                    ))}
                    <Link
                        to="/contact"
                        className="px-6 py-3 rounded-full text-sm font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                    >
                        Start a Conversation
                    </Link>
                </nav>

                <button
                    type="button"
                    onClick={() => setOpen((v) => !v)}
                    className="lg:hidden w-11 h-11 flex items-center justify-center rounded-full border border-white/10 text-foreground"
                    aria-label={open ? 'Close menu' : 'Open menu'}
                >
                    {open ? <X size={20} /> : <Menu size={20} />}
                </button>
            </div>

            {open && (
                <div className="lg:hidden border-t border-white/5 bg-background/95 backdrop-blur-md">
                    <div className="px-6 py-6 flex flex-col gap-5">
                        {NAV.map((item) => (
                            <a
                                key={item.label}
                                href={item.to || `/#${item.hash}`}
                                onClick={(e) => goTo(e, item)}
                                className="text-base text-muted-foreground hover:text-foreground transition-colors py-2.5 min-h-[44px] flex items-center"
                            >
                                {item.label}
                            </a>
                        ))}
                        <Link
                            to="/contact"
                            className="px-6 py-4 rounded-full text-sm font-semibold bg-primary text-primary-foreground text-center"
                        >
                            Start a Conversation
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
};

export default SiteHeader;
