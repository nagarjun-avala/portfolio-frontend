import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

type Target = { href: string; title: string } | null;

/** Previous and next links at the end of a project or a post. */
export default function Pager({ label, prev, next }: { label: string; prev: Target; next: Target }) {
    if (!prev && !next) return null;
    const title = "mt-1.5 block font-display text-xl font-bold text-strong underline-offset-4 group-hover:underline";
    return (
        <nav aria-label={label} className="ui-container py-20">
            <div className="grid gap-x-10 border-y border-line sm:grid-cols-2">
                {prev ? (
                    <Link href={prev.href} className="group py-7">
                        <span className="flex items-center gap-2 text-dim"><ArrowLeft size={17} aria-hidden /> Previous</span>
                        <span className={title}>{prev.title}</span>
                    </Link>
                ) : <span />}
                {next && (
                    <Link href={next.href} className="group py-7 max-sm:border-t max-sm:border-line sm:text-right">
                        <span className="flex items-center gap-2 text-dim sm:justify-end">Next <ArrowRight size={17} aria-hidden /></span>
                        <span className={title}>{next.title}</span>
                    </Link>
                )}
            </div>
        </nav>
    );
}
