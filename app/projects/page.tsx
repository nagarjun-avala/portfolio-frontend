import { Metadata } from 'next';
import { Project } from '@/lib/types';
import PageShell from '@/components/site/PageShell';
import PageHeader from '@/components/site/PageHeader';
import Breadcrumb from '@/components/site/Breadcrumb';
import ProjectsListingClient from './ProjectsListingClient';
import { getPortfolio } from '@/lib/portfolio';

export const metadata: Metadata = {
    title: 'Projects',
    description: 'A showcase of full-stack projects spanning EdTech, cloud infrastructure, and developer tools.',
    openGraph: {
        title: 'Projects',
        description: 'A showcase of full-stack projects spanning EdTech, cloud infrastructure, and developer tools.',
    },
};

async function getAllProjects(): Promise<Project[]> {
    return (await getPortfolio())?.projects ?? [];
}

export default async function ProjectsPage() {
    const projects = await getAllProjects();

    return (
        <PageShell>
            <Breadcrumb segments={[{ label: "Projects" }]} />
            <PageHeader title="Projects">Things I&apos;ve designed, built and deployed: products, tools and experiments across full-stack, cloud and DevOps.</PageHeader>
            <ProjectsListingClient projects={projects} />
        </PageShell>
    );
}
