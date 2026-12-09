import { Experience } from '@/lib/types';
import SectionHeading from './site/SectionHeading';

type Props = {
    experience: Experience[]
}

const yearOf = (date: string | Date | "present" | null) => {
    if (!date || date === "present") return "now";
    return String(new Date(date).getFullYear());
};

const ExperienceSection = ({ experience }: Props) => {
    if (!experience || experience.length === 0) return null;

    const sorted = [...experience].sort((a, b) => {
        const end = (e: Experience) => (!e.endDate || e.endDate === "present" ? Date.now() : new Date(e.endDate).getTime());
        return end(b) - end(a);
    });

    return (
        <section id="experience" aria-labelledby="experience-title">
            <SectionHeading id="experience-title" title="Experience" comment="git log" />
            <ol>
                {sorted.map((exp) => {
                    const start = yearOf(exp.startDate);
                    const end = yearOf(exp.endDate);
                    return (
                        <li key={exp.id} className="grid gap-1 border-b border-dashed border-tm-line py-5 sm:grid-cols-[150px_1fr] sm:gap-4">
                            <span className="text-tm-amber">{start === end ? start : `${start} → ${end}`}</span>
                            <div>
                                <h3 className="font-bold text-tm-white">
                                    {exp.role} <span className="text-tm-dim">·</span> {exp.company}
                                </h3>
                                <p className="mt-1.5 leading-relaxed">{exp.description}</p>
                            </div>
                        </li>
                    );
                })}
            </ol>
        </section>
    );
}

export default ExperienceSection
