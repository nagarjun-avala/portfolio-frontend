import Image from 'next/image';
import { About } from '@/lib/types';
import SectionHeading from './site/SectionHeading';

type Props = {
    data: About & { languages: string[] }
    name: string
    /** The availability badge from the admin; hidden when empty */
    badge?: string
}

const AboutSection = ({ data, name, badge }: Props) => {
    if (!data) return null;
    const initials = name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();

    return (
        <section id="about" aria-labelledby="about-title" className="tm-container grid gap-10 py-20 lg:grid-cols-[1fr_1.3fr] lg:gap-12">
            <div>
                <SectionHeading id="about-title" title="About" comment="cat about.md" />
                <div className="flex items-center gap-5">
                    <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-lg border border-tm-green bg-[repeating-linear-gradient(0deg,color-mix(in_srgb,var(--tm-green)_8%,transparent)_0_2px,transparent_2px_4px)]">
                        {data.image ? (
                            <Image src={data.image} alt={name ? `Photo of ${name}` : ""} fill sizes="112px" className="object-cover" />
                        ) : (
                            <span className="grid h-full place-items-center font-display text-4xl text-tm-green">{initials}</span>
                        )}
                    </div>
                    <div className="leading-loose">
                        {name && <p className="font-bold text-tm-white">{name}</p>}
                        {data.location && <p className="text-tm-dim">{data.location}</p>}
                        {badge && <p className="text-tm-green">● {badge.toLowerCase()}</p>}
                    </div>
                </div>
            </div>

            <div className="lg:pt-[4.75rem]">
                {data.description && <p className="text-base leading-[1.8] md:text-[17px]">{data.description}</p>}
                <dl className="mt-7 grid grid-cols-[110px_1fr] gap-y-2.5 text-sm md:grid-cols-[140px_1fr] md:text-[15px]">
                    {data.languages?.length > 0 && (
                        <>
                            <dt className="text-tm-dim">languages</dt>
                            <dd>{data.languages.join(" · ")}</dd>
                        </>
                    )}
                    {data.experience?.display && (
                        <>
                            <dt className="text-tm-dim">experience</dt>
                            <dd>{data.experience.display} {data.experience.label?.replace(/^of\s+/i, "").toLowerCase()}</dd>
                        </>
                    )}
                    {data.skills?.length > 0 && (
                        <>
                            <dt className="text-tm-dim">core</dt>
                            <dd className="flex flex-wrap gap-2">
                                {data.skills.slice(0, 8).map((skill) => (
                                    <span key={skill} className="tm-tag">{skill}</span>
                                ))}
                            </dd>
                        </>
                    )}
                    {data.resumeUrl && (
                        <>
                            <dt className="text-tm-dim">resume</dt>
                            <dd>
                                <a href={data.resumeUrl} target="_blank" rel="noopener noreferrer" className="text-tm-green hover:underline">
                                    resume.pdf ↗
                                </a>
                            </dd>
                        </>
                    )}
                </dl>
            </div>
        </section>
    );
}

export default AboutSection
