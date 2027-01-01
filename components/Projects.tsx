import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Project } from '@/lib/types';
import { firstSentence } from '@/lib/utils';
import SectionHeading from './site/SectionHeading';
import Screenshot from './site/Screenshot';

const LARGE = 3;
const path = (project: Project) => `/projects/${project.slug}`;

export function ProjectLinks({ project }: { project: Project }) {
    return (
        <div className="flex flex-wrap gap-x-6">
            <Link href={path(project)} className="ui-link" aria-label={`${project.title} case study`}>Case study <ArrowRight aria-hidden /></Link>
            {project.liveLink && <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="ui-link" aria-label={`${project.title} live demo`}>Live demo <ArrowUpRight aria-hidden /></a>}
            {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="ui-link" aria-label={`${project.title} on GitHub`}>GitHub <ArrowUpRight aria-hidden /></a>}
        </div>
    );
}

function LargeProject({ project, flip }: { project: Project; flip: boolean }) {
    const facts = [
        ["Hard part", firstSentence(project.challenge)],
        ["Role", project.role],
        ["Stack", project.tags.join(", ")],
    ].filter(([, value]) => value);
    return (
        <article className={`grid items-center gap-x-9 gap-y-6 md:grid-cols-2 xl:gap-x-16 ${flip ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)]" : "lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]"}`}>
            {/* The title below is the link to follow; this one is for the mouse. */}
            <Link href={path(project)} tabIndex={-1} aria-hidden className={`block ${flip ? "md:order-2" : ""} group`}>
                <Screenshot src={project.imageUrl} alt="" className="aspect-[16/10]" />
            </Link>
            <div>
                <p className="text-brand">{[project.category, project.year].filter(Boolean).join(", ")}</p>
                <h3 className="mt-2 font-display text-[clamp(1.9rem,3vw,2.6rem)] font-bold leading-[1.05] tracking-tight text-strong">{project.title}</h3>
                <p className="mt-4 text-[17px] leading-relaxed">{project.description}</p>
                <dl className="mt-6 grid grid-cols-[auto_minmax(0,1fr)]">
                    {facts.map(([label, value]) => (
                        <div key={label} className="col-span-2 grid grid-cols-subgrid border-t border-line py-2.5">
                            <dt className="pr-6 text-dim">{label}</dt>
                            <dd className="text-strong">{value}</dd>
                        </div>
                    ))}
                </dl>
                <div className="mt-3"><ProjectLinks project={project} /></div>
            </div>
        </article>
    );
}

/** The first projects with a screenshot are shown large; the others are a list. */
const ProjectsSection = ({ projects }: { projects: Project[] }) => {
    if (projects.length === 0) return null;
    const large = projects.filter((p) => p.imageUrl).slice(0, LARGE);
    const rest = projects.filter((p) => !large.includes(p));
    return (
        <section id="projects" aria-labelledby="projects-title" className="ui-container ui-section">
            <span id="work" />
            <SectionHeading id="projects-title" title="Selected Projects" link={{ href: "/projects", label: "View all projects" }} />
            <div className="mt-10 grid gap-16 lg:mt-16 lg:gap-26">
                {large.map((project, i) => <LargeProject key={project.id} project={project} flip={i % 2 === 1} />)}
            </div>
            {rest.length > 0 && (
                <>
                    <h3 className="mb-4 mt-20 font-display text-2xl font-medium text-strong">More work</h3>
                    <ul className="border-b border-line">
                        {rest.map((project) => (
                            <li key={project.id} className="grid items-center gap-x-8 gap-y-2 border-t border-line py-5 md:grid-cols-[200px_minmax(0,1fr)_auto] xl:grid-cols-[220px_minmax(0,1.3fr)_minmax(0,1fr)_auto]">
                                <h4 className="ui-h3">{project.title}</h4>
                                <p>{project.description}</p>
                                <p className="text-[15px] text-dim md:col-start-2 xl:col-start-auto">{project.tags.join(", ")}</p>
                                <div className="md:col-start-3 md:row-start-1 xl:col-start-auto xl:row-start-auto"><ProjectLinks project={project} /></div>
                            </li>
                        ))}
                    </ul>
                </>
            )}
        </section>
    );
}

export default ProjectsSection
