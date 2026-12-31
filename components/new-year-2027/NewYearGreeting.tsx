"use client";

/**
 * New Year 2027 greeting: about five seconds of full-screen fireworks, once per
 * device, then a card at the top of the home page until it is closed.
 *
 * Preview at any date: open the home page with ?newyear=preview (or ?newyear=still for
 * the reduced-motion version). A preview reads and saves nothing on the device.
 *
 * To delete: remove this folder, __tests__/components/NewYearGreeting.test.tsx,
 * and the import and <NewYearGreeting /> line in app/page.tsx.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { drawCard, drawSky, readPalette, yearDots } from "./fireworks";

// The site is English only; every word of the greeting is here.
const TEXT = {
    greeting: "Happy New Year",
    year: "2027",
    message: "Thanks for stopping by. Have a great year.",
    skip: "tap to skip",
    skipLabel: "Skip fireworks",
    closeLabel: "Close New Year greeting",
};

const SHOW_MS = 5000;
const FADE_MS = 450;
const MAX_WAIT_MS = 60 * 60 * 1000;
export const PLAYED_KEY = "new-year-2027-played";
export const CLOSED_KEY = "new-year-2027-closed";

// 1 to 3 January 2027 in the visitor's own time zone (months count from 0)
const startsAt = () => new Date(2027, 0, 1).getTime();
const endsAt = () => new Date(2027, 0, 4).getTime();

// Storage can be blocked; the greeting then shows again on the next visit.
function isSaved(key: string) {
    try {
        return localStorage.getItem(key) !== null;
    } catch {
        return false;
    }
}
function save(key: string) {
    try {
        localStorage.setItem(key, "1");
    } catch {}
}

type Phase = "off" | "sky" | "card";

export default function NewYearGreeting() {
    const [phase, setPhase] = useState<Phase>("off");
    const [still, setStill] = useState(false);
    const preview = useRef(false);

    useEffect(() => {
        const mode = new URLSearchParams(window.location.search).get("newyear");
        preview.current = mode === "preview" || mode === "still";
        const reduced = mode === "still" || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let started = false;
        let timer: ReturnType<typeof setTimeout> | undefined;

        const start = () => {
            started = true;
            setStill(reduced);
            const play = !reduced && (preview.current || !isSaved(PLAYED_KEY));
            if (play && !preview.current) save(PLAYED_KEY);
            setPhase(play ? "sky" : "card");
        };

        // Also covers a page left open across the first or last midnight
        const check = () => {
            clearTimeout(timer);
            const now = Date.now();
            if (now >= endsAt()) {
                setPhase("off");
                return;
            }
            if (now >= startsAt() && !started) {
                if (isSaved(CLOSED_KEY)) return;
                // In a background tab, wait until the visitor comes back
                if (!document.hidden) start();
            }
            const next = now < startsAt() ? startsAt() : endsAt();
            timer = setTimeout(check, Math.min(next - now, MAX_WAIT_MS));
        };

        if (preview.current) {
            start();
            return;
        }
        check();
        document.addEventListener("visibilitychange", check);
        return () => {
            clearTimeout(timer);
            document.removeEventListener("visibilitychange", check);
        };
    }, []);

    const showCard = useCallback(() => setPhase((current) => (current === "sky" ? "card" : current)), []);

    const close = () => {
        if (!preview.current) save(CLOSED_KEY);
        setPhase("off");
    };

    if (phase === "off") return null;
    return (
        <>
            {!still && <Sky playing={phase === "sky"} onEnd={showCard} />}
            {phase === "card" && <Card still={still} onClose={close} />}
        </>
    );
}

/** Full-screen show. Stays for a moment after it ends, to fade into the page. */
function Sky({ playing, onEnd }: { playing: boolean; onEnd: () => void }) {
    const canvas = useRef<HTMLCanvasElement>(null);
    const [gone, setGone] = useState(!playing);

    useEffect(() => {
        const element = canvas.current;
        if (!playing || !element) return;

        const palette = readPalette(element);
        let dots = yearDots(palette.displayFont);
        // Redraw the year's dots once the heading font has loaded
        document.fonts?.load(`700 120px ${palette.displayFont}`).then(() => {
            dots = yearDots(palette.displayFont);
        }, () => {});

        const began = performance.now();
        let frame = requestAnimationFrame(function draw(now) {
            drawSky(element, Math.max(0, now - began), palette, dots);
            frame = requestAnimationFrame(draw);
        });
        const timer = setTimeout(onEnd, SHOW_MS);
        const onKey = (event: KeyboardEvent) => {
            if (event.key === "Escape") onEnd();
        };
        window.addEventListener("keydown", onKey);
        return () => {
            cancelAnimationFrame(frame);
            clearTimeout(timer);
            window.removeEventListener("keydown", onKey);
        };
    }, [playing, onEnd]);

    useEffect(() => {
        if (playing) return;
        const timer = setTimeout(() => setGone(true), FADE_MS);
        return () => clearTimeout(timer);
    }, [playing]);

    if (gone) return null;
    // In <body>, because the page transition's transform would trap a fixed element
    return createPortal(
        <button
            type="button"
            onClick={onEnd}
            aria-label={TEXT.skipLabel}
            className={`fixed inset-0 z-[110] h-full w-full cursor-pointer bg-tm-bg transition-opacity duration-[450ms] ${playing ? "" : "pointer-events-none opacity-0"}`}
        >
            <canvas ref={canvas} aria-hidden className="block h-full w-full font-display" />
            <span className="absolute bottom-20 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-tm-line bg-tm-bg px-4 py-2 text-sm text-tm-white">
                {TEXT.skip}
            </span>
        </button>,
        document.body
    );
}

