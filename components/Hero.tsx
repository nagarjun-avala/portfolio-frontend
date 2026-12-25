"use client"
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Hero } from '@/lib/types';

type Props = {
    data: Hero
    resumeUrl?: string
}

const DEPLOY_LOG: [string, string, string][] = [
    ["CI", "lint", "pass"],
    ["CI", "test", "pass"],
    ["CI", "docker build", "pass"],
    ["CD", "push image", "done"],
    ["CD", "rollout api", "3/3"],
    ["  ", "health /api/health", "200 OK"],
];

/** Types out the current role, pauses, then moves to the next one. */
function useTypedRoles(roles: string[]) {
    const [index, setIndex] = useState(0);
    const [length, setLength] = useState(0);
    const role = roles[index % roles.length] ?? "";

    useEffect(() => {
        if (roles.length === 0) return;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduced) {
            setLength(role.length);
            if (roles.length < 2) return;
            const t = setTimeout(() => { setIndex((i) => i + 1); setLength(0); }, 3500);
            return () => clearTimeout(t);
        }
        if (length < role.length) {
            const t = setTimeout(() => setLength((l) => l + 1), 55);
            return () => clearTimeout(t);
        }
        if (roles.length < 2) return;
        const t = setTimeout(() => { setIndex((i) => i + 1); setLength(0); }, 2600);
        return () => clearTimeout(t);
    }, [length, role, roles.length]);

    return role.slice(0, length);
}

export const HeroSection = ({ data, resumeUrl }: Props) => {
    const typed = useTypedRoles(data?.roles ?? []);
    if (!data) return null;

    const fullTitle = [data.titlePrefix, data.roles.join(" / "), data.titleSuffix].filter(Boolean).join(" ");

    return (
        <section id="hero" aria-labelledby="hero-title" className="tm-container grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.25fr_1fr]">
            <div>
                <p className="tm-prompt mb-5">~ whoami</p>
                <h1 id="hero-title" className="tm-h1">
                    <span className="sr-only">{fullTitle}</span>
                    <span aria-hidden>
                        {data.titlePrefix && <span className="mb-3 block font-mono text-base font-normal tracking-normal text-tm-dim md:text-lg">{data.titlePrefix}</span>}
                        {data.roles.length > 0 && (
                            // Reserve two lines so long roles never shift the layout
                            <span className="block min-h-[2em]">
                                {typed}
                                <span className="tm-cursor" />
                            </span>
                        )}
                        {data.titleSuffix && <span className="mt-2 block text-tm-green">{data.titleSuffix}</span>}
                    </span>
                </h1>
                {data.description && <p className="mt-6 max-w-2xl text-base leading-relaxed md:text-[17px]">{data.description}</p>}
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    {data.ctaPrimary && (
                        <Link href={data.ctaPrimaryLink || "/projects"} className="tm-btn">
                            $ {data.ctaPrimary.toLowerCase()}
                        </Link>
                    )}
                    {data.ctaSecondary && (
                        <Link href={data.ctaSecondaryLink || "/contact"} className="tm-btn-outline">
                            $ {data.ctaSecondary.toLowerCase()}
                        </Link>
                    )}
                    {resumeUrl && (
                        <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="tm-btn-ghost">
                            ↓ resume.pdf
                        </a>
                    )}
                </div>
            </div>

            <div aria-hidden className="tm-card overflow-hidden shadow-[0_0_80px_color-mix(in_srgb,var(--tm-green)_8%,transparent)]">
                <div className="flex items-center gap-2 border-b border-tm-line px-4 py-3 text-xs text-tm-dim">
                    <i className="h-2.5 w-2.5 rounded-full bg-[#2a3530]" />
                    <i className="h-2.5 w-2.5 rounded-full bg-[#2a3530]" />
                    <i className="h-2.5 w-2.5 rounded-full bg-[#2a3530]" />
                    <span className="ml-2">deploy.log</span>
                </div>
                <pre className="overflow-x-auto p-5 text-[12.5px] leading-[1.9] md:text-[13.5px]">
                    <span className="text-tm-dim">$</span> git push origin main{"\n"}
                    {DEPLOY_LOG.map(([stage, step, result]) => (
                        <span key={step}>
                            <span className="text-tm-dim">→</span> {stage}   {step.padEnd(19, ".")} <span className={result === "3/3" ? "text-tm-amber" : "text-tm-green"}>{result}</span>{"\n"}
                        </span>
                    ))}
                    {"\n"}<span className="text-tm-green">✔ deployed</span> to production{"\n"}
                    <span className="text-tm-dim">$</span> <span className="tm-cursor h-3.5" />
                </pre>
            </div>
        </section>
    );
}
