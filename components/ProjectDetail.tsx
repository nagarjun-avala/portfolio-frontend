import { ArrowUpRight } from 'lucide-react';
import { Project } from '@/lib/types';
import Breadcrumb from './site/Breadcrumb';
import Pager from './site/Pager';
import Screenshot from './site/Screenshot';
import { projectStatus } from './ProjectCard';

type Props = {
    project: Project
    prevProject: Project | null
    nextProject: Project | null
}

const ProjectDetail = ({ project, prevProject, nextProject }: Props) => {
    const facts = [
        ["Client", project.client],
        ["Role", project.role],
        ["Year", project.year],
        ["Status", projectStatus(project)],
        ["Stack", project.tags.join(", ")],
    ].filter(([, value]) => value);
    const sections = [
        ["The challenge", project.challenge],
        ["The solution", project.solution],
    ].filter(([, text]) => text);
    const gallery = (project.gallery ?? []).filter(Boolean);

    return (
        <article>
            <Breadcrumb segments={[{ label: "Projects", href: "/projects" }, { label: project.title }]} />

            <header className="ui-container grid items-end gap-x-16 gap-y-9 pb-12 pt-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
                <div>
                    {project.category && <p className="text-brand">{project.category}</p>}
                    <h1 className="ui-h1 mt-3">{project.title}</h1>
                    <p className="mt-6 max-w-2xl text-lg leading-relaxed">{project.description}</p>
                    {(project.liveLink || project.githubUrl) && (
                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                            {project.liveLink && <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="ui-btn">Live demo <ArrowUpRight size={18} aria-hidden /></a>}
                            {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="ui-btn-outline">GitHub <ArrowUpRight size={18} aria-hidden /></a>}
                        </div>
                    )}
                </div>
                <dl className="grid grid-cols-[auto_minmax(0,1fr)] border-b border-line">
                    {facts.map(([label, value]) => (
                        <div key={label} className="col-span-2 grid grid-cols-subgrid border-t border-line py-3">
                            <dt className="pr-6 text-dim">{label}</dt>
                            <dd className="text-strong">{value}</dd>
                        </div>
                    ))}
                </dl>
            </header>

            {project.imageUrl && (
                <div className="ui-container">
                    <Screenshot src={project.imageUrl} alt={`Screenshot of ${project.title}`} sizes="(max-width: 1320px) 100vw, 1200px" priority className="aspect-[16/10]" />
                </div>
            )}

            {sections.length > 0 && (
                <div className="ui-container pt-16">
                    {sections.map(([title, text]) => (
                        <section key={title} className="grid gap-x-16 gap-y-3 border-t border-line py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)]">
                            <h2 className="font-display text-[1.9rem] font-bold leading-tight tracking-tight text-strong">{title}</h2>
                            <p className="max-w-[70ch] whitespace-pre-line text-[17px] leading-[1.75]">{text}</p>
                        </section>
                    ))}
                </div>
            )}

            {gallery.length > 0 && (
                <section aria-labelledby="gallery-title" className="ui-container pt-10">
                    <h2 id="gallery-title" className="font-display text-[1.9rem] font-bold tracking-tight text-strong">Gallery</h2>
                    <div className="mt-6 grid gap-6 sm:grid-cols-2">
                        {gallery.map((img, i) => <Screenshot key={img} src={img} alt={`${project.title} screenshot ${i + 1}`} className="aspect-[16/10]" sizes="(max-width: 640px) 100vw, 50vw" />)}
                    </div>
                </section>
            )}

            <Pager
                label="More projects"
                prev={prevProject ? { href: `/projects/${prevProject.slug}`, title: prevProject.title } : { href: "/projects", title: "All projects" }}
                next={nextProject ? { href: `/projects/${nextProject.slug}`, title: nextProject.title } : { href: "/projects", title: "All projects" }}
            />
        </article>
    );
}

export default ProjectDetail
