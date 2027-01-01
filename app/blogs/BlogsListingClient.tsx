'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Blog } from '@/lib/types';
import Filters from '@/components/site/Filters';
import Screenshot from '@/components/site/Screenshot';
import { blogCover, blogDate, blogExcerpt, blogMeta, blogPath } from '@/lib/blog';

type Props = {
    blogs: Blog[];
};

export default function BlogsListingClient({ blogs }: Props) {
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState<string | null>(null);

    const sorted = useMemo(
        () => [...blogs].sort((a, b) => blogDate(b).localeCompare(blogDate(a))),
        [blogs]
    );

    const categories = useMemo(
        () => Array.from(new Set(blogs.map((b) => b.category).filter(Boolean))) as string[],
        [blogs]
    );

    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase();
        return sorted.filter((b) => {
            const matchesSearch = !q || b.title.toLowerCase().includes(q) || (b.excerpt ?? b.content ?? '').toLowerCase().includes(q);
            return matchesSearch && (!category || b.category === category);
        });
    }, [sorted, search, category]);

    return (
        <div className="ui-container pb-24">
            <Filters of="articles" categories={categories} category={category} onCategory={setCategory} search={search} onSearch={setSearch} />
            <p className="sr-only" aria-live="polite">{filtered.length} {filtered.length === 1 ? 'article' : 'articles'} shown</p>
            {filtered.length === 0 ? (
                <p className="py-20 text-lg">{blogs.length === 0 ? "No articles yet." : "No articles match. Try another word or category."}</p>
            ) : (
                <ul className="mt-10 border-b border-line">
                    {filtered.map((blog) => {
                        const cover = blogCover(blog);
                        return (
                            <li key={blog.id} className="group border-t border-line">
                                <Link href={blogPath(blog)} className={`grid items-center gap-x-12 gap-y-5 py-8 ${cover ? "md:grid-cols-[minmax(0,1fr)_320px]" : ""}`}>
                                    <div className="max-w-3xl">
                                        <p className="text-[15px] text-dim">{blogMeta(blog)}</p>
                                        <h2 className="mt-2 font-display text-[1.75rem] font-bold leading-tight tracking-tight text-strong underline-offset-4 group-hover:underline">{blog.title}</h2>
                                        <p className="mt-2.5 leading-relaxed">{blogExcerpt(blog)}</p>
                                    </div>
                                    {cover && <Screenshot src={cover} alt="" className="aspect-[16/9] max-md:order-first" sizes="(max-width: 768px) 100vw, 320px" />}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
}
