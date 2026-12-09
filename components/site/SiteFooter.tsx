import { SITE_DEFAULTS } from "@/lib/data";
import { Social } from "@/lib/types";

type Props = {
    name?: string;
    socials?: Social[];
};

export default function SiteFooter({ name = SITE_DEFAULTS.name, socials = SITE_DEFAULTS.socials }: Props) {
    return (
        <footer className="mt-10 border-t border-tm-line">
            <div className="tm-container flex flex-col gap-4 py-10 text-[13px] text-tm-dim md:flex-row md:items-center md:justify-between">
                <p>
                    © {new Date().getFullYear()} {name.toLowerCase()} · built with next.js · deployed via github actions
                </p>
                <ul className="flex flex-wrap gap-6">
                    {socials.map((social) => (
                        <li key={social.platform}>
                            <a
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-tm-fg hover:text-tm-green"
                            >
                                {social.platform.toLowerCase()}
                            </a>
                        </li>
                    ))}
                </ul>
                <p aria-hidden>exit 0</p>
            </div>
        </footer>
    );
}
