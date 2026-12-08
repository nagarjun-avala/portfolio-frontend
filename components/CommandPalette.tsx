"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { OPEN_COMMAND_PALETTE_EVENT } from "@/components/site/SiteNav";

const PAGES = [
  { label: "Home", href: "/", cmd: "cd ~" },
  { label: "Projects", href: "/projects", cmd: "ls ./work" },
  { label: "Blog", href: "/blogs", cmd: "cd /blog" },
  { label: "Uses", href: "/uses", cmd: "neofetch" },
  { label: "Contact", href: "/contact", cmd: "./contact.sh" },
];

const SECTIONS = [
  { label: "About", href: "/#about" },
  { label: "Stack", href: "/#stack" },
  { label: "Experience", href: "/#experience" },
  { label: "Certifications", href: "/#certifications" },
  { label: "Education", href: "/#education" },
];

const itemClass =
  "flex cursor-pointer select-none items-center justify-between rounded px-3 py-2.5 text-sm text-tm-fg outline-none aria-selected:bg-tm-green/10 aria-selected:text-tm-green";

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  // ⌘K / Ctrl+K toggles; the nav's ⌘K button sends an event
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
    };
    const onOpen = () => setOpen(true);
    document.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_COMMAND_PALETTE_EVENT, onOpen);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_COMMAND_PALETTE_EVENT, onOpen);
    };
  }, []);

  const go = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-[18vh]">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setOpen(false)} />

      <div role="dialog" aria-modal="true" aria-label="Command palette" className="tm-card relative w-full max-w-xl overflow-hidden font-mono shadow-2xl">
        <Command className="flex flex-col" loop>
          <div className="flex items-center gap-2 border-b border-tm-line px-4">
            <span aria-hidden className="text-tm-green">➜</span>
            <Command.Input
              className="h-13 w-full bg-transparent py-4 text-sm text-tm-white outline-none placeholder:text-tm-dim"
              placeholder="Type a command or search..."
              autoFocus
            />
            <kbd className="rounded border border-tm-line px-1.5 py-0.5 text-[11px] text-tm-dim">esc</kbd>
          </div>
          <Command.List className="max-h-80 overflow-y-auto p-2">
            <Command.Empty className="py-6 text-center text-sm text-tm-dim">command not found</Command.Empty>

            <Command.Group heading="Pages" className="text-xs text-tm-dim [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2">
              {PAGES.map((page) => (
                <Command.Item key={page.href} value={`${page.label} ${page.cmd}`} className={itemClass} onSelect={() => go(page.href)}>
                  <span>{page.label}</span>
                  <span className="text-xs text-tm-dim">$ {page.cmd}</span>
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Separator className="my-2 h-px bg-tm-line" />

            <Command.Group heading="Sections" className="text-xs text-tm-dim [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2">
              {SECTIONS.map((section) => (
                <Command.Item key={section.href} value={section.label} className={itemClass} onSelect={() => go(section.href)}>
                  <span>{section.label}</span>
                  <span className="text-xs text-tm-dim">{section.href}</span>
                </Command.Item>
              ))}
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}
