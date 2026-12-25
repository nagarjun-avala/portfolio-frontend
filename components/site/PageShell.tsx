import PageFrame from "./PageFrame";
import { getPortfolio } from "@/lib/portfolio";
import { Social } from "@/lib/types";

type Props = {
    children: React.ReactNode;
    name?: string;
    socials?: Social[];
};

/**
 * Shared frame for every page. The name in the nav and footer and the social
 * links and availability badge come from the admin (the request is shared
 * with the page's own).
 */
export default async function PageShell({ children, name, socials }: Props) {
    const data = await getPortfolio().catch(() => null);
    return (
        <PageFrame
            name={name ?? (data?.name || undefined)}
            socials={socials ?? data?.socials ?? []}
            badge={data?.hero?.badge || undefined}
        >
            {children}
        </PageFrame>
    );
}
