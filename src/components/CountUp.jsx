import React, { useEffect, useRef, useState } from 'react';

const EASE_OUT_CUBIC = (t) => 1 - (1 - t) ** 3;

/**
 * Hero stats counter. Counts 0 → value over `duration` ms with ease-out.
 *
 * Reliably replays the full count-up animation every time the element enters
 * the viewport — including when the user scrolls away and back. When the
 * element leaves the viewport the display resets to 0, so the next entry
 * always shows a fresh roll-up. Honors prefers-reduced-motion.
 */
const CountUp = ({
    value,
    duration = 1600,
    delay = 0,
    decimals = 0,
    prefix = '',
    suffix = '',
    suffixClassName = '',
    locale,
    className = '',
}) => {
    const [display, setDisplay] = useState(0);
    const ref = useRef(null);

    useEffect(() => {
        const node = ref.current;
        const target = Number(value) || 0;

        const reduceMotion =
            typeof window !== 'undefined' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (!node || reduceMotion || target <= 0) {
            setDisplay(target);
            return undefined;
        }

        let rafId = 0;
        let delayTimer = 0;
        let observer = null;
        let cancelled = false;
        let running = false;

        const cleanupTimers = () => {
            if (delayTimer) {
                window.clearTimeout(delayTimer);
                delayTimer = 0;
            }
            if (rafId) {
                cancelAnimationFrame(rafId);
                rafId = 0;
            }
        };

        const stop = () => {
            running = false;
            cleanupTimers();
        };

        const start = () => {
            if (cancelled || running) return;
            running = true;
            cleanupTimers();

            // Reset so the roll-up is always visible.
            setDisplay(0);

            const kickOff = () => {
                if (cancelled || !running) return;
                const t0 = performance.now();

                const tick = (now) => {
                    if (cancelled || !running) return;
                    const elapsed = Math.max(0, now - t0);
                    const progress = Math.min(elapsed / duration, 1);
                    const eased = EASE_OUT_CUBIC(progress);

                    if (progress >= 1) {
                        setDisplay(target);
                        running = false;
                        return;
                    }

                    setDisplay(target * eased);
                    rafId = requestAnimationFrame(tick);
                };

                rafId = requestAnimationFrame(tick);
            };

            if (delay > 0) {
                delayTimer = window.setTimeout(kickOff, delay);
            } else {
                kickOff();
            }
        };

        if (typeof IntersectionObserver === 'function') {
            observer = new IntersectionObserver(
                (entries) => {
                    if (cancelled) return;
                    for (const entry of entries) {
                        if (entry.isIntersecting || entry.intersectionRatio > 0) {
                            start();
                        } else {
                            // Left the viewport: reset to 0 so the next entry
                            // replays the full count-up from scratch.
                            stop();
                            setDisplay(0);
                        }
                    }
                },
                { threshold: 0, rootMargin: '0px' }
            );
            observer.observe(node);
        } else {
            // No IntersectionObserver support — just run once.
            start();
        }

        return () => {
            cancelled = true;
            cleanupTimers();
            if (observer) {
                try {
                    observer.disconnect();
                } catch {
                    // ignore
                }
                observer = null;
            }
        };
    }, [value, duration, delay]);

    const formatted = Number(display).toLocaleString(locale, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
    });

    return (
        <span ref={ref} className={className} style={{ fontVariantNumeric: 'tabular-nums' }}>
            {prefix}
            {formatted}
            {suffix ? <span className={suffixClassName}>{suffix}</span> : null}
        </span>
    );
};

export default CountUp;

export { CountUp };
