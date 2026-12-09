import Link from 'next/link';
import { Project } from '@/lib/types';
import ShotPlaceholder from './site/ShotPlaceholder';

const statusLabel = (project: Project) => {
    if (project.status === 'IN_PROGRESS') return { text: '◌ in progress', className: 'text-tm-amber' };
    if (project.status === 'ARCHIVED') return { text: '◌ archived', className: 'text-tm-dim' };
    if (project.liveLink) return { text: '● live', className: 'text-tm-green' };
    return { text: '● shipped', className: 'text-tm-green' };
};

type Props = {
    project: Project
    index: number
    headingLevel?: 'h2' | 'h3'
}

export default function ProjectCard({ project, index, headingLevel = 'h3' }: Props) {
    const status = statusLabel(project);
    const Heading = headingLevel;
    return (
        <Link href={`/projects/${project.slug}`} className="tm-card group flex flex-col p-5 md:p-7">
            <ShotPlaceholder src={project.imageUrl} alt="" className="mb-6 aspect-[16/8]" />
            <div className="flex justify-between gap-4 text-xs text-tm-dim">
                <span>
                    {String(index + 1).padStart(2, "0")} · {project.category?.toLowerCase()}{project.year ? ` · ${project.year}` : ""}
                </span>
                <span className={status.className}>{status.text}</span>
            </div>
            <Heading className="mt-3 font-display text-2xl font-bold text-tm-white group-hover:text-tm-green md:text-[1.75rem]">
                {project.title}
            </Heading>
            <p className="mt-2 leading-relaxed">{project.description}</p>
            {project.tags?.length > 0 && (
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                    {project.tags.map((tag) => (
                        <li key={tag} className="tm-tag">{tag.toLowerCase()}</li>
                    ))}
                </ul>
            )}
        </Link>
    );
}
