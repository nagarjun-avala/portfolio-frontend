import PageShell from '@/components/site/PageShell';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import ProjectDetail from '@/components/ProjectDetail';
import { getPortfolio, getProject } from '@/lib/portfolio';
import type { Project } from '@/lib/types';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const project = await getProject(slug);

    if (!project) {
        return { title: "Project Not Found" };
    }

    const description = project.metaDescription || project.description || undefined;
    const image = project.ogImage || project.imageUrl;
    return {
        title: `${project.title} | Project`,
        description,
        keywords: project.keywords?.length ? project.keywords : undefined,
        alternates: { canonical: `/projects/${project.slug}` },
        openGraph: {
            title: project.title,
            description,
            images: image ? [image] : [],
        },
    };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const project = await getProject(slug);
    if (!project) notFound();

    // Previous / next follow the order set in the admin
    const all: Project[] = (await getPortfolio())?.projects ?? [];
    const index = all.findIndex((p) => p.slug === project.slug);
    const prevProject = index > 0 ? all[index - 1] : null;
    const nextProject = index !== -1 && index < all.length - 1 ? all[index + 1] : null;

    return (
        <PageShell>
            <ProjectDetail project={project} prevProject={prevProject} nextProject={nextProject} />
        </PageShell>
    );
}
