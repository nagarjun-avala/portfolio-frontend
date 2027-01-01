import Link from "next/link";
import type { HomeMap, MapBox } from "@/lib/types";

const WIDTH = 560;
const CORE = { x: 68, y: 228, w: 424, h: 124 };

/** The largest size, up to `max`, at which `text` fits `width`. `ratio` is the font's average letter width. */
const fit = (text: string, max: number, width: number, ratio: number) => Math.min(max, width / (text.length * ratio));

/** Splits text over two lines, as evenly as the words allow, and after a comma when it has one. */
export function twoLines(text: string, max = 38): string[] {
    if (text.length <= max) return [text];
    const words = text.split(/\s+/);
    let best = [text];
    let longest = Infinity;
    const commas = words.slice(0, -1).some((w) => w.endsWith(","));
    for (let i = 1; i < words.length; i++) {
        if (commas && !words[i - 1].endsWith(",")) continue;
        const lines = [words.slice(0, i).join(" "), words.slice(i).join(" ")];
        const length = Math.max(...lines.map((l) => l.length));
        if (length < longest) [best, longest] = [lines, length];
    }
    return best;
}

type Place = { x: number; y: number; w: number; h: number };

function Box({ box, x, y, w, h, kind }: Place & { box: MapBox; kind: "back" | "front" | "service" }) {
    const middle = x + w / 2;
    // Of a card at the back, only the top can be seen.
    const center = kind === "back" ? y + 36 : y + h / 2;
    const style = {
        back: { fill: "#121216", stroke: "#36363d", name: "#c4c4cc", tech: "#96969f" },
        front: { fill: "#282436", stroke: "#8b7bb8", name: "#f4f4f5", tech: "#d4cbf5" },
        service: { fill: "#18181d", stroke: "#3f3f46", name: "#f4f4f5", tech: "#67e8f9" },
    }[kind];
    return (
        <g>
            <rect x={x} y={y} width={w} height={h} rx="12" fill={style.fill} stroke={style.stroke} strokeWidth="1.5" />
            <text x={middle} y={box.tech ? center - 6 : center + 6} textAnchor="middle" className="font-sans font-semibold" fontSize={fit(box.name, 18, w - 20, 0.56)} fill={style.name}>{box.name}</text>
            {box.tech && <text x={middle} y={center + 18} textAnchor="middle" className="font-mono" fontSize={fit(box.tech, 15.5, w - 16, 0.61)} fill={style.tech}>{box.tech}</text>}
        </g>
    );
}

function Line({ d, color }: { d: string; color: string }) {
    return (
        <g fill="none">
            <path d={d} stroke="#37323f" strokeWidth="2" />
            <path d={d} className="map-flow" stroke={color} strokeWidth="2.5" strokeDasharray="8 92" pathLength="100" strokeLinecap="round" />
        </g>
    );
}

/** With three or four apps, the first two sit behind the others. */
function placeApps(apps: MapBox[]) {
    const behind = apps.length > 2 ? 2 : 0;
    const back = apps.slice(0, behind).map((box, i) => ({ box, x: [8, 340][i], y: 14, w: 212, h: 102 }));
    const front = apps.slice(behind, 4);
    const xs = front.length === 1 ? [172] : [50, 294];
    return { back, front: front.map((box, i) => ({ box, x: xs[i], y: 84, w: 216, h: 76 })) };
}

/**
 * How one project is built: its apps, the part in the middle, and the services
 * below. Edited in the admin under Home map; the limits there keep it readable
 * on a phone. Shows nothing without a middle box.
 */
