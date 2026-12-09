import { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/config';
import { getSiteSeo } from '@/lib/seo';

export default async function robots(): Promise<MetadataRoute.Robots> {
    const baseUrl = SITE_URL;
    // "Allow search engines" off in the admin's SEO settings blocks crawling
    const { indexable } = await getSiteSeo();

    return {
        rules: indexable
            ? { userAgent: '*', allow: '/', disallow: ['/proxy/api/*', '/api/*'] }
            : { userAgent: '*', disallow: '/' },
        sitemap: `${baseUrl}/sitemap.xml`,
    };
}
