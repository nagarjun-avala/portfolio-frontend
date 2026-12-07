import { MOCK_DATA } from '@/lib/data';
import { Blog } from '@/lib/types';
import PageShell from '@/components/site/PageShell';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import BlogDetail from '@/components/BlogDetail';
import { blogDate } from '@/lib/blog';
import { getServerApiBase } from '@/lib/config';

// Fetch Blog Data
async function getBlog(id: string): Promise<Blog | null> {
    try {
        const apiUri = getServerApiBase();
        const res = await fetch(`${apiUri}/portfolio/blogs/${id}`, {
            next: { revalidate: 60 }
        });

        if (!res.ok) return null;

        const json = await res.json();
        return json.success ? json.data : null;
    } catch (error) {
        console.error("Failed to fetch blog:", error);
        return null;
    }
}

// Generate Metadata
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
    const { id } = await params;
    const blog = await getBlog(id);

    if (!blog) {
        return {
            title: "Blog Not Found",
        };
    }

    return {
        title: `${blog.title} | Blog`,
        description: blog.excerpt || blog.title,
        openGraph: {
            images: blog.image ? [blog.image] : [],
        }
    };
}

export default async function BlogPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const blog = await getBlog(id);

    // Fallback to MOCK_DATA
    const displayBlog = blog || MOCK_DATA.blogs.find(b => b.id === id);

    if (!displayBlog) notFound();

    // Prev/next by date, from the full list of posts
    let allBlogs: Blog[] = MOCK_DATA.blogs;
    let authorName = MOCK_DATA.name;
    try {
        const res = await fetch(`${getServerApiBase()}/portfolio`, { next: { revalidate: 300 } });
        if (res.ok) {
            const json = await res.json();
            if (json.success && json.data?.blogs?.length > 0) allBlogs = json.data.blogs;
            if (json.success && json.data?.name) authorName = json.data.name;
        }
    } catch {
        // keep mock data
    }
    const sorted = [...allBlogs].sort((a, b) => blogDate(b).localeCompare(blogDate(a)));
    const index = sorted.findIndex((b) => b.id === displayBlog.id);
    const nextBlog = index > 0 ? sorted[index - 1] : null;
    const prevBlog = index !== -1 && index < sorted.length - 1 ? sorted[index + 1] : null;

    return (
        <PageShell>
            <BlogDetail blog={displayBlog} authorName={authorName} prevBlog={prevBlog} nextBlog={nextBlog} />
        </PageShell>
    );
}
