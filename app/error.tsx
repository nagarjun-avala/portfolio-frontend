"use client";
import Link from "next/link";
import { useEffect } from "react";
import PageFrame from "@/components/site/PageFrame";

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
        <PageFrame>
        <section className="ui-container grid min-h-[65vh] items-center py-16">
            <div className="max-w-2xl">
                <h1 className="ui-h1">This page couldn&apos;t load.</h1>
                <p className="mt-6 text-lg leading-relaxed">The content server didn&apos;t answer. It may be waking up, so please try again in a few seconds.</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <button type="button" onClick={reset} className="ui-btn">Try again</button>
                    <Link href="/contact" className="ui-btn-outline">Contact me</Link>
                </div>
                {error.digest && <p className="mt-8 font-mono text-sm text-dim">Reference: {error.digest}</p>}
            </div>
        </section>
        </PageFrame>
    );
}
