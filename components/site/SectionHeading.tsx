import Link from "next/link";

type Props = {
    id?: string;
    title: string;
    comment?: string;
    link?: { href: string; label: string };
};

export default function SectionHeading({ id, title, comment, link }: Props) {
    return (
        <div className="mb-8 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h2 id={id} className="tm-h2">
                {title}
            </h2>
            {comment && <span className="text-sm text-tm-dim">{`// ${comment}`}</span>}
            {link && (
                <Link href={link.href} className="ml-auto text-sm text-tm-green hover:underline">
                    {link.label} →
                </Link>
            )}
        </div>
    );
}
