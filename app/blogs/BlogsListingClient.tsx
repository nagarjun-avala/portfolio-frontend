'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Blog } from '@/lib/types';
import ShotPlaceholder from '@/components/site/ShotPlaceholder';
import { blogCover, blogDate, blogReadTime, blogPath } from '@/lib/blog';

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
    const [latest] = sorted;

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

    const excerpt = (blog: Blog) => blog.excerpt || (blog.content ?? '').replace(/[#*_`>]/g, '').slice(0, 160);

    return (
        <div className="tm-container pb-12">
            {latest && (
                <Link href={blogPath(latest)} className="tm-card group mb-12 grid gap-8 p-4 md:grid-cols-2">
                    <ShotPlaceholder src={blogCover(latest)} alt="" className="aspect-video md:aspect-auto md:min-h-72" />
                    <div className="px-2 py-3">
                        <span className="rounded border border-tm-green px-2.5 py-1 text-xs text-tm-green">● latest</span>
                        <p className="mb-2.5 mt-5 text-sm text-tm-dim">
                            {blogDate(latest)}{latest.category ? ` · ${latest.category.toLowerCase()}` : ''}{blogReadTime(latest) ? ` · ${blogReadTime(latest)} read` : ''}
                        </p>
                        <h2 className="font-display text-3xl font-bold leading-tight text-tm-white group-hover:text-tm-green md:text-4xl">{latest.title}</h2>
                        <p className="mt-4 leading-relaxed">{excerpt(latest)}</p>
                        <p className="mt-6 text-tm-green">→ less {latest.slug || latest.id}.md</p>
                    </div>
                </Link>
            )}

            <div className="mb-3 flex flex-col gap-4 lg:flex-row lg:items-center">
                <div className="flex flex-wrap items-center gap-2.5" role="group" aria-label="Filter by tag">
                    <span className="text-tm-dim">$ ls --tag=</span>
                    <button type="button" className="tm-chip" aria-pressed={!category} onClick={() => setCategory(null)}>all</button>
                    {categories.map((cat) => (
                        <button key={cat} type="button" className="tm-chip" aria-pressed={category === cat} onClick={() => setCategory(category === cat ? null : cat)}>
                            {cat.toLowerCase()}
                        </button>
                    ))}
                </div>
                <label className="relative lg:ml-auto lg:w-80">
                    <span className="sr-only">Search posts</span>
                    <span aria-hidden className="absolute left-4 top-1/2 -translate-y-1/2 text-tm-dim">/</span>
                    <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="search posts…" className="tm-input py-2.5 pl-9 text-sm" />
                </label>
            </div>

            {filtered.length === 0 ? (
                <p className="py-20 text-center text-tm-dim" role="status">
                    ls: no posts match{search ? ` “${search}”` : ''}
                </p>
            ) : (
                <ul>
                    {filtered.map((blog) => (
                        <li key={blog.id}>
                            <Link href={blogPath(blog)} className="group grid gap-1.5 border-b border-dashed border-tm-line py-6 md:grid-cols-[130px_190px_1fr_auto] md:gap-3">
                                <span className="text-tm-dim">{blogDate(blog)}</span>
                                {blog.category ? <span className="text-tm-amber">[{blog.category.toLowerCase()}]</span> : <span />}
                                <span>
                                    <span className="block font-display text-xl font-medium text-tm-white group-hover:text-tm-green md:text-[1.35rem]">{blog.title}</span>
                                    <span className="mt-1.5 block line-clamp-2">{excerpt(blog)}</span>
                                </span>
                                <span className="text-tm-dim">{blogReadTime(blog)} →</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
