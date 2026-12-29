import { Metadata } from 'next';
import PageShell from '@/components/site/PageShell';
import Breadcrumb from '@/components/site/Breadcrumb';
import { getPortfolio } from '@/lib/portfolio';
import type { UsesPage as UsesContent } from '@/lib/types';
import { brandFor } from '@/lib/utils';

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
    const brand = brandFor(data?.name);

    return (
        <PageShell>
            <Breadcrumb segments={[{ label: "uses" }]} />
            <header className="tm-container pb-9 pt-10">
                <p className="tm-prompt mb-4">~ neofetch</p>
                {specs.length > 0 && (
                    <div className="tm-card mb-9 flex w-fit flex-col gap-6 px-7 py-6 sm:flex-row sm:items-center sm:gap-10 md:px-9">
                        <pre aria-hidden className="text-lg leading-[1.15] text-tm-green md:text-[22px]">{"   ▄▄▄▄▄▄▄\n  █ ▄▄ ▄▄ █\n  █ ██ ██ █\n  █ ▀▀ ▀▀ █\n   ▀▀▀▀▀▀▀"}</pre>
                        <div className="leading-[1.9]">
                            {brand && (
                                <>
                                    <p>
                                        {brand.split("@").map((part, i) => (
                                            <span key={i}>{i > 0 && "@"}<span className="text-tm-green">{part}</span></span>
                                        ))}
                                    </p>
                                    <p aria-hidden className="text-tm-dim">-----------------</p>
                                </>
                            )}
                            <dl>
                                {specs.map((spec, i) => (
                                    <div key={i}><dt className="inline text-tm-green">{spec.label}</dt>: <dd className="inline">{spec.value}</dd></div>
                                ))}
                            </dl>
                        </div>
                    </div>
                )}
                <h1 className="tm-h1">Uses<span className="tm-cursor" aria-hidden /></h1>
                {uses?.intro && <p className="mt-6 max-w-2xl whitespace-pre-line leading-relaxed md:text-[17px]">{uses.intro}</p>}
                {!uses?.intro && specs.length === 0 && groups.length === 0 && (
                    <p className="mt-6 text-tm-dim">
                        {data ? "Nothing here yet." : "content is loading — refresh in a moment."}
                    </p>
                )}
            </header>

            {groups.length > 0 && (
                <div className="tm-container grid gap-5 pb-12 md:grid-cols-2 lg:grid-cols-3">
                    {groups.map((group, i) => (
                        <section key={i} className="tm-card p-6 md:p-7" aria-labelledby={`uses-${i}`}>
                            <div className="flex justify-between text-xs text-tm-dim">
                                <span className="text-tm-green">{group.path}</span>
                                <span>{group.items.length} {group.items.length === 1 ? "item" : "items"}</span>
                            </div>
                            <h2 id={`uses-${i}`} className="mb-2.5 mt-3 font-display text-2xl font-bold text-tm-white">{group.title}</h2>
                            <ul>
                                {group.items.map((item, j) => (
                                    <li key={j} className="border-t border-dashed border-tm-line py-3">
                                        <p className="font-bold text-tm-white">{item.name}</p>
                                        {item.description && <p className="mt-0.5 text-[13px] text-tm-dim">{item.description}</p>}
                                    </li>
                                ))}
                            </ul>
                        </section>
                    ))}
                </div>
            )}
        </PageShell>
    );
}
