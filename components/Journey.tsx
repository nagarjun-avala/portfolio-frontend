import { Certification, Education, Experience } from '@/lib/types';
import { buildTimeline } from '@/lib/timeline';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from './site/SectionHeading';

type Props = {
    experience: Experience[]
    education: Education[]
    certifications: Certification[]
}

const monthYear = (date?: string | Date) =>
    date ? new Date(date).toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' }) : "";

/** Experience and education on a line of years (a plain list on small screens), then certifications. */
export default function Journey({ experience, education, certifications }: Props) {
    const { years, entries } = buildTimeline(experience, education);
    if (entries.length === 0 && certifications.length === 0) return null;

    return (
        <section id="experience" aria-labelledby="experience-title" className="ui-container ui-section">
            <SectionHeading id="experience-title" title="My Journey" />
            {entries.length > 0 && (
                <div className="mt-11" style={{ "--years": years.length } as React.CSSProperties}>
                    <div aria-hidden className="hidden grid-cols-[repeat(var(--years),1fr)] text-[15px] text-dim lg:grid">
                        {years.map((year) => <span key={year} className="border-l border-line pb-3 pl-2.5">{year}</span>)}
                    </div>
                    <ol id="education" className="max-lg:space-y-7 max-lg:border-l-2 max-lg:border-brand-deep max-lg:pl-5 lg:timeline-grid">
                        {entries.map((entry) => {
                            // Text of a bar that starts late hangs from its right end, so it stays on the page
                            const late = entry.left > 60;
                            return (
                                <li key={entry.id} className="lg:pb-5 lg:pt-3">
                                    <div aria-hidden className="relative hidden h-3 lg:block">
                                        <span
                                            className={`absolute inset-y-0 min-w-3 rounded-full ${entry.kind === 'work' ? "bg-brand-deep" : "bg-[#52525b]"}`}
                                            style={{ left: `${entry.left}%`, width: `${entry.right - entry.left}%` }}
                                        />
                                    </div>
                                    <div
                                        className={`lg:flex lg:pl-(--from) lg:pr-(--to) ${late ? "lg:justify-end lg:text-right" : ""}`}
                                        style={{ "--from": late ? "0px" : `${entry.left}%`, "--to": late ? `${100 - entry.right}%` : "0px" } as React.CSSProperties}
                                    >
                                        {/* Covers the year lines behind the text */}
                                        <div className={`relative max-w-[620px] bg-page lg:pb-0.5 lg:pt-3 ${late ? "lg:pl-4" : "lg:left-px lg:pr-4"}`}>
                                            <h3 className="ui-h3">{entry.title}</h3>
                                            <p className="mt-1 text-strong">{entry.place}</p>
                                            {entry.text && <p className="mt-1 leading-relaxed">{entry.text}</p>}
                                            <p className="mt-1 text-[15px] text-dim">{entry.when}</p>
                                        </div>
                                    </div>
                                </li>
                            );
                        })}
                    </ol>
                </div>
            )}

            {certifications.length > 0 && (
                <div id="certifications" className="mt-16">
                    <h3 className="mb-4 font-display text-2xl font-medium text-strong">Certifications</h3>
                    <ul className="border-b border-line">
                        {certifications.map((cert) => {
                            const url = cert.credentialURL || cert.verificationLink;
                            return (
                                <li key={cert.id} className="grid items-center gap-x-8 gap-y-1 border-t border-line py-4 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_170px]">
                                    <h4 className="ui-h3">{cert.name}</h4>
                                    <p className="text-dim">
                                        {[cert.organization, monthYear(cert.issueDate)].filter(Boolean).join(", ")}
                                        {cert.credentialID && <span className="block text-[15px]">ID {cert.credentialID}</span>}
                                    </p>
                                    {url && <a href={url} target="_blank" rel="noopener noreferrer" className="ui-link" aria-label={`View credential: ${cert.name}`}>View credential <ArrowUpRight aria-hidden /></a>}
                                </li>
                            );
                        })}
                    </ul>
                </div>
            )}
        </section>
    );
}
