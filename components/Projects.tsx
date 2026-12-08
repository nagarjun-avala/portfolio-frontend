import { Project } from '@/lib/types';
import SectionHeading from './site/SectionHeading';
import ProjectCard from './ProjectCard';

type Props = {
    projects: Project[]
}

const ProjectsSection = ({ projects }: Props) => {
    if (!projects || projects.length === 0) return null;
    return (
        <section id="work" aria-labelledby="work-title" className="tm-container py-12">
            <SectionHeading id="work-title" title="Projects" comment="ls ./work" link={{ href: "/projects", label: "ls -a ./work" }} />
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {projects.slice(0, 4).map((project, i) => (
                    <ProjectCard key={project.id} project={project} index={i} />
                ))}
            </div>
        </section>
    );
}

export default ProjectsSection
