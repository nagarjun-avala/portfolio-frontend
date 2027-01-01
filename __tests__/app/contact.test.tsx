import { render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import ContactPage from '@/app/contact/page';
import { getPortfolio } from '@/lib/portfolio';

vi.mock('@/lib/portfolio', () => ({ getPortfolio: vi.fn() }));
vi.mock('@/components/ContactForm', () => ({ default: () => null }));
vi.mock('@/components/site/PageShell', () => ({
    default: ({ children }: { children: React.ReactNode }) => <main>{children}</main>,
}));

it('shows the location when it is set', async () => {
    vi.mocked(getPortfolio).mockResolvedValue({ about: { location: 'Hyderabad' } });
    render(await ContactPage());
    expect(screen.getByText('Hyderabad')).toBeInTheDocument();
});

it('leaves the location row out when it is empty', async () => {
    vi.mocked(getPortfolio).mockResolvedValue({ about: {} });
    render(await ContactPage());
    expect(screen.queryByText('Location')).not.toBeInTheDocument();
});
