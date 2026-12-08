import { Metadata } from 'next';
import { Blog } from '@/lib/types';
import { MOCK_DATA } from '@/lib/data';
import PageShell from '@/components/site/PageShell';
import Breadcrumb from '@/components/site/Breadcrumb';
import BlogsListingClient from './BlogsListingClient';
import { getServerApiBase } from '@/lib/config';

export const metadata: Metadata = {
    title: 'Blog | Nagarjun Avala',
    description: 'Thoughts on full-stack development, cloud architecture, and building scalable products.',
    openGraph: {
        title: 'Blog | Nagarjun Avala',
        description: 'Thoughts on full-stack development, cloud architecture, and building scalable products.',
    },
};

async function getAllBlogs(): Promise<Blog[]> {
    try {
        const apiUri = getServerApiBase();
        const res = await fetch(`${apiUri}/portfolio`, {
            next: { revalidate: 300 },
        });
        if (!res.ok) throw new Error('API error');
        const json = await res.json();
        if (json.success && json.data?.blogs && json.data.blogs.length > 0) {
            return json.data.blogs;
        }
    } catch {
        // fall through to mock
    }
    return MOCK_DATA.blogs;
}

export default async function BlogsPage() {
    const blogs = await getAllBlogs();

    return (
        <PageShell>
            <Breadcrumb segments={[{ label: "blog" }]} />
            <header className="tm-container pb-8 pt-10">
                <p className="tm-prompt mb-4">blog tail -f writing.log</p>
                <h1 className="tm-h1">Writing<span className="tm-cursor" aria-hidden /></h1>
                <p className="mt-6 max-w-2xl leading-relaxed md:text-[17px]">
                    Notes on scaling systems, cloud costs and building products from zero.
                </p>
            </header>
            <BlogsListingClient blogs={blogs} />
        </PageShell>
    );
}