function Card({ still, onClose }: { still: boolean; onClose: () => void }) {
    const canvas = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const element = canvas.current;
        if (!element) return;
        const palette = readPalette(element);

        if (still) {
            const draw = () => drawCard(element, null, palette);
            draw();
            const resized = new ResizeObserver(draw);
            resized.observe(element);
            return () => resized.disconnect();
        }

        const began = performance.now();
        let frame = 0;
        const draw = (now: number) => {
            drawCard(element, Math.max(0, now - began), palette);
            frame = requestAnimationFrame(draw);
        };
        // Only animate while the card is on screen
        const seen = new IntersectionObserver(([entry]) => {
            cancelAnimationFrame(frame);
            if (entry.isIntersecting) frame = requestAnimationFrame(draw);
        });
        seen.observe(element);
        return () => {
            seen.disconnect();
            cancelAnimationFrame(frame);
        };
    }, [still]);

    return (
        <div className="tm-container pt-6">
            <section
                aria-labelledby="new-year-title"
                className={`tm-card relative flex min-h-[236px] items-end overflow-hidden shadow-[0_0_80px_color-mix(in_srgb,var(--tm-green)_8%,transparent)] md:min-h-44 md:items-center ${still ? "" : "animate-in fade-in slide-in-from-top-4 duration-500"}`}
            >
                <canvas ref={canvas} aria-hidden className="absolute inset-0 h-full w-full" />
                <div className="relative p-5 md:px-7">
                    <p className="tm-prompt" aria-hidden>~ date +%Y</p>
                    <h2 id="new-year-title" className="mb-2 mt-1.5 font-display text-[1.9rem] font-bold leading-[1.1] tracking-tight text-tm-white md:text-[2.75rem]">
                        {TEXT.greeting} <span className="text-tm-green">{TEXT.year}</span>
                    </h2>
                    <p className="text-balance text-sm">{TEXT.message}</p>
                </div>
                <button
                    type="button"
                    onClick={onClose}
                    aria-label={TEXT.closeLabel}
                    className="absolute right-2 top-2 h-11 w-11 rounded-md border border-tm-line bg-tm-bg text-xl leading-none text-tm-fg transition-colors hover:border-tm-dim hover:text-tm-white md:right-3 md:top-3"
                >
                    ×
                </button>
            </section>
        </div>
    );
}
