import { Blog } from './types';

/** Date of a post as YYYY-MM-DD, from whichever field the API provides. */
export function blogDate(blog: Blog): string {
    const raw = blog.publishedAt ?? blog.date;
    if (!raw) return "";
    const d = new Date(raw);
    if (Number.isNaN(d.getTime())) return String(raw);
    return d.toISOString().slice(0, 10);
}

/** Reading time as "5 min", from either readingTime (number) or readTime (text). */
export function blogReadTime(blog: Blog): string {
    if (blog.readingTime) return `${blog.readingTime} min`;
    const legacy = blog.readTime;
    return legacy ? legacy.replace(/\s*read$/i, "") : "";
}

/** "System design, 15 Jan 2024, 5 min read", without the parts a post doesn't have. */
export function blogMeta(blog: Blog, withCategory = true): string {
    const date = blogDate(blog);
    const day = /^\d{4}-\d{2}-\d{2}$/.test(date)
        ? new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })
        : date;
    const readTime = blogReadTime(blog);
    return [withCategory && blog.category, day, readTime && `${readTime} read`].filter(Boolean).join(", ");
}

/** Short preview: the excerpt, or the start of the post cut at a word, with "…". */
export function blogExcerpt(blog: Blog, max = 160): string {
    if (blog.excerpt) return blog.excerpt;
    const text = (blog.content ?? "").replace(/[#*_`>]/g, "").trim();
    if (text.length <= max) return text;
    // One extra character, so a word that ends exactly at the limit is kept
    const cut = text.slice(0, max + 1);
    const lastSpace = cut.search(/\s\S*$/);
    return `${(lastSpace > 0 ? cut.slice(0, lastSpace) : text.slice(0, max)).replace(/[\s.,;:]+$/, "")}…`;
}

/** Cover image from whichever field the API provides. */
export function blogCover(blog: Blog): string | undefined {
    return blog.coverImage || blog.image || undefined;
}

/** Turns heading text into a URL fragment. */
export function slugify(text: string): string {
    return text
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-");
}

/** The ## headings of a markdown post, for the table of contents. */
export function blogHeadings(content?: string): { id: string; text: string }[] {
    if (!content) return [];
    return content
        .split("\n")
        .filter((line) => /^##\s+/.test(line))
        .map((line) => {
            const text = line.replace(/^##\s+/, "").replace(/[*_`]/g, "").trim();
            return { id: slugify(text), text };
        });
}

/** Public path of a blog post: its slug when it has one, else its id. */
export const blogPath = (blog: { id: string; slug?: string | null }) => `/blogs/${blog.slug || blog.id}`;
