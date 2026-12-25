"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV_ITEMS = [
    { label: "work", href: "/projects" },
    { label: "blog", href: "/blogs" },
    { label: "uses", href: "/uses" },
    { label: "contact", href: "/contact" },
];

export const OPEN_COMMAND_PALETTE_EVENT = "open-command-palette";

/** "Jane Doe" → "jane@doe"; a single name stays as it is. */
function brandFor(name?: string) {
    const parts = (name ?? "").trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "";
    return parts.length === 1 ? parts[0] : `${parts[0]}@${parts[parts.length - 1]}`;
}

export default function SiteNav({ name, badge }: { name?: string; badge?: string }) {
    const brand = brandFor(name);
    const pathname = usePathname();
    const [menuOpen, setMenuOpen] = useState(false);

    // Close the mobile menu after navigating
    useEffect(() => {
        setMenuOpen(false);
    }, [pathname]);

    const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

    return (
        <header className="sticky top-0 z-(--z-nav) border-b border-tm-line bg-tm-bg/85 backdrop-blur-md">
            <nav aria-label="Main" className="tm-container flex h-16 items-center justify-between text-sm">
                <Link href="/" className="whitespace-nowrap" aria-label={name ? `${name} — home` : "Home"}>
                    {brand && <span className="text-tm-green">{brand}</span>}
                    <span className="text-tm-dim">:~$</span>
                </Link>

                <ul className="hidden items-center gap-7 md:flex">
                    {NAV_ITEMS.map((item) => {
                        const active = isActive(item.href);
                        return (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    aria-current={active ? "page" : undefined}
                                    className={active ? "text-tm-green" : "text-tm-fg hover:text-tm-white"}
                                >
                                    <span className="text-tm-dim">./</span>
                                    {item.label}
                                    {active && <span aria-hidden> ◂</span>}
                                </Link>
                            </li>
                        );
                    })}
                </ul>

                <div className="flex items-center gap-3">
                    {badge && (
                        <span className="hidden items-center gap-2 text-tm-dim lg:flex">
                            <span className="h-1.5 w-1.5 rounded-full bg-tm-green" aria-hidden />
                            {badge.toLowerCase()}
                        </span>
                    )}
                    <button
                        type="button"
                        onClick={() => window.dispatchEvent(new Event(OPEN_COMMAND_PALETTE_EVENT))}
                        className="hidden rounded border border-tm-line px-2 py-1 text-xs text-tm-dim hover:text-tm-white md:inline-block"
                        aria-label="Open command palette"
                    >
                        ⌘K
                    </button>
                    <button
                        type="button"
                        onClick={() => setMenuOpen((open) => !open)}
                        className="rounded border border-tm-line px-3 py-1.5 text-tm-green md:hidden"
                        aria-expanded={menuOpen}
                        aria-controls="mobile-menu"
                    >
                        {menuOpen ? "× close" : "≡ menu"}
                    </button>
                </div>
            </nav>

            {menuOpen && (
                <ul id="mobile-menu" className="tm-container flex flex-col border-t border-tm-line pb-4 pt-2 md:hidden">
                    <li>
                        <Link href="/" className="block py-3 text-tm-fg">
                            <span className="text-tm-dim">./</span>home
                        </Link>
                    </li>
                    {NAV_ITEMS.map((item) => (
                        <li key={item.href}>
                            <Link
                                href={item.href}
                                aria-current={isActive(item.href) ? "page" : undefined}
                                className={`block border-t border-dashed border-tm-line py-3 ${isActive(item.href) ? "text-tm-green" : "text-tm-fg"}`}
                            >
                                <span className="text-tm-dim">./</span>
                                {item.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </header>
    );
}
