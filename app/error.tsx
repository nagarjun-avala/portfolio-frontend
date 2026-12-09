"use client";
import Link from "next/link";
import { useEffect } from "react";
import PageShell from "@/components/site/PageShell";

/**
 * Shown when a page can't load its content, usually because the API is
 * waking up or unreachable. Pages that were rendered before keep serving
 * their last good version; this only appears when there is none.
 */
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <PageShell>
        <section className="tm-container grid min-h-[70vh] items-center py-16">
            <div className="max-w-2xl">
                <p className="tm-prompt mb-4">~ curl api/portfolio</p>
                <h1 className="font-display text-4xl font-bold text-tm-white md:text-5xl">
                    <span className="text-tm-red">✖</span> Couldn&apos;t load this page.
                </h1>
                <p className="mt-6 leading-relaxed md:text-[17px]">
                    The content server didn&apos;t answer. It may be waking up — try again in a few seconds.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <button type="button" onClick={reset} className="tm-btn">$ retry</button>
                    <Link href="/contact" className="tm-btn-outline">$ contact me</Link>
                </div>
                {error.digest && <p className="mt-8 font-mono text-xs text-tm-dim">ref: {error.digest}</p>}
            </div>
        </section>
        </PageShell>
    );
}
