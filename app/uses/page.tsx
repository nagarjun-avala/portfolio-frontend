import { Metadata } from 'next';
import PageShell from '@/components/site/PageShell';
import PageHeader from '@/components/site/PageHeader';
import Breadcrumb from '@/components/site/Breadcrumb';
import { getPortfolio } from '@/lib/portfolio';
import type { UsesPage as UsesContent } from '@/lib/types';

export const metadata: Metadata = {
    title: 'Uses',
    description: "The hardware, software, and tools that power my development workflow.",
};

export default async function UsesPage() {
    // Everything here comes from the admin; whatever is empty there is left out.
    const data = await getPortfolio();
    const uses: UsesContent | null = data?.uses ?? null;
    const specs = uses?.specs ?? [];
    const groups = uses?.groups ?? [];
    const empty = !uses?.intro && specs.length === 0 && groups.length === 0;

    return (
        <PageShell>
            <Breadcrumb segments={[{ label: "Uses" }]} />
            <PageHeader title="Uses">
                {uses?.intro || (empty ? (data ? "Nothing here yet." : "The content is loading. Please refresh in a moment.") : undefined)}
            </PageHeader>

            <div className="ui-container pb-24">
                {specs.length > 0 && (
                    <dl className="mb-20 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                        {specs.map((spec, i) => (
                            <div key={i} className="border-t-2 border-brand-deep pb-7 pt-4">
                                <dt className="text-dim">{spec.label}</dt>
                                <dd className="mt-1 text-lg font-medium text-strong">{spec.value}</dd>
                            </div>
                        ))}
                    </dl>
                )}
                {groups.map((group, i) => (
                    <section key={i} aria-labelledby={`uses-${i}`} className="grid gap-x-16 gap-y-4 border-t border-line py-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)]">
                        <div>
                            <h2 id={`uses-${i}`} className="font-display text-[1.75rem] font-bold leading-tight tracking-tight text-strong">{group.title}</h2>
                            {group.path && <p className="mt-1.5 font-mono text-sm text-dim">{group.path}</p>}
                        </div>
                        <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
                            {group.items.map((item, j) => (
                                <li key={j}>
                                    <p className="font-semibold text-strong">{item.name}</p>
                                    {item.description && <p className="mt-1">{item.description}</p>}
                                </li>
                            ))}
                        </ul>
                    </section>
                ))}
            </div>
        </PageShell>
    );
}
