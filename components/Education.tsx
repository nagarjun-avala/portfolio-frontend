import { Education } from '@/lib/types'
import SectionHeading from './site/SectionHeading';

type Props = { education: Education[] }

const yearOf = (date?: string | Date | null) => (date ? String(new Date(date).getFullYear()) : "now");

const EducationSection = ({ education }: Props) => {
    if (!education || education.length === 0) return null;
    return (
        <section id="education" aria-labelledby="education-title">
            <SectionHeading id="education-title" title="Education" comment="cat ~/.education" />
            <ol className="space-y-4">
                {education.map((edu) => (
                    <li key={edu.id} className="tm-card p-5">
                        <p className="text-xs text-tm-dim">
                            {edu.startDate ? `${yearOf(edu.startDate)} → ` : ""}{yearOf(edu.endDate)}
                            {edu.location ? ` · ${edu.location}` : ""}
                        </p>
                        <h3 className="mt-2 font-display text-xl font-bold text-tm-white">{edu.degree}</h3>
                        <p className="mt-1 text-sm">{edu.institution}</p>
                        {edu.coursework && edu.coursework.length > 0 && (
                            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Coursework">
                                {edu.coursework.map((course) => (
                                    <li key={course} className="tm-tag">{course.toLowerCase()}</li>
                                ))}
                            </ul>
                        )}
                    </li>
                ))}
            </ol>
        </section>
    );
}

export default EducationSection
