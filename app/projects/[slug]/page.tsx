import { MOCK_DATA } from '@/lib/data';
import { Project } from '@/lib/types';
import PageShell from '@/components/site/PageShell';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import ProjectDetail from '@/components/ProjectDetail';
import { getServerApiBase } from '@/lib/config';

// Fetch Project Data
async function getProject(slug: string): Promise<Project | null> {
    try {
        const apiUri = getServerApiBase();
        const res = await fetch(`${apiUri}/portfolio/projects/${slug}`, {
            next: { revalidate: 60 }
        });

        if (!res.ok) return null;

        const json = await res.json();
        return json.success ? json.data : null;
    } catch (error) {
        console.error("Failed to fetch project:", error);
        return null;
    }
}

// Generate Metadata
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const project = await getProject(slug);

    if (!project) {
        return {
            title: "Project Not Found",
        };
    }

    return {
        title: `${project.title} | Project`,
        description: project.desc,
        openGraph: {
            images: project.img ? [project.img] : [],
        }
    };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const project = await getProject(slug);

    // Fallback to MOCK_DATA if API fails or project not found in API (for dev continuity if API is empty)
    const displayProject = project || MOCK_DATA.projects.find(p => p.slug === slug);

    if (!displayProject) notFound();

    // Determine Prev/Next project dynamically. 
    // Usually handled by passing an array, but here we'll fetch full profile to establish siblings
    let allProjects = MOCK_DATA.projects;
    try {
        // The backend has no /portfolio/profile route; /portfolio returns all projects.
        const profileRes = await fetch(`${getServerApiBase()}/portfolio`, { next: { revalidate: 300 } });
        if (profileRes.ok) {
            const profileJson = await profileRes.json();
            if (profileJson.success && profileJson.data?.projects?.length > 0) {
                allProjects = profileJson.data.projects;
            }
        }
    } catch {
        // Fallback to MOCK_DATA
    }

    const index = allProjects.findIndex(p => p.slug === slug);
    const prevProject = index > 0 ? allProjects[index - 1] : null;
    const nextProject = index !== -1 && index < allProjects.length - 1 ? allProjects[index + 1] : null;

    return (
        <PageShell>
            <ProjectDetail project={displayProject} prevProject={prevProject} nextProject={nextProject} />
        </PageShell>
    );
}
