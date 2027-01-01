import { act, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import SiteNav from '@/components/site/SiteNav';

vi.mock('next/navigation', () => ({ usePathname: () => '/' }));

/** jsdom has no layout, so each section gets its position by hand. A hidden one has no boxes and measures 0. */
function place(id: string, top: number, visible: boolean) {
  const el = document.getElementById(id) ?? document.body.appendChild(Object.assign(document.createElement('section'), { id }));
  el.getBoundingClientRect = () => ({ top: visible ? top : 0 }) as DOMRect;
  el.getClientRects = () => (visible ? [{}] : []) as unknown as DOMRectList;
}

describe('SiteNav on the home page', () => {
  let resized: () => void = () => {};

  beforeEach(() => {
    vi.stubGlobal('ResizeObserver', class {
      constructor(callback: () => void) { resized = callback; }
      observe() {}
      disconnect() {}
    });
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    document.body.innerHTML = '';
  });

  const current = () => screen.getAllByRole('link', { current: 'location' }).map((link) => link.textContent);

  it('marks Home while the sections are still hidden', () => {
    place('projects', 900, false);
    place('contact', 5000, false);
    render(<SiteNav name="Test" />);
    expect(current()).toEqual(['Home']);
  });

  it('marks the section in view once the sections appear', () => {
    place('projects', 100, false);
    place('contact', 5000, false);
    render(<SiteNav name="Test" />);
    place('projects', 100, true);
    place('contact', 5000, true);
    act(() => resized());
    expect(current()).toEqual(['Projects']);
  });
});
