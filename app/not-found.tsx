import Link from "next/link";
import PageShell from "@/components/site/PageShell";
import OpenPaletteButton from "@/components/site/OpenPaletteButton";
import { SITE_URL } from "@/lib/config";

export default function NotFoundPage() {
    const host = SITE_URL.replace(/^https?:\/\//, "");
    return (
        <PageShell>
            <section className="tm-container grid min-h-[70vh] items-center gap-14 py-16 lg:grid-cols-2">
                <div>
                    <p className="tm-prompt mb-4">~ cd /this-page</p>
                    <h1>
                        <span className="block font-display text-[8rem] font-bold leading-[0.85] text-tm-red md:text-[13rem]">404</span>
                        <span className="mt-5 block font-display text-3xl font-bold text-tm-white md:text-[2.75rem]">No such file or directory.</span>
                    </h1>
                    <p className="mt-6 max-w-xl leading-relaxed md:text-[17px]">
                        The page you&apos;re looking for was moved, deleted, or never existed. Try one of these instead.
                    </p>
                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <Link href="/" className="tm-btn">$ cd ~</Link>
                        <Link href="/projects" className="tm-btn-outline">$ ls ./work</Link>
                        <OpenPaletteButton className="tm-btn-ghost">⌘K search</OpenPaletteButton>
                    </div>
                </div>
                <div aria-hidden className="tm-card overflow-hidden">
                    <div className="flex items-center gap-2 border-b border-tm-line px-4 py-3 text-xs text-tm-dim">
                        <i className="h-2.5 w-2.5 rounded-full bg-[#2a3530]" />
                        <i className="h-2.5 w-2.5 rounded-full bg-[#2a3530]" />
                        <i className="h-2.5 w-2.5 rounded-full bg-[#2a3530]" />
                        <span className="ml-2">zsh</span>
                    </div>
                    <pre className="overflow-x-auto p-5 text-[13px] leading-[1.85]">
                        <span className="text-tm-dim">$</span> curl -I {host}/this-page{"\n"}
                        HTTP/2 <span className="text-tm-red">404</span>{"\n"}
                        content-type: text/html{"\n\n"}
                        <span className="text-tm-dim">$</span> ls ~{"\n"}
                        <span className="text-tm-green">work/   blog/   uses/   contact/</span>{"\n\n"}
                        <span className="text-tm-dim">$</span> fortune{"\n"}
                        <span className="text-tm-amber">&quot;It&apos;s not a bug, it&apos;s an undocumented page.&quot;</span>{"\n\n"}
                        <span className="text-tm-dim">$</span> <span className="tm-cursor h-3.5" />
                    </pre>
                </div>
            </section>
        </PageShell>
    );
}
