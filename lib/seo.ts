/**
 * Site-wide SEO from the admin's "SEO & Settings" page, with safe defaults.
 *
 * Only plain values are used (titles, descriptions, keywords, images, robots
 * rules, verification codes, schema fields). Free-form HTML or script fields
 * from the settings are deliberately not injected into the page.
 */
import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/config';
import { getSeoSettings } from '@/lib/portfolio';

const DEFAULTS = {
    title: 'Nagarjun Avala | Portfolio',
    description: 'Full-stack developer and technical entrepreneur building scalable products.',
    siteName: 'Nagarjun Avala | Portfolio',
    authorName: 'Nagarjun Avala',
    jobTitle: 'Full Stack Web Developer & DevOps Engineer',
    sameAs: ['https://github.com/nagarjun-avala', 'https://www.linkedin.com/in/nagarjun-avala/'],
    googleVerification: '8P0bEplteluIGRQDHpdlco0PBnSGR1qOW-O0kY_4uRo',
};

const str = (v: unknown): string | undefined => (typeof v === 'string' && v.trim() ? v.trim() : undefined);
const list = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string' && !!x.trim()) : []);

export type SiteSeo = {
    title: string;
    description: string;
    siteName: string;
    keywords: string[];
    authorName: string;
    jobTitle: string;
    ogImage?: string;
    ogType: 'website' | 'profile';
    twitterCard: 'summary' | 'summary_large_image';
    twitterHandle?: string;
    indexable: boolean;
    follow: boolean;
    maxImagePreview?: 'none' | 'standard' | 'large';
    maxSnippet?: number;
    googleVerification?: string;
    bingVerification?: string;
    personSchema: boolean;
    sameAs: string[];
    skills: string[];
};

/** Settings merged with defaults. Never throws: falls back to the defaults. */
export async function getSiteSeo(): Promise<SiteSeo> {
    const s = (await getSeoSettings()) ?? {};
    const robots = str(s.robotsMetaDefault) ?? 'INDEX_FOLLOW';
    const handle = str(s.twitterHandle);
    const preview = str(s.maxImagePreview)?.toLowerCase();
    return {
        title: str(s.defaultMetaTitle) ?? DEFAULTS.title,
        description: str(s.defaultMetaDescription) ?? DEFAULTS.description,
        siteName: str(s.siteName) ?? DEFAULTS.siteName,
        keywords: list(s.defaultKeywords),
        authorName: str(s.authorName) ?? DEFAULTS.authorName,
        jobTitle: str(s.jobTitle) ?? DEFAULTS.jobTitle,
        ogImage: str(s.ogImageDefault),
        ogType: s.ogType === 'profile' ? 'profile' : 'website',
        twitterCard: s.twitterCardType === 'SUMMARY' ? 'summary' : 'summary_large_image',
        twitterHandle: handle ? (handle.startsWith('@') ? handle : `@${handle}`) : undefined,
        // The admin's "allow search engines" switch overrides the robots default
        indexable: s.enableSearchEngineIndexing !== false && !robots.startsWith('NOINDEX'),
        follow: s.enableSearchEngineIndexing !== false && !robots.endsWith('NOFOLLOW'),
        maxImagePreview: preview === 'none' || preview === 'standard' || preview === 'large' ? preview : undefined,
        maxSnippet: typeof s.maxSnippetLength === 'number' ? s.maxSnippetLength : undefined,
        googleVerification: str(s.googleSearchConsoleVerification) ?? DEFAULTS.googleVerification,
        bingVerification: str(s.bingWebmasterVerification),
        personSchema: s.enablePersonSchema !== false,
        sameAs: list(s.sameAsLinks).length ? list(s.sameAsLinks) : DEFAULTS.sameAs,
        skills: list(s.skillsList),
    };
}

/** Root metadata for every page; pages override title/description as needed. */
export function siteMetadata(seo: SiteSeo): Metadata {
    return {
        metadataBase: new URL(SITE_URL),
        title: seo.title,
        description: seo.description,
        applicationName: seo.siteName,
        keywords: seo.keywords.length ? seo.keywords : undefined,
        authors: [{ name: seo.authorName, url: SITE_URL }],
        creator: seo.authorName,
        openGraph: {
            type: seo.ogType,
            siteName: seo.siteName,
            title: seo.title,
            description: seo.description,
            url: '/',
            images: seo.ogImage ? [seo.ogImage] : undefined,
        },
        twitter: {
            card: seo.twitterCard,
            creator: seo.twitterHandle,
            site: seo.twitterHandle,
        },
        robots: {
            index: seo.indexable,
            follow: seo.follow,
            googleBot: {
                index: seo.indexable,
                follow: seo.follow,
                'max-image-preview': seo.maxImagePreview,
                'max-snippet': seo.maxSnippet,
            },
        },
        verification: {
            google: seo.googleVerification,
            other: seo.bingVerification ? { 'msvalidate.01': seo.bingVerification } : undefined,
        },
    };
}

/** JSON-LD for the layout. `<` is escaped so values can't close the script tag. */
export function structuredData(seo: SiteSeo): string[] {
    const blocks: object[] = [
        { '@context': 'https://schema.org', '@type': 'WebSite', name: seo.siteName, url: `${SITE_URL}/` },
    ];
    if (seo.personSchema) {
        blocks.unshift({
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: seo.authorName,
            url: `${SITE_URL}/`,
            jobTitle: seo.jobTitle,
            sameAs: seo.sameAs,
            ...(seo.skills.length ? { knowsAbout: seo.skills } : {}),
        });
    }
    return blocks.map((b) => JSON.stringify(b).replace(/</g, '\\u003c'));
}
