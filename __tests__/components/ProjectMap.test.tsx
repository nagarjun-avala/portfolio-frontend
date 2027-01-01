import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ProjectMap, { twoLines } from '@/components/ProjectMap';
import type { HomeMap } from '@/lib/types';

const box = (name: string) => ({ name, tech: 'x' });
const map = (apps: number, services: number): HomeMap => ({
    project: 'Home Ledger', link: '/projects/home-ledger', about: 'a rental platform.', core: 'API', coreDetail: 'rent',
    apps: Array.from({ length: apps }, (_, i) => box(`App ${i + 1}`)),
    services: Array.from({ length: services }, (_, i) => box(`Service ${i + 1}`)),
});

describe('ProjectMap', () => {
    it.each([null, { ...map(2, 1), core: null }])('shows nothing without a middle box', (value) => {
        const { container } = render(<ProjectMap map={value} />);
        expect(container).toBeEmptyDOMElement();
    });

    it.each([[0, 0], [1, 1], [2, 2], [3, 3], [4, 3]])('draws %i apps and %i services, one line each', (apps, services) => {
        const { container } = render(<ProjectMap map={map(apps, services)} />);
        expect(container.querySelectorAll('.map-flow')).toHaveLength(apps + services);
        for (let i = 1; i <= apps; i++) expect(screen.getByText(`App ${i}`)).toBeInTheDocument();
        for (let i = 1; i <= services; i++) expect(screen.getByText(`Service ${i}`)).toBeInTheDocument();
        expect(container.innerHTML).not.toMatch(/NaN|undefined/);
    });

    it('describes itself and links to the project', () => {
        render(<ProjectMap map={map(1, 1)} />);
        expect(screen.getByRole('img')).toHaveAccessibleName('Diagram of Home Ledger. App 1 connect to API. API uses Service 1.');
        expect(screen.getByRole('link', { name: 'Home Ledger' })).toHaveAttribute('href', '/projects/home-ledger');
        expect(screen.getByText(/The architecture of/)).toHaveTextContent('The architecture of Home Ledger, a rental platform.');
    });

    it('splits long details into two even lines', () => {
        expect(twoLines('rent')).toEqual(['rent']);
        expect(twoLines('listings, leases, rent invoices, repairs, trust score')).toEqual(['listings, leases, rent invoices,', 'repairs, trust score']);
    });
});
