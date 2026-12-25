import Link from 'next/link';
import ReactMarkdown, { Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Blog } from '@/lib/types';
import Breadcrumb from './site/Breadcrumb';
import ShotPlaceholder from './site/ShotPlaceholder';
import ReadingProgress from './ReadingProgress';
import { blogCover, blogDate, blogHeadings, blogReadTime, slugify, blogPath } from '@/lib/blog';

type Props = {
    blog: Blog
    authorName?: string
    /** Job title from the admin's SEO settings */
    authorTitle?: string
    prevBlog: Blog | null
    nextBlog: Blog | null
}

const textOf = (children: React.ReactNode): string =>
    Array.isArray(children) ? children.map(textOf).join("") : typeof children === "string" || typeof children === "number" ? String(children) : "";

// Give ## headings ids so the table of contents can link to them
const markdownComponents: Components = {
    h2: ({ children }) => <h2 id={slugify(textOf(children))}>{children}</h2>,
};

const BlogDetail = ({ blog, authorName, authorTitle, prevBlog, nextBlog }: Props) => {
    const headings = blogHeadings(blog.content);
    const initials = (authorName ?? "").split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase();
    const readTime = blogReadTime(blog);

    return (
        <article>
            <ReadingProgress />
            <Breadcrumb segments={[{ label: "blog", href: "/blogs" }, { label: blog.slug || blog.id }]} />

            <header className="mx-auto max-w-[820px] px-5 pb-8 pt-10 md:px-0">
                <p className="text-sm text-tm-dim">
                    <time dateTime={blogDate(blog)}>{blogDate(blog)}</time>
                    {blog.category && <> · <span className="text-tm-amber">[{blog.category.toLowerCase()}]</span></>}
                    {readTime && <> · {readTime} read</>}
                </p>
                <h1 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight text-tm-white md:text-6xl">{blog.title}</h1>
                {authorName && (
                    <div className="mt-6 flex items-center gap-3.5 leading-relaxed">
                        <span aria-hidden className="grid h-12 w-12 place-items-center rounded-lg border border-tm-green font-bold text-tm-green">{initials}</span>
                        <span>
                            <span className="block font-bold text-tm-white">{authorName}</span>
                            {authorTitle && <span className="block text-sm text-tm-dim">{authorTitle.toLowerCase()}</span>}
                        </span>
                    </div>
                )}
            </header>

            {blogCover(blog) && (
                <div className="mx-auto max-w-[1000px] px-5 md:px-0">
                    <ShotPlaceholder src={blogCover(blog)} alt="" sizes="(max-width: 1000px) 100vw, 1000px" priority className="aspect-[5/2] rounded-lg" />
                </div>
            )}

            <div className={`mx-auto mt-14 grid gap-12 px-5 ${headings.length > 1 ? "max-w-[1100px] md:px-8 lg:grid-cols-[200px_1fr]" : "max-w-[820px] md:px-0"}`}>
                {headings.length > 1 && (
                    <nav aria-label="Contents" className="hidden h-fit border-l border-tm-line pl-4 text-[13px] leading-[2.2] lg:sticky lg:top-24 lg:block">
                        <p className="mb-2 text-tm-dim">{"// contents"}</p>
                        <ol>
                            {headings.map((h) => (
                                <li key={h.id}><a href={`#${h.id}`} className="hover:text-tm-green">{h.text}</a></li>
                            ))}
                        </ol>
                    </nav>
                )}
                <div className="tm-md min-w-0">
                    {blog.excerpt && <p className="text-xl leading-relaxed text-tm-white">{blog.excerpt}</p>}
                    <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
                        {blog.content || "_This post has no content yet._"}
                    </ReactMarkdown>
                </div>
            </div>

            {(prevBlog || nextBlog) && (
                <nav aria-label="More posts" className="mx-auto mt-16 grid max-w-[820px] gap-4 px-5 sm:grid-cols-2 md:px-0">
                    {prevBlog ? (
                        <Link href={blogPath(prevBlog)} className="tm-card p-5">
                            <span className="text-tm-dim">← prev</span>
                            <span className="mt-2 block font-display text-lg font-bold text-tm-white">{prevBlog.title}</span>
                        </Link>
                    ) : <span />}
                    {nextBlog && (
                        <Link href={blogPath(nextBlog)} className="tm-card p-5 text-right">
                            <span className="text-tm-dim">next →</span>
                            <span className="mt-2 block font-display text-lg font-bold text-tm-white">{nextBlog.title}</span>
                        </Link>
                    )}
                </nav>
            )}
        </article>
    );
}

export default BlogDetail
