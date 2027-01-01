"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Download, Menu, Search, X } from "lucide-react";
import LogoMark from "./LogoMark";

/** `id` is the section on the home page; `page` is where the item leads from any other page. */
const NAV_ITEMS = [
    { label: "Home", id: "home", page: "/" },
    { label: "Projects", id: "projects", page: "/projects" },
    { label: "About", id: "about", page: "/#about" },
    { label: "Skills", id: "skills", page: "/#skills" },
    { label: "Experience", id: "experience", page: "/#experience" },
    { label: "Writing", id: "writing", page: "/blogs" },
    { label: "Contact", id: "contact", page: "/contact" },
];

export const OPEN_COMMAND_PALETTE_EVENT = "open-command-palette";

/** The home page section currently under the nav. */
function useCurrentSection(enabled: boolean) {
    const [current, setCurrent] = useState("home");
    useEffect(() => {
        if (!enabled) return;
        const update = () => {
            const reached = NAV_ITEMS.filter(({ id }) => {
                const el = document.getElementById(id);
                // While the page is still loading its sections are hidden and measure 0
                return el && el.getClientRects().length > 0 && el.getBoundingClientRect().top <= window.innerHeight * 0.35;
            });
            setCurrent(reached.at(-1)?.id ?? "home");
        };
        update();
        window.addEventListener("scroll", update, { passive: true });
        // The page grows when the sections appear
        const observer = new ResizeObserver(update);
        observer.observe(document.body);
        return () => {
            window.removeEventListener("scroll", update);
            observer.disconnect();
        };
    }, [enabled]);
    return current;
}

export default function SiteNav({ name, resumeUrl }: { name?: string; resumeUrl?: string }) {
    const pathname = usePathname();
    const onHome = pathname === "/";
    const section = useCurrentSection(onHome);
    const [menuOpen, setMenuOpen] = useState(false);

    // Close the mobile menu after navigating, and with Escape
    useEffect(() => {
        setMenuOpen(false);
    }, [pathname]);
    useEffect(() => {
        if (!menuOpen) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, [menuOpen]);

    const links = NAV_ITEMS.map((item) => {
        const active = onHome
            ? section === item.id
            : item.page !== "/" && (pathname === item.page || pathname.startsWith(`${item.page}/`));
        return { ...item, active, href: onHome ? `/#${item.id}` : item.page };
    });
    const openPalette = () => window.dispatchEvent(new Event(OPEN_COMMAND_PALETTE_EVENT));

    return (
        <header className="sticky top-0 z-(--z-nav) bg-page/80 backdrop-blur-md">
            <nav aria-label="Main" className="ui-container flex h-20 items-center justify-between gap-4">
                <Link href="/" className="flex min-h-11 items-center gap-3 whitespace-nowrap font-display text-xl font-bold text-strong" aria-label={name ? `${name}, home` : "Home"}>
                    <LogoMark />
                    {name}
                </Link>

                <ul className="hidden rounded-xl border border-line bg-panel/70 p-1 xl:flex">
                    {links.map((item) => (
                        <li key={item.id}>
                            <Link
                                href={item.href}
                                aria-current={item.active ? (onHome ? "location" : "page") : undefined}
                                className={`block rounded-lg px-3.5 py-2.5 text-[15px] transition-colors ${item.active ? "bg-brand/20 text-strong" : "text-body hover:text-strong"}`}
                            >
                                {item.label}
                            </Link>
                        </li>
                    ))}
                </ul>

                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={openPalette}
                        className="hidden size-11 place-items-center rounded-lg text-dim hover:text-strong md:grid"
                        aria-label="Jump to a page"
                        title="Jump to a page (Ctrl K)"
                    >
                        <Search size={19} aria-hidden />
                    </button>
                    {resumeUrl && (
                        <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="ui-link hidden px-2 font-semibold! md:inline-flex">
                            Resume <Download aria-hidden />
                        </a>
                    )}
                    <button
                        type="button"
                        onClick={() => setMenuOpen((open) => !open)}
                        className="grid size-11 place-items-center rounded-lg border border-line bg-panel text-strong xl:hidden"
                        aria-expanded={menuOpen}
                        aria-controls="mobile-menu"
                        aria-label={menuOpen ? "Close menu" : "Open menu"}
                    >
                        {menuOpen ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
                    </button>
                </div>
            </nav>

            {menuOpen && (
                <ul id="mobile-menu" className="ui-container max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-line bg-page pb-5 pt-2 xl:hidden">
                    {links.map((item) => (
                        <li key={item.id}>
                            <Link
                                href={item.href}
                                onClick={() => setMenuOpen(false)}
                                aria-current={item.active ? (onHome ? "location" : "page") : undefined}
                                className={`flex min-h-12 items-center border-b border-line text-lg ${item.active ? "font-semibold text-brand" : "text-strong"}`}
                            >
                                {item.label}
                            </Link>
                        </li>
                    ))}
                    {resumeUrl && (
                        <li>
                            <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="ui-btn-outline mt-5 w-full">
                                Resume <Download size={18} aria-hidden />
                            </a>
                        </li>
                    )}
                </ul>
            )}
        </header>
    );
}
