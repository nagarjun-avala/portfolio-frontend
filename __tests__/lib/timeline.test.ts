import { describe, expect, it } from 'vitest';
import { buildTimeline } from '@/lib/timeline';
import type { Education, Experience } from '@/lib/types';

const job = (id: string, startDate: string, endDate: string | null, more = {}) => ({ id, role: id, company: 'C', description: '', startDate, endDate, ...more }) as Experience;
const degree = (id: string, startDate?: string, endDate?: string) => ({ id, degree: id, institution: 'I', startDate, endDate }) as Education;

describe('buildTimeline', () => {
    it('places entries by month, oldest first', () => {
        const { years, entries } = buildTimeline([job('dev', '2022-01-01', '2023-12-01')], [degree('btech', '2020-01-01', '2021-12-01')]);
        expect(years).toEqual([2020, 2021, 2022, 2023]);
        expect(entries.map((e) => [e.id, e.left, e.right])).toEqual([['btech', 0, 50], ['dev', 50, 100]]);
        expect(entries[1].when).toBe('Jan 2022 to Dec 2023');
    });

    it('runs current work up to now', () => {
        const now = Date.UTC(2026, 5, 10);
        const { years, entries } = buildTimeline([job('a', '2025-01-01', 'present'), job('b', '2025-06-01', '2025-07-01', { currentlyWorking: true })], [], now);
        expect(years).toEqual([2025, 2026]);
        expect(entries.every((e) => e.when.endsWith('to now') && e.right === 75)).toBe(true);
    });

    it('leaves out entries without a start date', () => {
        expect(buildTimeline([], [degree('x')])).toEqual({ years: [], entries: [] });
    });
});
