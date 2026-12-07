import { Metadata } from 'next';
import { Project } from '@/lib/types';
import { MOCK_DATA } from '@/lib/data';
import PageShell from '@/components/site/PageShell';
import Breadcrumb from '@/components/site/Breadcrumb';
import ProjectsListingClient from './ProjectsListingClient';
import { getServerApiBase } from '@/lib/config';

export const metadata: Metadata = {
    title: 'Projects | Nagarjun Avala',
    description: 'A showcase of full-stack projects spanning EdTech, cloud infrastructure, and developer tools.',
    openGraph: {
        title: 'Projects | Nagarjun Avala',
        description: 'A showcase of full-stack projects spanning EdTech, cloud infrastructure, and developer tools.',
    },
};

async function getAllProjects(): Promise<Project[]> {
    try {
        const apiUri = getServerApiBase();
        const res = await fetch(`${apiUri}/portfolio`, {
            next: { revalidate: 300 },
        });
        if (!res.ok) throw new Error('API error');
        const json = await res.json();
        if (json.success && json.data?.projects && json.data.projects.length > 0) {
            return json.data.projects;
        }
    } catch {
        // fall through to mock
    }
    return MOCK_DATA.projects;
}

export default async function ProjectsPage() {
    const projects = await getAllProjects();

    return (
        <PageShell>
            <Breadcrumb segments={[{ label: "work" }]} />
            <header className="tm-container pb-7 pt-10">
                <p className="tm-prompt mb-4">work ls -la</p>
                <h1 className="tm-h1">Projects<span className="tm-cursor" aria-hidden /></h1>
                <p className="mt-6 max-w-2xl leading-relaxed md:text-[17px]">
                    Things I&apos;ve designed, built and deployed — products, tools and experiments across full-stack, cloud and DevOps.
                </p>
            </header>
            <ProjectsListingClient projects={projects} />
        </PageShell>
    );
}
