import PageShell from '@/components/site/PageShell';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import BlogDetail from '@/components/BlogDetail';
import BlogViewCounter from '@/components/BlogViewCounter';
import { blogDate } from '@/lib/blog';
import { blogPath, getBlog, getPortfolio } from '@/lib/portfolio';
import { getSiteSeo } from '@/lib/seo';
import type { Blog } from '@/lib/types';

// The [id] segment accepts a post's slug (used in links) or its id (older links).
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
    const { id } = await params;
    const blog = await getBlog(id);

    if (!blog) {
        return { title: "Blog Not Found" };
    }

    const description = blog.metaDescription || blog.excerpt || blog.title;
    const image = blog.ogImage || blog.coverImage;
    return {
        title: blog.metaTitle || `${blog.title} | Blog`,
        description,
        keywords: blog.keywords?.length ? blog.keywords : undefined,
        alternates: { canonical: blogPath(blog) },
        openGraph: {
            type: 'article',
            title: blog.title,
            description,
            publishedTime: blog.publishedAt ? new Date(blog.publishedAt).toISOString() : undefined,
            images: image ? [image] : [],
        },
    };
}

export default async function BlogPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const blog = await getBlog(id);
    if (!blog) notFound();

    // Prev/next by date, from the full list of posts
    const portfolio = await getPortfolio();
    const allBlogs: Blog[] = portfolio?.blogs ?? [];
    const authorName: string | undefined = portfolio?.name || undefined;
    const { jobTitle } = await getSiteSeo();
    const sorted = [...allBlogs].sort((a, b) => blogDate(b).localeCompare(blogDate(a)));
    const index = sorted.findIndex((b) => b.id === blog.id);
    const nextBlog = index > 0 ? sorted[index - 1] : null;
    const prevBlog = index !== -1 && index < sorted.length - 1 ? sorted[index + 1] : null;

    return (
        <PageShell>
            <BlogDetail blog={blog} authorName={authorName} authorTitle={jobTitle} prevBlog={prevBlog} nextBlog={nextBlog} />
            <BlogViewCounter id={blog.id} />
        </PageShell>
    );
}
