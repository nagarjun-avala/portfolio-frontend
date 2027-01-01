import Link from "next/link";
import PageShell from "@/components/site/PageShell";
import OpenPaletteButton from "@/components/site/OpenPaletteButton";

export default function NotFoundPage() {
    return (
        <PageShell>
            <section className="ui-container grid min-h-[65vh] items-center py-16">
                <div>
                    <p className="font-display text-[clamp(7rem,18vw,14rem)] font-bold leading-[0.8] tracking-tight text-brand">404</p>
                    <h1 className="ui-h2 mt-10">This page doesn&apos;t exist.</h1>
                    <p className="mt-5 max-w-xl text-lg leading-relaxed">It may have been moved or deleted. One of these might help instead.</p>
                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <Link href="/" className="ui-btn">Go to the home page</Link>
                        <Link href="/projects" className="ui-btn-outline">See projects</Link>
                        <OpenPaletteButton className="ui-btn-outline">Jump to a page</OpenPaletteButton>
                    </div>
                </div>
            </section>
        </PageShell>
    );
}
