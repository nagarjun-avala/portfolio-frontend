import SiteNav from "./SiteNav";
import SiteFooter from "./SiteFooter";
import { Social } from "@/lib/types";

type Props = {
    children: React.ReactNode;
    name?: string;
    socials?: Social[];
    resumeUrl?: string;
};

/** Nav, main content and footer. Safe to use from client components (error page). */
export default function PageFrame({ children, name, socials, resumeUrl }: Props) {
    return (
        <div className="flex min-h-screen flex-col">
            <a
                href="#main"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-page"
            >
                Skip to content
            </a>
            <SiteNav name={name} resumeUrl={resumeUrl} />
            <main id="main" className="flex-1 overflow-x-clip">
                {children}
            </main>
            <SiteFooter name={name} socials={socials} resumeUrl={resumeUrl} />
        </div>
    );
}
