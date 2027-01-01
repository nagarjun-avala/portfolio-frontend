import ReactMarkdown, { Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Blog } from '@/lib/types';
import Breadcrumb from './site/Breadcrumb';
import Pager from './site/Pager';
import Screenshot from './site/Screenshot';
import ReadingProgress from './ReadingProgress';
import { blogCover, blogHeadings, blogMeta, blogPath, slugify } from '@/lib/blog';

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
    const cover = blogCover(blog);

    return (
        <article>
            <ReadingProgress />
            <Breadcrumb segments={[{ label: "Writing", href: "/blogs" }, { label: blog.title }]} />

            <header className="mx-auto max-w-[820px] px-5 pb-10 pt-10 md:px-0">
                <p className="text-dim">{blogMeta(blog)}</p>
                <h1 className="mt-4 font-display text-[clamp(2.25rem,4.4vw,3.6rem)] font-bold leading-[1.05] tracking-tight text-strong">{blog.title}</h1>
                {authorName && (
                    <p className="mt-6 leading-relaxed">
                        <span className="block font-semibold text-strong">{authorName}</span>
                        {authorTitle && <span className="block text-dim">{authorTitle}</span>}
                    </p>
                )}
            </header>

            {cover && (
                <div className="mx-auto max-w-[1000px] px-5 md:px-8 xl:px-0">
                    <Screenshot src={cover} alt="" sizes="(max-width: 1000px) 100vw, 1000px" priority className="aspect-[2/1]" />
                </div>
            )}

            <div className={`mx-auto mt-14 grid gap-12 px-5 ${headings.length > 1 ? "max-w-[1100px] md:px-8 lg:grid-cols-[200px_1fr]" : "max-w-[820px] md:px-0"}`}>
                {headings.length > 1 && (
                    <nav aria-label="Contents" className="hidden h-fit border-l border-line pl-4 text-[15px] leading-snug lg:sticky lg:top-28 lg:block">
                        <p className="mb-2 text-dim">Contents</p>
                        <ol className="space-y-2.5">
                            {headings.map((h) => (
                                <li key={h.id}><a href={`#${h.id}`} className="hover:text-strong">{h.text}</a></li>
                            ))}
                        </ol>
                    </nav>
                )}
                <div className="ui-md min-w-0">
                    {blog.excerpt && <p className="text-xl leading-relaxed text-strong">{blog.excerpt}</p>}
                    <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
                        {blog.content || "_This post has no content yet._"}
                    </ReactMarkdown>
                </div>
            </div>

            <Pager
                label="More articles"
                prev={prevBlog && { href: blogPath(prevBlog), title: prevBlog.title }}
                next={nextBlog && { href: blogPath(nextBlog), title: nextBlog.title }}
            />
        </article>
    );
}

export default BlogDetail
