"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { Search } from "lucide-react";
import { OPEN_COMMAND_PALETTE_EVENT } from "@/components/site/SiteNav";

const PAGES = [
  { label: "Home", href: "/", words: "start" },
  { label: "Projects", href: "/projects", words: "work portfolio" },
  { label: "Writing", href: "/blogs", words: "blog articles posts" },
  { label: "Uses", href: "/uses", words: "tools hardware setup" },
  { label: "Contact", href: "/contact", words: "email message hire" },
];

const SECTIONS = [
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Experience", href: "/#experience" },
  { label: "Certifications", href: "/#certifications" },
];

const itemClass =
  "flex cursor-pointer select-none items-center justify-between rounded-lg px-3 py-3 text-base text-body outline-none aria-selected:bg-brand/15 aria-selected:text-strong";

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  // ⌘K / Ctrl+K toggles; the nav's search button sends an event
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

      <div role="dialog" aria-modal="true" aria-label="Jump to a page" className="ui-card relative w-full max-w-xl overflow-hidden shadow-2xl">
        <Command className="flex flex-col" loop>
          <div className="flex items-center gap-2 border-b border-line px-4">
            <Search size={18} aria-hidden className="shrink-0 text-dim" />
            <Command.Input
              className="h-13 w-full bg-transparent py-4 text-base text-strong outline-none placeholder:text-dim"
              placeholder="Jump to a page"
              autoFocus
            />
            <kbd className="rounded border border-line px-1.5 py-0.5 text-[11px] text-dim">esc</kbd>
          </div>
          <Command.List className="max-h-80 overflow-y-auto p-2">
            <Command.Empty className="py-6 text-center text-sm text-dim">Nothing found. Try another word.</Command.Empty>

            <Command.Group heading="Pages" className="text-sm text-dim [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2">
              {PAGES.map((page) => (
                <Command.Item key={page.href} value={`${page.label} ${page.words}`} className={itemClass} onSelect={() => go(page.href)}>
                  <span>{page.label}</span>
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Separator className="my-2 h-px bg-line" />

            <Command.Group heading="Sections" className="text-sm text-dim [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2">
              {SECTIONS.map((section) => (
                <Command.Item key={section.href} value={section.label} className={itemClass} onSelect={() => go(section.href)}>
                  <span>{section.label}</span>
                </Command.Item>
              ))}
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}
