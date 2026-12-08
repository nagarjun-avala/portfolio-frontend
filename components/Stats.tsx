type Stat = { key: string; value: string; note: string };

/** A row of headline numbers, all derived from portfolio data. */
export default function Stats({ stats }: { stats: Stat[] }) {
    if (stats.length === 0) return null;
    return (
        <section aria-label="At a glance" className="border-y border-tm-line">
            <dl className="grid grid-cols-2 gap-px bg-tm-line md:grid-cols-4">
                {stats.map((stat) => (
                    <div key={stat.key} className="bg-tm-bg px-5 py-6 md:px-14 md:py-7">
                        <dt className="text-xs text-tm-dim">{stat.key}</dt>
                        <dd className="mt-1 text-3xl font-extrabold tracking-tight text-tm-white md:text-[2.6rem]">{stat.value}</dd>
                        <dd className="mt-1 text-xs text-tm-green">{stat.note}</dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}
