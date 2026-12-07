"use client";

import { OPEN_COMMAND_PALETTE_EVENT } from "./SiteNav";

export default function OpenPaletteButton({ className, children }: { className?: string; children: React.ReactNode }) {
    return (
        <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_COMMAND_PALETTE_EVENT))}>
            {children}
        </button>
    );
}
