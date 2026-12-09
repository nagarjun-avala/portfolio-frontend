/**
 * Loads portfolio content from the API for server components.
 *
 * - Field names follow the API (description, imageUrl, category, coverImage).
 *   Older records that still use desc/img/cat/image are mapped over.
 * - Drafts, private items and scheduled posts that aren't due are dropped.
 *   The API already hides them from visitors; this is a second check.
 * - If the API can't be reached, nothing is made up: at runtime the error is
 *   thrown, so Next.js keeps serving the last good page (or shows app/error).
 *   Only during `next build` does it return null, so a build can finish while
 *   the API is asleep; those pages refresh on the next revalidation.
 */
import { getServerApiBase } from '@/lib/config';
import type { Blog, Experience, Project } from '@/lib/types';

const REVALIDATE_SECONDS = 300;

const isBuildPhase = () => process.env.NEXT_PHASE === 'phase-production-build';

type Publishable = { status?: string | null; visibility?: string | null; scheduledFor?: string | Date | null };

export function isPublicItem(item: Publishable, now = new Date()): boolean {
    if (item.visibility === 'PRIVATE') return false;
    if (item.status === 'DRAFT') return false;
    if (item.status === 'SCHEDULED') {
        return !!item.scheduledFor && new Date(item.scheduledFor).getTime() <= now.getTime();
    }
    return true;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Raw = Record<string, any>;

export function normalizeProject(p: Raw): Project {
    return {
        ...p,
        description: p.description ?? p.desc ?? '',
        imageUrl: p.imageUrl ?? p.img ?? '',
        category: p.category ?? p.cat ?? '',
        tags: p.tags ?? [],
        gallery: p.gallery ?? [],
    } as Project;
}

export function normalizeExperience(e: Raw): Experience {
    return { ...e, description: e.description ?? e.desc ?? '' } as Experience;
}

export function normalizeBlog(b: Raw): Blog {
    return { ...b, coverImage: b.coverImage ?? b.image ?? undefined } as Blog;
}

export { blogPath } from '@/lib/blog';

export class ApiUnavailableError extends Error {
    constructor(path: string, cause?: unknown) {
        super(`The API is unavailable (${path})`);
        this.name = 'ApiUnavailableError';
        this.cause = cause;
    }
}

/**
 * GET an API path. Returns `data`, or null for a 404. Other failures throw at
 * runtime and return null during the build (see the note at the top).
 */
async function apiGet<T>(path: string): Promise<T | null> {
    try {
        const res = await fetch(`${getServerApiBase()}${path}`, {
            headers: { Accept: 'application/json' },
            next: { revalidate: REVALIDATE_SECONDS },
        });
        if (res.status === 404) return null;
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        if (!json?.success) throw new Error('Unexpected API response');
        return json.data as T;
    } catch (error) {
        if (isBuildPhase()) {
            console.warn(`[build] ${path} unavailable, rendering without it:`, (error as Error).message);
            return null;
        }
        throw new ApiUnavailableError(path, error);
    }
}

/** The whole portfolio, with public items only. Null only during a build without the API. */
export async function getPortfolio(): Promise<Raw | null> {
    const data = await apiGet<Raw>('/portfolio');
    if (!data) return null;
    const now = new Date();
    const visible = (items: Raw[] | undefined) => (items ?? []).filter((i) => isPublicItem(i, now));
    return {
        ...data,
        projects: visible(data.projects).map(normalizeProject),
        experience: visible(data.experience).map(normalizeExperience),
        education: visible(data.education),
        certifications: visible(data.certifications),
        blogs: visible(data.blogs).map(normalizeBlog),
    };
}

export async function getProject(slug: string): Promise<Project | null> {
    const data = await apiGet<Raw>(`/portfolio/projects/${encodeURIComponent(slug)}`);
    return data && isPublicItem(data) ? normalizeProject(data) : null;
}

export async function getBlog(idOrSlug: string): Promise<Blog | null> {
    const data = await apiGet<Raw>(`/portfolio/blogs/${encodeURIComponent(idOrSlug)}`);
    return data && isPublicItem(data) ? normalizeBlog(data) : null;
}

/** Site-wide SEO settings from the admin, or null if unavailable. Never throws. */
export async function getSeoSettings(): Promise<Raw | null> {
    try {
        return await apiGet<Raw>('/seo-settings');
    } catch {
        return null;
    }
}
