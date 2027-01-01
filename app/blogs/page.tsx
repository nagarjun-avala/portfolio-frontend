import { Metadata } from 'next';
import { Blog } from '@/lib/types';
import PageShell from '@/components/site/PageShell';
import PageHeader from '@/components/site/PageHeader';
import Breadcrumb from '@/components/site/Breadcrumb';
import BlogsListingClient from './BlogsListingClient';
import { getPortfolio } from '@/lib/portfolio';

export const metadata: Metadata = {
    title: 'Blog',
    description: 'Thoughts on full-stack development, cloud architecture, and building scalable products.',
    openGraph: {
        title: 'Blog',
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
            <Breadcrumb segments={[{ label: "Writing" }]} />
            <PageHeader title="Writing">Notes on scaling systems, cloud costs and building products from zero.</PageHeader>
            <BlogsListingClient blogs={blogs} />
        </PageShell>
    );
}
