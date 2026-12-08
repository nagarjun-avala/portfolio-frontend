import SiteNav from "./SiteNav";
import SiteFooter from "./SiteFooter";
import { Social } from "@/lib/types";

type Props = {
    children: React.ReactNode;
    name?: string;
    socials?: Social[];
};

/** Shared frame for every page: nav, main content and footer. */
export default function PageShell({ children, name, socials }: Props) {
    return (
        <div className="flex min-h-screen flex-col">
            <a
                href="#main"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-tm-green focus:px-4 focus:py-2 focus:text-tm-bg"
            >
                Skip to content
            </a>
            <SiteNav />
            <main id="main" className="flex-1">
                {children}
            </main>
            <SiteFooter name={name} socials={socials} />
        </div>
    );
}
