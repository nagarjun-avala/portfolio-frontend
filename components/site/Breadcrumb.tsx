import Link from "next/link";

type Props = {
    /** Path after Home; the last one is the current page. */
    segments: { label: string; href?: string }[];
};

export default function Breadcrumb({ segments }: Props) {
    return (
        <nav aria-label="Breadcrumb" className="ui-container pt-6 text-[15px] text-dim">
            <ol className="flex flex-wrap items-center gap-x-2">
                {[{ label: "Home", href: "/" }, ...segments].map((segment, i) => {
                    const last = i === segments.length;
                    return (
                        <li key={segment.label} className="flex items-center gap-2">
                            {i > 0 && <span aria-hidden>/</span>}
                            {last || !segment.href ? (
                                <span className="text-strong" aria-current={last ? "page" : undefined}>{segment.label}</span>
                            ) : (
                                <Link href={segment.href} className="underline-offset-4 hover:text-strong hover:underline">{segment.label}</Link>
                            )}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}
