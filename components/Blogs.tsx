import Link from 'next/link';
import { Blog } from '@/lib/types';
import SectionHeading from './site/SectionHeading';
import { blogDate, blogReadTime, blogPath } from '@/lib/blog';

type Props = {
    blogs: Blog[]
}

const BlogsSection = ({ blogs }: Props) => {
    if (!blogs || blogs.length === 0) return null;
    return (
        <section id="writing" aria-labelledby="writing-title" className="tm-container py-12">
            <SectionHeading id="writing-title" title="Writing" comment={`tail -${Math.min(blogs.length, 3)} blog.log`} link={{ href: "/blogs", label: "cd /blog" }} />
            <ul>
                {blogs.slice(0, 3).map((blog) => (
                    <li key={blog.id}>
                        <Link
                            href={blogPath(blog)}
                            className="group grid gap-1 border-b border-dashed border-tm-line py-4 md:grid-cols-[130px_190px_1fr_auto] md:gap-4"
                        >
                            <span className="text-tm-dim">{blogDate(blog)}</span>
                            {blog.category ? <span className="text-tm-amber">[{blog.category.toLowerCase()}]</span> : <span />}
                            <span className="font-bold text-tm-white group-hover:text-tm-green">{blog.title}</span>
                            <span className="text-tm-dim">{blogReadTime(blog)}</span>
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default BlogsSection
