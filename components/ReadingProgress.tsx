"use client"
import { useEffect, useState } from "react";

/** Thin bar under the nav showing how far through the article the reader is. */
export default function ReadingProgress() {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const update = () => {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
        };
        update();
        window.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", update);
        return () => {
            window.removeEventListener("scroll", update);
            window.removeEventListener("resize", update);
        };
    }, []);

    return (
        <div aria-hidden className="sticky top-16 z-40 h-0.5 bg-tm-line">
            <div className="h-full origin-left bg-tm-green" style={{ transform: `scaleX(${progress})` }} />
        </div>
    );
}
