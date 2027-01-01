import PageFrame from "./PageFrame";
import { getPortfolio } from "@/lib/portfolio";

/**
 * Shared frame for every page. The name, social links and résumé come from
 * the admin (the request is shared with the page's own).
 */
export default async function PageShell({ children }: { children: React.ReactNode }) {
    const data = await getPortfolio().catch(() => null);
    return (
        <PageFrame name={data?.name || undefined} socials={data?.socials ?? []} resumeUrl={data?.resume || undefined}>
            {children}
        </PageFrame>
    );
}
