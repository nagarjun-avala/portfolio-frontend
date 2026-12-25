import { afterEach, describe, expect, it, vi } from 'vitest';
import { blogPath } from '@/lib/blog';
import { getPortfolio, isPublicItem, normalizeBlog, normalizeExperience, normalizeProject } from '@/lib/portfolio';
import { getSiteSeo } from '@/lib/seo';

afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
});

const respond = (body: unknown, status = 200) =>
    vi.fn().mockResolvedValue({ ok: status < 400, status, json: async () => body });

describe('normalizers', () => {
    it('maps legacy project fields to the API names', () => {
        const p = normalizeProject({ id: '1', title: 'A', desc: 'd', img: 'i.png', cat: 'Web' });
        expect(p).toMatchObject({ description: 'd', imageUrl: 'i.png', category: 'Web', tags: [], gallery: [] });
        expect(normalizeProject({ description: 'new', desc: 'old' }).description).toBe('new');
        expect(normalizeExperience({ desc: 'x' }).description).toBe('x');
        expect(normalizeBlog({ image: 'c.png' }).coverImage).toBe('c.png');
    });

    it('links posts by slug, falling back to the id', () => {
        expect(blogPath({ id: 'abc', slug: 'hello-world' })).toBe('/blogs/hello-world');
        expect(blogPath({ id: 'abc', slug: '' })).toBe('/blogs/abc');
    });
});

describe('isPublicItem', () => {
    it('hides drafts, private items and posts scheduled for later', () => {
        const now = new Date('2026-01-10');
        expect(isPublicItem({ status: 'PUBLISHED' }, now)).toBe(true);
        expect(isPublicItem({ status: 'ARCHIVED' }, now)).toBe(true);
        expect(isPublicItem({}, now)).toBe(true);
        expect(isPublicItem({ status: 'DRAFT' }, now)).toBe(false);
        expect(isPublicItem({ visibility: 'PRIVATE' }, now)).toBe(false);
        expect(isPublicItem({ status: 'SCHEDULED', scheduledFor: '2026-02-01' }, now)).toBe(false);
        expect(isPublicItem({ status: 'SCHEDULED', scheduledFor: '2026-01-01' }, now)).toBe(true);
    });
});

describe('getPortfolio', () => {
    it('drops non-public items and normalizes fields', async () => {
        vi.stubGlobal('fetch', respond({
            success: true,
            data: {
                name: 'N',
                projects: [{ title: 'Live', status: 'PUBLISHED', desc: 'd' }, { title: 'Hidden', status: 'DRAFT' }],
                blogs: [{ title: 'Post', status: 'PUBLISHED' }, { title: 'Private', visibility: 'PRIVATE' }],
                experience: [], education: [], certifications: [],
            },
        }));
        const data = await getPortfolio();
        expect(data?.projects.map((p: { title: string }) => p.title)).toEqual(['Live']);
        expect(data?.projects[0].description).toBe('d');
        expect(data?.blogs).toHaveLength(1);
    });

    it('throws instead of inventing content when the API fails at runtime', async () => {
        vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('down')));
        await expect(getPortfolio()).rejects.toThrow(/unavailable/);
    });

    it('returns null during a build without the API', async () => {
        vi.stubEnv('NEXT_PHASE', 'phase-production-build');
        vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('down')));
        vi.spyOn(console, 'warn').mockImplementation(() => {});
        await expect(getPortfolio()).resolves.toBeNull();
    });
});

describe('getSiteSeo', () => {
    it('uses the admin settings', async () => {
        vi.stubGlobal('fetch', respond({
            success: true,
            data: { defaultMetaTitle: 'My Title', twitterHandle: 'me', enableSearchEngineIndexing: false, robotsMetaDefault: 'INDEX_FOLLOW' },
        }));
        const seo = await getSiteSeo();
        expect(seo).toMatchObject({ title: 'My Title', twitterHandle: '@me', indexable: false, follow: false });
    });

    it('makes nothing up when the API fails', async () => {
        vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('down')));
        const seo = await getSiteSeo();
        expect(seo.title).toBeUndefined();
        expect(seo.authorName).toBeUndefined();
        expect(seo.googleVerification).toBeUndefined();
        expect(seo.sameAs).toEqual([]);
        expect(seo.indexable).toBe(true);
    });
});
