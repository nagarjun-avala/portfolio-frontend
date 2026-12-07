import { afterEach, describe, expect, it, vi } from 'vitest';

const load = async () => {
    vi.resetModules();
    return import('@/lib/config');
};

describe('getServerApiBase', () => {
    afterEach(() => {
        vi.unstubAllEnvs();
    });

    it('prefers the server-only API_URL', async () => {
        vi.stubEnv('API_URL', 'https://api.example.com/api/');
        vi.stubEnv('NEXT_PUBLIC_API_URL', '/proxy/api');
        const { getServerApiBase } = await load();
        expect(getServerApiBase()).toBe('https://api.example.com/api');
    });

    it('uses an absolute NEXT_PUBLIC_API_URL as-is', async () => {
        vi.stubEnv('API_URL', '');
        vi.stubEnv('NEXT_PUBLIC_API_URL', 'https://api.example.com/api');
        const { getServerApiBase } = await load();
        expect(getServerApiBase()).toBe('https://api.example.com/api');
    });

    it('resolves a relative API URL against the site on Vercel (not localhost)', async () => {
        vi.stubEnv('API_URL', '');
        vi.stubEnv('NEXT_PUBLIC_API_URL', '/proxy/api');
        vi.stubEnv('VERCEL', '1');
        vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://site.example.com/');
        const { getServerApiBase } = await load();
        expect(getServerApiBase()).toBe('https://site.example.com/proxy/api');
    });

    it('resolves a relative API URL against the local dev server', async () => {
        vi.stubEnv('API_URL', '');
        vi.stubEnv('NEXT_PUBLIC_API_URL', '/proxy/api');
        vi.stubEnv('VERCEL', '');
        vi.stubEnv('PORT', '3000');
        const { getServerApiBase } = await load();
        expect(getServerApiBase()).toBe('http://localhost:3000/proxy/api');
    });
});
