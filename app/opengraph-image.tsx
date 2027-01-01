import { ImageResponse } from 'next/og';
import { SITE_URL } from '@/lib/config';
import { getPortfolio } from '@/lib/portfolio';
import { getSiteSeo } from '@/lib/seo';

export const alt = 'Site preview';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** The default share image, drawn from the admin's content. Empty fields are left out. */
export default async function Image() {
    const [data, seo] = await Promise.all([getPortfolio().catch(() => null), getSiteSeo()]);
    const name: string = data?.name || seo.authorName || '';
    const subtitle = seo.jobTitle || '';
    const badge: string = data?.hero?.badge || '';
    const stack: string[] = (data?.techStack ?? []).flatMap((group: { items?: string[] }) => group.items ?? []);
    const tags = (seo.skills.length ? seo.skills : stack).slice(0, 5);
    const host = new URL(SITE_URL).host;

    return new ImageResponse(
        (
            <div
                style={{
                    background: '#09090b',
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    justifyContent: 'flex-end',
                    padding: '64px',
                    fontFamily: 'system-ui, sans-serif',
                    position: 'relative',
                }}
            >
                {/* Grid pattern overlay */}
                <div
                    style={{
                        position: 'absolute',
                        inset: 0,
                        backgroundImage:
                            'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.04) 1px, transparent 0)',
                        backgroundSize: '48px 48px',
                    }}
                />

                {/* Glow accent */}
                <div
                    style={{
                        position: 'absolute',
                        top: '-80px',
                        right: '-80px',
                        width: '500px',
                        height: '500px',
                        background: 'radial-gradient(circle, rgba(167,139,250,0.15) 0%, transparent 70%)',
                        borderRadius: '50%',
                    }}
                />

                {/* Badge */}
                {badge && <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        background: 'rgba(167,139,250,0.12)',
                        border: '1px solid rgba(167,139,250,0.3)',
                        borderRadius: '100px',
                        padding: '8px 20px',
                        marginBottom: '24px',
                        color: '#a78bfa',
                        fontSize: '18px',
                        fontWeight: 500,
                    }}
                >
                    {badge}
                </div>}

                {/* Name */}
                {name && <div
                    style={{
                        fontSize: '80px',
                        fontWeight: 800,
                        color: '#f4f4f5',
                        lineHeight: 1.05,
                        marginBottom: '16px',
                        letterSpacing: '-2px',
                    }}
                >
                    {name}
                </div>}

                {/* Title */}
                {subtitle && <div
                    style={{
                        fontSize: '32px',
                        fontWeight: 400,
                        color: '#c4c4cc',
                        marginBottom: '40px',
                    }}
                >
                    {subtitle}
                </div>}

                {/* Tags */}
                <div style={{ display: 'flex', gap: '12px' }}>
                    {tags.map((tag) => (
                        <div
                            key={tag}
                            style={{
                                background: 'rgba(255,255,255,0.06)',
                                border: '1px solid rgba(255,255,255,0.1)',
                                borderRadius: '8px',
                                padding: '8px 18px',
                                color: '#c4c4cc',
                                fontSize: '18px',
                            }}
                        >
                            {tag}
                        </div>
                    ))}
                </div>

                {/* URL watermark */}
                <div
                    style={{
                        position: 'absolute',
                        bottom: '48px',
                        right: '64px',
                        color: '#a1a1aa',
                        fontSize: '20px',
                    }}
                >
                    {host}
                </div>
            </div>
        ),
        {
            ...size,
        }
    );
}
