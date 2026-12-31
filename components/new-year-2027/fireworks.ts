/**
 * Canvas drawing for the New Year greeting. Every frame is drawn from its time
 * alone (no particle state), so any moment can be drawn on its own; the still
 * card is just one such moment.
 */
export type Palette = { green: string; amber: string; red: string; white: string; bg: string; displayFont: string };

/** Site colours and heading font, read at runtime so an admin theme colour applies. */
export function readPalette(element: Element): Palette {
    const style = getComputedStyle(element);
    const colour = (name: string, fallback: string) => style.getPropertyValue(name).trim() || fallback;
    return {
        green: colour("--tm-green", "#5cf29b"),
        amber: colour("--tm-amber", "#ffb547"),
        red: colour("--tm-red", "#ff6b6b"),
        white: colour("--tm-white", "#f0f5f2"),
        bg: colour("--tm-bg", "#0a0e0b"),
        displayFont: style.fontFamily || "sans-serif",
    };
}

type Shell = {
    x: number;
    y: number;
    /** Height the rocket starts from */
    from: number;
    radius: number;
    colour: string;
    seed: number;
    sparks: number;
    rise?: number;
    life?: number;
    lineWidth?: number;
};

/** Repeatable "random" number from 0 to 1 */
function random(seed: number) {
    const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
    return value - Math.floor(value);
}

/** Matches the canvas to its size on screen and clears it. Null where canvas is unavailable. */
function prepare(canvas: HTMLCanvasElement) {
    const g = canvas.getContext("2d");
    if (!g) return null;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    const pixelWidth = Math.round(w * ratio);
    const pixelHeight = Math.round(h * ratio);
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
    }
    g.setTransform(ratio, 0, 0, ratio, 0, 0);
    g.clearRect(0, 0, w, h);
    return { g, w, h };
}

/** One firework, `age` seconds after launch: a rising rocket, then a burst. */
function drawShell(g: CanvasRenderingContext2D, age: number, shell: Shell, white: string) {
    const { x, y, from, radius, colour, seed, sparks, rise = 0.8, life = 1.7, lineWidth = 2 } = shell;
    if (age < 0) return;

    if (age < rise) {
        const heightAt = (k: number) => from + (y - from) * (1 - (1 - k) ** 2);
        const head = heightAt(age / rise);
        const tail = heightAt(Math.max(0, age / rise - 0.18));
        const trail = g.createLinearGradient(0, head, 0, tail);
        trail.addColorStop(0, white);
        trail.addColorStop(1, "transparent");
        g.strokeStyle = trail;
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(x, head);
        g.lineTo(x, tail);
        g.stroke();
        return;
    }

    const t = age - rise;
    if (t > life) return;

    if (t < 0.35) {
        const size = radius * 1.3;
        const flash = g.createRadialGradient(x, y, 0, x, y, size);
        flash.addColorStop(0, colour);
        flash.addColorStop(1, "transparent");
        g.globalAlpha = (0.35 - t) * 1.1;
        g.fillStyle = flash;
        g.fillRect(x - size, y - size, size * 2, size * 2);
    }

    const fade = (1 - t / life) ** 1.3;
    g.lineCap = "round";
    g.lineWidth = lineWidth;
    for (let i = 0; i < sparks; i++) {
        const angle = (i / sparks) * Math.PI * 2 + random(i + seed) * 0.12;
        const inner = i % 3 === 0;
        const reach = radius * (inner ? 0.55 : 1) * (0.88 + random(i * 3 + seed) * 0.2);
        const place = (at: number): [number, number] => {
            const spread = 1 - Math.exp(-3.2 * at);
            return [x + Math.cos(angle) * reach * spread, y + Math.sin(angle) * reach * spread + radius * 0.2 * at * at];
        };
        const twinkling = t > life * 0.55 && random(i + Math.floor(t * 14)) > 0.6;
        g.globalAlpha = fade * (twinkling ? 0.35 : 1);
        g.strokeStyle = inner ? white : colour;
        g.beginPath();
        g.moveTo(...place(Math.max(0, t - 0.16)));
        g.lineTo(...place(t));
        g.stroke();
    }
    g.globalAlpha = 1;
}

/** Points spelling the year, as offsets from its centre in units of its width */
export function yearDots(font: string): [number, number][] {
    const canvas = document.createElement("canvas");
    canvas.width = 300;
    canvas.height = 110;
    const g = canvas.getContext("2d", { willReadFrequently: true });
    if (!g) return [];
    g.font = `700 120px ${font}`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText("2027", 150, 60);
    const { data } = g.getImageData(0, 0, 300, 110);
    const dots: [number, number][] = [];
    for (let y = 0; y < 110; y += 6) {
        for (let x = 0; x < 300; x += 6) {
            if (data[(y * 300 + x) * 4 + 3] > 128) dots.push([(x - 150) / 300, (y - 55) / 300]);
        }
    }
    return dots;
}

