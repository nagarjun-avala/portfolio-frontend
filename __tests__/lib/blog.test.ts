import { describe, expect, it } from 'vitest';
import { blogExcerpt } from '@/lib/blog';
import type { Blog } from '@/lib/types';

const post = (fields: Partial<Blog>) => fields as Blog;

describe('blogExcerpt', () => {
    it('uses the excerpt from the admin as it is', () => {
        expect(blogExcerpt(post({ excerpt: 'Short intro.', content: 'Body' }))).toBe('Short intro.');
    });

    it('leaves short posts whole, without an ellipsis', () => {
        expect(blogExcerpt(post({ content: '## Hello *there*' }))).toBe('Hello there');
        expect(blogExcerpt(post({}))).toBe('');
    });

    it('cuts long posts between words', () => {
        expect(blogExcerpt(post({ content: 'the strategies we used' }), 16)).toBe('the strategies…');
        expect(blogExcerpt(post({ content: 'the strategies we used' }), 14)).toBe('the strategies…');
        expect(blogExcerpt(post({ content: 'First point. Second' }), 14)).toBe('First point…');
    });

    it('still cuts one very long word', () => {
        expect(blogExcerpt(post({ content: 'a'.repeat(30) }), 10)).toBe(`${'a'.repeat(10)}…`);
    });
});
