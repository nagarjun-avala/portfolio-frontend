import Link from "next/link";
import { Social } from "@/lib/types";

type Props = {
    name?: string;
    socials?: Social[];
    resumeUrl?: string;
};

const PAGES = [
    { label: "Projects", href: "/projects" },
    { label: "Writing", href: "/blogs" },
    { label: "Uses", href: "/uses" },
];
const linkClass = "inline-flex min-h-11 items-center text-body underline-offset-4 hover:text-strong hover:underline";

export default function SiteFooter({ name, socials = [], resumeUrl }: Props) {
    const external = [
        ...socials.map((s) => ({ label: s.platform, href: s.url })),
        ...(resumeUrl ? [{ label: "Resume", href: resumeUrl }] : []),
    ];
    return (
        <footer className="border-t border-line bg-section">
            <div className="ui-container flex flex-col gap-x-7 gap-y-2 py-6 text-[15px] text-dim lg:flex-row lg:items-center lg:justify-between">
                <p>© {new Date().getFullYear()}{name ? ` ${name}` : ""}</p>
                <ul className="flex flex-wrap gap-x-6">
                    {PAGES.map((page) => (
                        <li key={page.href}><Link href={page.href} className={linkClass}>{page.label}</Link></li>
                    ))}
                    {external.map((link) => (
                        <li key={link.label}><a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>{link.label}</a></li>
                    ))}
                </ul>
                <p>Built with Next.js, deployed on Vercel</p>
            </div>
        </footer>
    );
}
