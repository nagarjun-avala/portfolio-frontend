import Link from 'next/link';
import { Blog } from '@/lib/types';
import { blogCover, blogDate, blogExcerpt, blogMeta, blogPath } from '@/lib/blog';
import SectionHeading from './site/SectionHeading';
import Screenshot from './site/Screenshot';

/** The newest post, and the three before it. */
const BlogsSection = ({ blogs }: { blogs: Blog[] }) => {
    if (blogs.length === 0) return null;
    const [latest, ...older] = [...blogs].sort((a, b) => blogDate(b).localeCompare(blogDate(a)));
    const cover = blogCover(latest);
    return (
        <section id="writing" aria-labelledby="writing-title" className="ui-container ui-section">
            <SectionHeading id="writing-title" title="Technical Insights" link={{ href: "/blogs", label: "Read all articles" }} />
            <div className="mt-11 grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-18">
                <article className="group">
                    {cover && <Link href={blogPath(latest)} tabIndex={-1} aria-hidden className="mb-6 block"><Screenshot src={cover} alt="" className="aspect-[2/1]" sizes="(max-width: 1024px) 100vw, 50vw" /></Link>}
                    <h3 className="font-display text-[clamp(1.6rem,2.5vw,2.1rem)] font-bold leading-[1.15] tracking-tight text-strong">
                        <Link href={blogPath(latest)} className="underline-offset-4 hover:underline">{latest.title}</Link>
                    </h3>
                    <p className="mt-3 text-[17px] leading-relaxed">{blogExcerpt(latest)}</p>
                    <p className="mt-3 text-[15px] text-dim">{blogMeta(latest)}</p>
                </article>
                {older.length > 0 && (
                    <ul className="self-start border-b border-line">
                        {older.slice(0, 3).map((blog) => (
                            <li key={blog.id} className="border-t border-line py-6">
                                <h3 className="ui-h3"><Link href={blogPath(blog)} className="underline-offset-4 hover:underline">{blog.title}</Link></h3>
                                <p className="mt-2 line-clamp-2">{blogExcerpt(blog)}</p>
                                <p className="mt-2.5 text-[15px] text-dim">{blogMeta(blog)}</p>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </section>
    );
}

export default BlogsSection