export default function ProjectMap({ map }: { map: HomeMap | null }) {
    if (!map?.core) return null;
    const { back, front } = placeApps(map.apps);
    const services = map.services.slice(0, 3).map((box, i, all) => ({
        box, x: [[202], [106, 298], [18, 202, 386]][all.length - 1][i], y: 446, w: 156, h: 76,
    }));
    const details = map.coreDetail ? twoLines(map.coreDetail) : [];
    const coreTitleY = [CORE.y + 71, CORE.y + 58, CORE.y + 42][details.length];
    const top = front.length ? 0 : CORE.y - 20;
    const bottom = services.length ? 540 : CORE.y + CORE.h + 20;
    const names = (boxes: MapBox[]) => boxes.map((b) => b.name).join(", ");
    const label = [
        `Diagram${map.project ? ` of ${map.project}` : ""}.`,
        map.apps.length > 0 && `${names(map.apps)} connect to ${map.core}.`,
        services.length > 0 && `${map.core} uses ${names(map.services)}.`,
    ].filter(Boolean).join(" ");

    return (
        <figure className="relative w-full max-w-[560px] justify-self-center">
            <div aria-hidden className="absolute -inset-x-[6%] -inset-y-[12%] bg-[radial-gradient(50%_50%_at_52%_48%,rgb(139_92_246/0.17),transparent_72%)]" />
            <svg role="img" aria-label={label} viewBox={`0 ${top} ${WIDTH} ${bottom - top}`} className="relative block w-full">
                <defs>
                    <filter id="map-shadow" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="9" /></filter>
                    <pattern id="map-dots" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#34313d" /></pattern>
                    <radialGradient id="map-fade"><stop offset=".55" stopColor="#fff" /><stop offset="1" stopColor="#000" /></radialGradient>
                    <mask id="map-mask"><rect width={WIDTH} height="560" fill="url(#map-fade)" /></mask>
                </defs>
                <rect width={WIDTH} height="560" fill="url(#map-dots)" mask="url(#map-mask)" />

                {back[0] && <Line color="#a78bfa" d="M30 116V190Q30 206 46 206H86Q102 206 102 222V228" />}
                {back[1] && <Line color="#a78bfa" d="M530 116V190Q530 206 514 206H474Q458 206 458 222V228" />}
                {front.map((p) => <Line key={p.x} color="#a78bfa" d={`M${p.x + p.w / 2} 160V228`} />)}
                {services.map((p) => {
                    const x = p.x + p.w / 2;
                    const side = Math.sign(x - 280);
                    return <Line key={p.x} color="#67e8f9" d={side ? `M280 352V394Q280 408 ${280 + 14 * side} 408H${x - 16 * side}Q${x} 408 ${x} 424V446` : "M280 352V446"} />;
                })}

                {back.map((p) => <Box key={p.x} kind="back" {...p} />)}
                {back.length > 0 && front.map((p) => <rect key={p.x} x={p.x - 4} y={p.y + 2} width={p.w + 8} height={p.h + 8} rx="16" fill="#000" fillOpacity=".85" filter="url(#map-shadow)" />)}
                {front.map((p) => <Box key={p.x} kind="front" {...p} />)}

                <rect x={CORE.x} y={CORE.y} width={CORE.w} height={CORE.h} rx="12" fill="#1d182b" stroke="#8b5cf6" strokeWidth="1.5" />
                <text x="280" y={coreTitleY} textAnchor="middle" className="font-display font-bold" fontSize={fit(map.core, 25, CORE.w - 40, 0.56)} fill="#f4f4f5">{map.core}</text>
                {details.map((line, i) => (
                    <text key={line} x="280" y={coreTitleY + 32 + i * 25} textAnchor="middle" className="font-mono" fontSize={fit(line, 16, CORE.w - 30, 0.61)} fill="#c4b5fd">{line}</text>
                ))}
                {services.map((p) => <Box key={p.x} kind="service" {...p} />)}
            </svg>
            {map.project && (
                <figcaption className="relative mt-3 text-center text-[15px] text-dim">
                    The architecture of{" "}
                    {map.link ? <Link href={map.link} className="text-strong underline underline-offset-4 hover:text-brand">{map.project}</Link> : <span className="text-strong">{map.project}</span>}
                    {map.about ? `, ${map.about.replace(/\.$/, "")}.` : "."}
                </figcaption>
            )}
        </figure>
    );
}
