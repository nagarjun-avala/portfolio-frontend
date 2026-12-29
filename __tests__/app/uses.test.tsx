import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import UsesPage from '@/app/uses/page';
import { getPortfolio } from '@/lib/portfolio';

vi.mock('@/lib/portfolio', () => ({ getPortfolio: vi.fn() }));
vi.mock('@/components/site/PageShell', () => ({
    default: ({ children }: { children: React.ReactNode }) => <main>{children}</main>,
}));

const renderWith = async (data: Record<string, unknown> | null) => {
    vi.mocked(getPortfolio).mockResolvedValue(data);
    render(await UsesPage());
};

describe('/uses', () => {
    beforeEach(() => vi.clearAllMocks());

    it('shows what the admin saved', async () => {
        await renderWith({
            name: 'Jane Doe',
            uses: {
                intro: 'My tools.',
                specs: [{ label: 'OS', value: 'Linux' }],
                groups: [{ title: 'Hardware', path: '/dev', items: [{ name: 'Laptop', description: 'Fast' }, { name: 'Mouse', description: null }] }],
            },
        });
        for (const text of ['My tools.', 'jane', 'doe', 'Linux', '/dev', '2 items', 'Laptop', 'Fast', 'Mouse'])
            expect(screen.getByText(text)).toBeInTheDocument();
        expect(screen.getByRole('heading', { name: 'Hardware' })).toBeInTheDocument();
    });

    it.each([
        ['never saved', { name: 'Jane Doe', uses: null }, 'Nothing here yet.'],
        ['an older API', { name: 'Jane Doe' }, 'Nothing here yet.'],
        ['a build without the API', null, /content is loading/],
    ])('makes nothing up: %s', async (_, data, notice) => {
        await renderWith(data);
        expect(screen.getByText(notice)).toBeInTheDocument();
        expect(screen.queryByRole('heading', { level: 2 })).not.toBeInTheDocument();
    });

    it('fails when the API is down, so the last good page keeps being served', async () => {
        vi.mocked(getPortfolio).mockRejectedValue(new Error('down'));
        await expect(UsesPage()).rejects.toThrow('down');
    });
});
