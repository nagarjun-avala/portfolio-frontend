import Image from "next/image";

type Props = {
    src?: string | null;
    alt: string;
    className?: string;
    sizes?: string;
    priority?: boolean;
};

/** Shows an image when there is one, otherwise a terminal-style wireframe. */
export default function ShotPlaceholder({ src, alt, className = "", sizes = "(max-width: 768px) 100vw, 50vw", priority }: Props) {
    return (
        <div className={`tm-shot ${className}`}>
            {src ? (
                <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover opacity-90" />
            ) : (
                <div aria-hidden className="absolute inset-[14%_10%] grid grid-cols-[22%_1fr] gap-2.5 rounded-md border border-[#2b3b31] bg-tm-panel p-2.5">
                    <i className="block rounded bg-[#17221b]" />
                    <div className="grid grid-rows-[18%_1fr_30%] gap-2.5">
                        <i className="block rounded bg-[#17221b]" />
                        <i className="block rounded border border-tm-green/25 bg-linear-to-b from-tm-green/20 to-transparent" />
                        <i className="block rounded bg-[#17221b]" />
                    </div>
                </div>
            )}
        </div>
    );
}
