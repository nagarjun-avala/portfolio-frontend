import { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/config';
import { blogPath, getPortfolio } from '@/lib/portfolio';

// Public items only (getPortfolio drops drafts and private items). If the API
// is down the error propagates, and Next.js keeps serving the last sitemap.
async function getPortfolioData() {
    return (await getPortfolio()) ?? { blogs: [], projects: [] };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = SITE_URL;
    const data = await getPortfolioData();

    const staticRoutes: MetadataRoute.Sitemap = [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 1,
        },
        {
            url: `${baseUrl}/blogs`,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/projects`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/uses`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.5,
        },
        {
            url: `${baseUrl}/contact`,
            lastModified: new Date(),
            changeFrequency: 'yearly',
            priority: 0.6,
        },
    ];

    const blogRoutes: MetadataRoute.Sitemap = (data.blogs ?? []).map(
        (blog: { id: string; slug: string; updatedAt?: string }) => ({
            url: `${baseUrl}${blogPath(blog)}`,
            lastModified: blog.updatedAt ? new Date(blog.updatedAt) : new Date(),
            changeFrequency: 'monthly' as const,
            priority: 0.7,
        })
    );

    const projectRoutes: MetadataRoute.Sitemap = (data.projects ?? []).map(
        (project: { slug: string; updatedAt?: string }) => ({
            url: `${baseUrl}/projects/${project.slug}`,
            lastModified: project.updatedAt ? new Date(project.updatedAt) : new Date(),
            changeFrequency: 'monthly' as const,
            priority: 0.7,
        })
    );

    return [...staticRoutes, ...blogRoutes, ...projectRoutes];
}
