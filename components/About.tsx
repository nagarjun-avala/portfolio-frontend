import Image from 'next/image';
import { Download } from 'lucide-react';
import { About } from '@/lib/types';

type Props = {
    data: About
    name: string
}

const AboutSection = ({ data, name }: Props) => {
    if (!data.description && !data.image) return null;
    const facts = [
        ["Based in", data.location],
        ["Speaks", data.languages?.join(", ")],
        ["Works with", data.skills?.slice(0, 8).join(", ")],
    ].filter(([, value]) => value);

    return (
        <section id="about" aria-labelledby="about-title" className={`ui-container ui-section grid items-center gap-10 lg:gap-20 ${data.image ? "md:grid-cols-[minmax(0,0.62fr)_minmax(0,1fr)]" : ""}`}>
            {data.image && (
                <div className="relative aspect-square overflow-hidden rounded-xl bg-section md:aspect-[4/5]">
                    <Image src={data.image} alt={name ? `Photo of ${name}` : ""} fill sizes="(max-width: 768px) 100vw, 38vw" className="object-cover object-[50%_20%] grayscale" />
                </div>
            )}
            <div>
                <h2 id="about-title" className="ui-h2">{data.title}</h2>
                {data.description && <p className="mt-7 whitespace-pre-line text-[clamp(1.1rem,1.6vw,1.35rem)] leading-relaxed text-[#e4e4e7]">{data.description}</p>}
                {facts.length > 0 && (
                    <dl className="mt-8 grid grid-cols-[auto_minmax(0,1fr)]">
                        {facts.map(([label, value]) => (
                            <div key={label} className="col-span-2 grid grid-cols-subgrid border-t border-line py-2.5">
                                <dt className="pr-6 text-dim">{label}</dt>
                                <dd className="text-strong">{value}</dd>
                            </div>
                        ))}
                    </dl>
                )}
                {data.resumeUrl && (
                    <a href={data.resumeUrl} target="_blank" rel="noopener noreferrer" className="ui-btn-outline mt-7">Download Resume <Download size={18} aria-hidden /></a>
                )}
            </div>
        </section>
    );
}

export default AboutSection