/** The full-screen show: evening sky, eight fireworks, and one that spells the year */
export function drawSky(canvas: HTMLCanvasElement, ms: number, palette: Palette, dots: [number, number][]) {
    const surface = prepare(canvas);
    if (!surface) return;
    const { g, w, h } = surface;
    const { green, amber, red, white, bg } = palette;
    const t = ms / 1000;
    const small = Math.min(w, h);

    const sky = g.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#070b12");
    sky.addColorStop(0.45, "#10233a");
    sky.addColorStop(0.72, "#3b3a55");
    sky.addColorStop(0.88, "#a65f4c");
    sky.addColorStop(1, amber);
    g.fillStyle = sky;
    g.fillRect(0, 0, w, h);

    g.fillStyle = white;
    for (let i = 0; i < 90; i++) {
        g.globalAlpha = 0.25 + 0.5 * random(i);
        g.fillRect(random(i) * w, random(i + 200) * h * 0.6, 1.5, 1.5);
    }
    g.globalAlpha = 1;

    const from = h * 0.86;
    // launch time, x, y, radius, colour, sparks
    const shells: [number, number, number, number, string, number][] = [
        [0, 0.28, 0.34, 0.24, green, 66],
        [0.35, 0.74, 0.27, 0.27, amber, 66],
        [0.8, 0.5, 0.46, 0.2, red, 66],
        [1.15, 0.16, 0.22, 0.2, white, 66],
        [1.35, 0.86, 0.44, 0.21, green, 66],
        [2.9, 0.12, 0.52, 0.17, red, 48],
        [3.05, 0.88, 0.2, 0.18, amber, 48],
        [3.3, 0.24, 0.16, 0.15, green, 48],
    ];
    shells.forEach(([launch, x, y, radius, colour, sparks], i) =>
        drawShell(g, t - launch, { x: x * w, y: y * h, from, radius: radius * small, colour, seed: i + 1, sparks }, white)
    );

    const yearY = h * 0.36;
    const age = t - 1.7;
    if (age < 0.8) {
        drawShell(g, age, { x: w / 2, y: yearY, from, radius: 1, colour: green, seed: 9, sparks: 1 }, white);
    } else {
        const since = age - 0.8;
        const width = Math.min(w * 0.82, 820) * (1 - Math.exp(-4.5 * since));
        const fall = Math.max(0, since - 1.7);
        const size = Math.max(1.4, Math.min(w * 0.82, 820) / 210);
        g.fillStyle = green;
        dots.forEach(([dx, dy], i) => {
            g.globalAlpha = (0.7 + 0.3 * Math.sin(t * 9 + i * 2)) * Math.max(0, 1 - fall / 0.9);
            g.beginPath();
            g.arc(w / 2 + dx * width, yearY + dy * width + fall * fall * h * 0.12 * (1 + random(i)), size, 0, Math.PI * 2);
            g.fill();
        });
        g.globalAlpha = 1;
    }

    // Rooftops with lit windows
    for (let x = 0, i = 0; x < w; i++) {
        const width = 34 + random(i + 50) * 58;
        const height = h * (0.05 + random(i + 90) * 0.1);
        g.fillStyle = bg;
        g.fillRect(x, h - height, width + 1, height);
        g.fillStyle = amber;
        g.globalAlpha = 0.75;
        for (let wy = h - height + 10; wy < h - 6; wy += 14) {
            for (let wx = x + 8; wx < x + width - 8; wx += 12) {
                if (random(wx * 7 + wy) > 0.72) g.fillRect(wx, wy, 4, 6);
            }
        }
        g.globalAlpha = 1;
        x += width;
    }
}

const CARD_LOOP = 4.4;

/** The card's small fireworks, looping. `ms` of null draws the still version. */
export function drawCard(canvas: HTMLCanvasElement, ms: number | null, { green, amber, red, white }: Palette) {
    const surface = prepare(canvas);
    if (!surface) return;
    const { g, w, h } = surface;
    // x, y, radius, colour, delay, age in the still version
    const shells: [number, number, number, string, number, number][] =
        w > 640
            ? [[0.56, 0.62, 0.4, amber, 0, 1.1], [0.7, 0.42, 0.5, green, 0.9, 1.25], [0.85, 0.56, 0.44, red, 1.8, 1.15]]
            : [[0.22, 0.24, 0.22, amber, 0, 1.1], [0.48, 0.3, 0.25, green, 0.9, 1.25], [0.72, 0.24, 0.2, red, 1.8, 1.15]];
    shells.forEach(([x, y, radius, colour, delay, stillAge], i) => {
        const elapsed = ms === null ? 0 : ms / 1000 - delay;
        const age = ms === null ? stillAge : elapsed < 0 ? elapsed : elapsed % CARD_LOOP;
        drawShell(
            g,
            age,
            { x: x * w, y: y * h, from: h, radius: radius * h, colour, seed: i + 20, sparks: 36, rise: 0.7, life: 1.9, lineWidth: 1.6 },
            white
        );
    });
}
