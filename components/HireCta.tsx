import Link from 'next/link';

export default function HireCta() {
    return (
        <section aria-labelledby="hire-title" className="tm-container py-12">
            <div className="tm-card flex flex-col gap-8 p-8 md:flex-row md:items-center md:justify-between md:p-14">
                <div>
                    <p className="tm-prompt mb-3">~ ./hire.sh</p>
                    <h2 id="hire-title" className="font-display text-4xl font-bold leading-none text-tm-white md:text-6xl">
                        Let&apos;s build<br />something <span className="text-tm-green">reliable.</span>
                    </h2>
                </div>
                <div className="md:text-right">
                    <Link href="/contact" className="tm-btn w-full md:w-auto">$ contact --me</Link>
                    <p className="mt-3 text-sm text-tm-dim">usually replies within 24h</p>
                </div>
            </div>
        </section>
    );
}
