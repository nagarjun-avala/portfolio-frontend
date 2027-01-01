import { FaAws } from 'react-icons/fa6';
import { SiDocker, SiExpress, SiGithubactions, SiMongodb, SiNextdotjs, SiNodedotjs, SiPostgresql, SiPrisma, SiReact, SiTypescript } from 'react-icons/si';
import type { IconType } from 'react-icons';

/** Main technologies, in the order they are shown. Only the ones in the admin's skills appear. */
const MAIN: [name: string, match: RegExp, icon: IconType][] = [
    ["React", /^react(\.?js)?$/i, SiReact],
    ["Next.js", /^next\.?js$/i, SiNextdotjs],
    ["TypeScript", /^typescript$/i, SiTypescript],
    ["Node.js", /^node\.?js$/i, SiNodedotjs],
    ["Express.js", /^express(\.?js)?$/i, SiExpress],
    ["PostgreSQL", /^postgres(ql)?$/i, SiPostgresql],
    ["Prisma", /^prisma( orm)?$/i, SiPrisma],
    ["MongoDB", /^mongodb$/i, SiMongodb],
    ["Docker", /^docker$/i, SiDocker],
    ["GitHub Actions", /^github actions$/i, SiGithubactions],
    ["AWS", /^aws\b/i, FaAws],
];

export function TechStrip({ technologies }: { technologies: string[] }) {
    const shown = MAIN.filter(([, match]) => technologies.some((t) => match.test(t.trim())));
    if (shown.length === 0) return null;
    return (
        <div className="border-y border-line">
            <ul aria-label="Main technologies" className="ui-container flex flex-wrap gap-x-5 gap-y-3.5 py-5.5 text-[15px] lg:justify-between">
                {shown.map(([name, , Icon]) => (
                    <li key={name} className="flex items-center gap-2"><Icon size={19} aria-hidden className="text-[#9f93c4]" />{name}</li>
                ))}
            </ul>
        </div>
    );
}

export type Fact = { value: string; label: string };

/** Headline numbers, all counted from the admin's content. */
export function Facts({ facts }: { facts: Fact[] }) {
    if (facts.length === 0) return null;
    return (
        <section aria-label="At a glance" className="ui-container">
            <dl className="grid grid-cols-2 gap-x-8 gap-y-9 pt-9 md:grid-cols-4">
                {facts.map((fact) => (
                    <div key={fact.label} className="flex flex-col">
                        <dt className="order-2 mt-2.5 text-dim">{fact.label}</dt>
                        <dd className="font-display text-[clamp(2.1rem,4vw,3.5rem)] font-bold leading-none tracking-tight text-strong">{fact.value}</dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}
