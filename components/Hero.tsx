import Link from 'next/link';
import { ArrowDown, Mail } from 'lucide-react';
import { Hero, HomeMap } from '@/lib/types';
import ProjectMap from './ProjectMap';

type Props = {
    data: Hero
    homeMap: HomeMap | null
}

/** Shown until a headline is saved in the admin (Profile, Home page intro). */
const HEADLINE = "Building scalable web applications with *modern technologies* and thoughtful design.";

/** Words between *stars* are shown in the accent colour. */
function Headline({ text }: { text: string }) {
    return text.split(/\*([^*]+)\*/).map((part, i) => (i % 2 ? <span key={i} className="text-brand">{part}</span> : part));
}

export const HeroSection = ({ data, homeMap }: Props) => (
    <section id="home" aria-labelledby="hero-title" className="ui-container grid items-center gap-x-14 gap-y-12 pb-14 pt-11 lg:grid-cols-[minmax(0,1.16fr)_minmax(0,1fr)] lg:pb-22 lg:pt-16">
        <div className={homeMap?.core ? undefined : "lg:col-span-2 lg:max-w-4xl"}>
            {data.badge && (
                <p className="flex items-center gap-2.5 text-[15px] font-medium text-success">
                    <span aria-hidden className="size-[9px] rounded-full bg-[#22c55e]" />
                    {data.badge}
                </p>
            )}
            <h1 id="hero-title" className="ui-h1 mt-6"><Headline text={data.headline || HEADLINE} /></h1>
            {data.description && <p className="mt-7 max-w-[540px] text-lg leading-relaxed">{data.description}</p>}
            {data.roles.length > 0 && <p className="mt-3 text-dim">{data.roles.join(" | ")}</p>}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {data.ctaPrimary && (
                    <Link href={data.ctaPrimaryLink || "/#projects"} className="ui-btn">{data.ctaPrimary} <ArrowDown size={18} aria-hidden /></Link>
                )}
                {data.ctaSecondary && (
                    <Link href={data.ctaSecondaryLink || "/#contact"} className="ui-btn-outline">{data.ctaSecondary} <Mail size={18} aria-hidden /></Link>
                )}
            </div>
        </div>
        <ProjectMap map={homeMap} />
    </section>
);
