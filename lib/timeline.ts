import type { Education, Experience } from './types';

export interface TimelineEntry {
    id: string;
    kind: 'work' | 'education';
    title: string;
    place: string;
    text: string;
    when: string;
    /** Position on the axis, in percent */
    left: number;
    right: number;
}

export interface Timeline {
    years: number[];
    entries: TimelineEntry[];
}

const time = (date: unknown): number | null => {
    if (!date || date === 'present') return null;
    const t = new Date(date as string).getTime();
    return Number.isNaN(t) ? null : t;
};

/** Dates are saved as midnight UTC, so they are read in UTC too. */
const yearOf = (t: number) => new Date(t).getUTCFullYear();
const monthYear = (t: number) => new Date(t).toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });
const inYears = (t: number) => yearOf(t) + new Date(t).getUTCMonth() / 12;

/** Work and education on one line of years, oldest first. Entries without a start date can't be placed and are left out. */
export function buildTimeline(experience: Experience[], education: Education[], now = Date.now()): Timeline {
    const raw = [
        ...experience.map((e) => ({
            id: e.id, kind: 'work' as const, title: e.role, place: e.company, text: e.description,
            start: time(e.startDate), end: e.currentlyWorking ? null : time(e.endDate),
        })),
        ...education.map((e) => ({
            id: e.id, kind: 'education' as const, title: e.degree, place: e.institution, text: '',
            start: time(e.startDate), end: e.currentlyPursuing ? null : time(e.endDate),
        })),
    ]
        .filter((e): e is typeof e & { start: number } => e.start !== null)
        .sort((a, b) => a.start - b.start);
    if (raw.length === 0) return { years: [], entries: [] };

    const first = yearOf(raw[0].start);
    const last = Math.max(...raw.map((e) => yearOf(e.end ?? now)));
    const count = last - first + 1;
    const percent = (years: number) => Math.min(100, Math.max(0, ((years - first) / count) * 100));

    return {
        years: Array.from({ length: count }, (_, i) => first + i),
        entries: raw.map((e) => {
            const start = monthYear(e.start);
            const end = e.end === null ? 'now' : monthYear(e.end);
            return {
                id: e.id, kind: e.kind, title: e.title, place: e.place, text: e.text,
                when: start === end ? start : `${start} to ${end}`,
                left: percent(inYears(e.start)),
                // The last month counts in full
                right: percent(inYears(e.end ?? now) + 1 / 12),
            };
        }),
    };
}
