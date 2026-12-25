import SiteNav from "./SiteNav";
import SiteFooter from "./SiteFooter";
import { Social } from "@/lib/types";

type Props = {
    children: React.ReactNode;
    name?: string;
    socials?: Social[];
    /** Availability badge from the admin, shown in the nav */
    badge?: string;
};

/** Nav, main content and footer. Safe to use from client components (error page). */
export default function PageFrame({ children, name, socials, badge }: Props) {
    return (
        <div className="flex min-h-screen flex-col">
            <a
                href="#main"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-tm-green focus:px-4 focus:py-2 focus:text-tm-bg"
            >
                Skip to content
            </a>
            <SiteNav name={name} badge={badge} />
            <main id="main" className="flex-1">
                {children}
            </main>
            <SiteFooter name={name} socials={socials} />
        </div>
    );
}
