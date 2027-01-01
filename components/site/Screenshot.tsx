import Image from "next/image";

type Props = {
    src: string;
    alt: string;
    className?: string;
    sizes?: string;
    priority?: boolean;
};

/** A framed image. Callers leave it out when there is no image: nothing stands in for one. */
export default function Screenshot({ src, alt, className = "", sizes = "(max-width: 820px) 100vw, 58vw", priority }: Props) {
    return (
        <span className={`ui-shot ${className}`}>
            <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover object-top" />
        </span>
    );
}
