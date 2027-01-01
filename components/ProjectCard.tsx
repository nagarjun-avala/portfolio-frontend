import Link from 'next/link';
import { Project } from '@/lib/types';
import Screenshot from './site/Screenshot';

export const projectStatus = (project: Project) => {
    if (project.status === 'IN_PROGRESS') return 'In progress';
    if (project.status === 'ARCHIVED') return 'Archived';
    return project.liveLink ? 'Live' : 'Completed';
};

export default function ProjectCard({ project }: { project: Project }) {
    return (
        <Link href={`/projects/${project.slug}`} className="group block">
            {project.imageUrl && <Screenshot src={project.imageUrl} alt="" className="mb-5 aspect-[16/10]" sizes="(max-width: 768px) 100vw, 50vw" />}
            <div className={project.imageUrl ? undefined : "border-t border-line pt-5"}>
                <p className="flex flex-wrap justify-between gap-x-4 text-[15px]">
                    <span className="text-brand">{[project.category, project.year].filter(Boolean).join(", ")}</span>
                    <span className="text-dim">{projectStatus(project)}</span>
                </p>
                <h2 className="mt-2 font-display text-[1.75rem] font-bold leading-tight tracking-tight text-strong underline-offset-4 group-hover:underline">{project.title}</h2>
                <p className="mt-2.5 leading-relaxed">{project.description}</p>
                {project.tags.length > 0 && <p className="mt-3 text-[15px] text-dim">{project.tags.join(", ")}</p>}
            </div>
        </Link>
    );
}
