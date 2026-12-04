import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { LOGO } from '@/lib/assets';

export const BackToTop = () => {
    const [show, setShow] = useState(false);

    useEffect(() => {
        const onScroll = () => setShow(window.scrollY > 600);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    if (!show) return null;

    return (
        <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-5 left-5 z-50 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-[0_0_30px_rgba(255,191,0,0.35)] hover:-translate-y-0.5 active:translate-y-0 transition-transform"
            aria-label="Back to top"
        >
            <ArrowUp size={20} />
        </button>
    );
};

const FOOTER_NAV = [
    { label: 'About', hash: 'about' },
    { label: 'Advisory', to: '/advisory' },
    { label: 'Ventures', to: '/ventures' },
    { label: 'Insights', to: '/insights' },
    { label: 'Contact', to: '/contact' },
];

const SiteFooter = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const goTo = (e, item) => {
        e.preventDefault();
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

    return (
    <footer className="border-t border-white/5 bg-background py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-10">
                <div className="max-w-sm">
                    <img src={LOGO} alt="Taking Flight" className="h-36 max-w-[60vw] w-auto object-contain mb-5" />
                    <p className="text-sm text-muted-foreground leading-relaxed">
                        Independent innovation &amp; commercialisation studio. Founded by Chris Bird in 2013. Northern
                        Rivers, NSW, Australia.
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-x-12 gap-y-3 text-sm">
                    {FOOTER_NAV.map((item) => (
                        <a
                            key={item.label}
                            href={item.to || `/#${item.hash}`}
                            onClick={(e) => goTo(e, item)}
                            className="text-muted-foreground hover:text-foreground transition-colors py-2 min-h-[44px] flex items-center"
                        >
                            {item.label}
                        </a>
                    ))}
                </div>
            </div>

            <div className="mt-14 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="font-mono text-xs text-muted-foreground/60">
                    © {new Date().getFullYear()} Taking Flight. All rights reserved.
                </p>
                <Link to="/contact" className="font-mono text-xs text-primary hover:text-primary/80 transition-colors">
                    Enquiries — via contact form
                </Link>
            </div>
        </div>
    </footer>
    );
};

export default SiteFooter;
