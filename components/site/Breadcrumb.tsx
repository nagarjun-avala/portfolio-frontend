import Link from "next/link";

type Props = {
    /** Path segments after ~/, the last one is the current page. */
    segments: { label: string; href?: string }[];
};

export default function Breadcrumb({ segments }: Props) {
    return (
        <nav aria-label="Breadcrumb" className="tm-container pt-7 text-sm text-tm-dim">
            <Link href="/" className="hover:text-tm-white">~</Link>
            {segments.map((segment, i) => {
                const last = i === segments.length - 1;
                return (
                    <span key={segment.label}>
                        /
                        {last || !segment.href ? (
                            <span className={last ? "text-tm-green" : undefined} aria-current={last ? "page" : undefined}>
                                {segment.label}
                            </span>
                        ) : (
                            <Link href={segment.href} className="hover:text-tm-white">
                                {segment.label}
                            </Link>
                        )}
                    </span>
                );
            })}
        </nav>
    );
}
