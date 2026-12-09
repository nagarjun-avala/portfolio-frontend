import Link from 'next/link';
import Image from 'next/image';
import { Project } from '@/lib/types';
import Breadcrumb from './site/Breadcrumb';
import ShotPlaceholder from './site/ShotPlaceholder';

type Props = {
    project: Project
    prevProject: Project | null
    nextProject: Project | null
}

const statusText = (project: Project) => {
    if (project.status === 'IN_PROGRESS') return { text: '◌ in progress', className: 'text-tm-amber' };
    if (project.status === 'ARCHIVED') return { text: '◌ archived', className: 'text-tm-dim' };
    return { text: project.liveLink ? '● live' : '● shipped', className: 'text-tm-green' };
};

const ProjectDetail = ({ project, prevProject, nextProject }: Props) => {
    const status = statusText(project);
    const meta: [string, string | undefined][] = [
        ['client', project.client],
        ['role', project.role],
        ['year', project.year],
        ['category', project.category?.toLowerCase()],
    ];

    return (
        <article>
            <Breadcrumb segments={[{ label: "work", href: "/projects" }, { label: project.slug }]} />

            <header className="tm-container grid items-end gap-10 pb-9 pt-10 lg:grid-cols-[1.4fr_1fr]">
                <div>
                    <p className="tm-prompt mb-4">{project.slug} git:(<span className="text-tm-amber">main</span>) cat README.md</p>
                    <h1 className="tm-h1">{project.title}</h1>
                    <p className="mt-6 leading-relaxed md:text-[17px]">{project.description}</p>
                </div>
                <dl className="tm-card grid grid-cols-[100px_1fr] gap-y-3 p-5 md:p-6">
                    {meta.filter(([, value]) => value).map(([key, value]) => (
                        <div key={key} className="contents">
                            <dt className="text-tm-dim">{key}</dt>
                            <dd className="text-tm-white">{value}</dd>
                        </div>
                    ))}
                    <dt className="text-tm-dim">status</dt>
                    <dd className={status.className}>{status.text}</dd>
                </dl>
            </header>

            <div className="tm-container">
                <ShotPlaceholder src={project.imageUrl} alt={`Screenshot of ${project.title}`} sizes="100vw" priority className="aspect-video rounded-lg" />
            </div>

            <div className="tm-container grid gap-12 py-16 lg:grid-cols-[1fr_340px] lg:gap-14">
                <div className="space-y-10">
                    {project.challenge && (
                        <section>
                            <h2 className="font-display text-3xl font-bold text-tm-white"><span className="text-tm-green"># </span>The challenge</h2>
                            <p className="mt-4 text-base leading-[1.8] md:text-[17px]">{project.challenge}</p>
                        </section>
                    )}
                    {project.solution && (
                        <section>
                            <h2 className="font-display text-3xl font-bold text-tm-white"><span className="text-tm-green"># </span>The solution</h2>
                            <p className="mt-4 text-base leading-[1.8] md:text-[17px]">{project.solution}</p>
                        </section>
                    )}
                    {!project.challenge && !project.solution && (
                        <section>
                            <h2 className="font-display text-3xl font-bold text-tm-white"><span className="text-tm-green"># </span>Overview</h2>
                            <p className="mt-4 text-base leading-[1.8] md:text-[17px]">{project.description}</p>
                        </section>
                    )}
                    {project.gallery && project.gallery.filter(Boolean).length > 0 && (
                        <section>
                            <h2 className="font-display text-3xl font-bold text-tm-white"><span className="text-tm-green"># </span>Gallery</h2>
                            <div className="mt-5 grid gap-5 sm:grid-cols-2">
                                {project.gallery.filter(Boolean).map((img, i) => (
                                    <div key={img} className="tm-shot relative aspect-video">
                                        <Image src={img} alt={`${project.title} screenshot ${i + 1}`} fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>

                <aside className="tm-card h-fit p-6">
                    <h2 className="mb-3.5 text-sm text-tm-dim">{"// stack"}</h2>
                    <ul className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                            <li key={tag} className="tm-tag">{tag.toLowerCase()}</li>
                        ))}
                    </ul>
                    {(project.liveLink || project.githubUrl) && (
                        <>
                            <h2 className="mb-3 mt-7 text-sm text-tm-dim">{"// links"}</h2>
                            <div className="flex flex-col gap-2.5">
                                {project.liveLink && (
                                    <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="tm-btn-outline">$ open --live ↗</a>
                                )}
                                {project.githubUrl && (
                                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="tm-btn-ghost">$ git clone ↗</a>
                                )}
                            </div>
                        </>
                    )}
                </aside>
            </div>

            <nav aria-label="More projects" className="tm-container">
                <div className="grid overflow-hidden rounded-lg border border-tm-line sm:grid-cols-2">
                    {prevProject ? (
                        <Link href={`/projects/${prevProject.slug}`} className="flex flex-col gap-2 p-6 hover:bg-tm-panel">
                            <span className="text-tm-dim">← cd ../prev</span>
                            <span className="font-display text-xl font-bold text-tm-white">{prevProject.title}</span>
                        </Link>
                    ) : (
                        <Link href="/projects" className="flex flex-col gap-2 p-6 hover:bg-tm-panel">
                            <span className="text-tm-dim">← cd ..</span>
                            <span className="font-display text-xl font-bold text-tm-white">All projects</span>
                        </Link>
                    )}
                    {nextProject ? (
                        <Link href={`/projects/${nextProject.slug}`} className="flex flex-col gap-2 border-t border-tm-line p-6 text-right hover:bg-tm-panel sm:border-l sm:border-t-0">
                            <span className="text-tm-dim">cd ../next →</span>
                            <span className="font-display text-xl font-bold text-tm-white">{nextProject.title}</span>
                        </Link>
                    ) : (
                        <Link href="/projects" className="flex flex-col gap-2 border-t border-tm-line p-6 text-right hover:bg-tm-panel sm:border-l sm:border-t-0">
                            <span className="text-tm-dim">cd .. →</span>
                            <span className="font-display text-xl font-bold text-tm-white">All projects</span>
                        </Link>
                    )}
                </div>
            </nav>
        </article>
    );
}

export default ProjectDetail
