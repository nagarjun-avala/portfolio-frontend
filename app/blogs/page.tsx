import { Metadata } from 'next';
import { Blog } from '@/lib/types';
import PageShell from '@/components/site/PageShell';
import Breadcrumb from '@/components/site/Breadcrumb';
import BlogsListingClient from './BlogsListingClient';
import { getPortfolio } from '@/lib/portfolio';

export const metadata: Metadata = {
    title: 'Blog | Nagarjun Avala',
    description: 'Thoughts on full-stack development, cloud architecture, and building scalable products.',
    openGraph: {
        title: 'Blog | Nagarjun Avala',
        description: 'Thoughts on full-stack development, cloud architecture, and building scalable products.',
    },
};

async function getAllBlogs(): Promise<Blog[]> {
    return (await getPortfolio())?.blogs ?? [];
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
