import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Props = {
    id?: string;
    title: string;
    link?: { href: string; label: string };
};

export default function SectionHeading({ id, title, link }: Props) {
    return (
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
            <h2 id={id} className="ui-h2">{title}</h2>
            {link && <Link href={link.href} className="ui-link">{link.label} <ArrowRight aria-hidden /></Link>}
        </div>
    );
}
