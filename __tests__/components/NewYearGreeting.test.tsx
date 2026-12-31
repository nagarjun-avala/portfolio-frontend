import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import NewYearGreeting, { CLOSED_KEY, PLAYED_KEY } from '@/components/new-year-2027/NewYearGreeting';

const DAY_ONE = new Date(2027, 0, 1, 9);
const sky = () => screen.queryByRole('button', { name: 'Skip fireworks' });
const card = () => screen.queryByRole('region', { name: 'Happy New Year 2027' });
const wait = (ms: number) => act(() => { vi.advanceTimersByTime(ms); });

function show(at: Date, { reduced = false, search = '/' } = {}) {
  vi.setSystemTime(at);
  window.history.replaceState(null, '', search);
  vi.stubGlobal('matchMedia', () => ({ matches: reduced }));
  return render(<NewYearGreeting />);
}

describe('NewYearGreeting', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    localStorage.clear();
    // jsdom has no canvas; the drawing is skipped and the behaviour tested
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
    vi.stubGlobal('IntersectionObserver', class { observe() {} disconnect() {} });
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('plays the fireworks for five seconds, then shows the card', () => {
    show(DAY_ONE);
    expect(sky()).toBeInTheDocument();
    expect(card()).not.toBeInTheDocument();
    wait(4900);
    expect(card()).not.toBeInTheDocument();
    wait(100);
    expect(card()).toBeInTheDocument();
    wait(500);
    expect(sky()).not.toBeInTheDocument();
  });

  it('skips the fireworks on a tap or Escape', () => {
    const { unmount } = show(DAY_ONE);
    fireEvent.click(sky()!);
    expect(card()).toBeInTheDocument();
    unmount();
    localStorage.clear();
    show(DAY_ONE);
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(card()).toBeInTheDocument();
  });

  it('plays the fireworks only once per device', () => {
    show(DAY_ONE).unmount();
    show(DAY_ONE);
    expect(sky()).not.toBeInTheDocument();
    expect(card()).toBeInTheDocument();
  });

  it('stays closed after the card is closed', () => {
    const { unmount } = show(DAY_ONE);
    fireEvent.click(sky()!);
    fireEvent.click(screen.getByRole('button', { name: 'Close New Year greeting' }));
    expect(card()).not.toBeInTheDocument();
    unmount();
    show(new Date(2027, 0, 2));
    expect(sky()).not.toBeInTheDocument();
    expect(card()).not.toBeInTheDocument();
  });

  it('shows only from 1 to 3 January 2027, local time', () => {
    for (const [at, visible] of [
      [new Date(2026, 11, 31, 23, 59, 59), false],
      [new Date(2027, 0, 1), true],
      [new Date(2027, 0, 3, 23, 59, 59), true],
      [new Date(2027, 0, 4), false],
      [new Date(2028, 0, 1), false],
    ] as const) {
      const { unmount } = show(at, { reduced: true });
      expect(!!card(), at.toString()).toBe(visible);
      unmount();
    }
  });

  it('starts and ends on time on a page left open', () => {
    show(new Date(2026, 11, 31, 22), { reduced: true });
    wait(2 * 3600_000);
    expect(card()).toBeInTheDocument();
    wait(3 * 24 * 3600_000);
    expect(card()).not.toBeInTheDocument();
  });

  it('shows a still card straight away when reduced motion is on', () => {
    show(DAY_ONE, { reduced: true });
    expect(sky()).not.toBeInTheDocument();
    expect(card()).toBeInTheDocument();
  });

  it('previews at any date without saving anything', () => {
    localStorage.setItem(CLOSED_KEY, '1');
    show(new Date(2026, 5, 1), { search: '/?newyear=preview' });
    fireEvent.click(sky()!);
    fireEvent.click(screen.getByRole('button', { name: 'Close New Year greeting' }));
    expect(localStorage.getItem(PLAYED_KEY)).toBeNull();
  });

  it('still works when storage is blocked', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('blocked'); });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('blocked'); });
    show(DAY_ONE);
    fireEvent.click(sky()!);
    fireEvent.click(screen.getByRole('button', { name: 'Close New Year greeting' }));
    expect(card()).not.toBeInTheDocument();
  });
});
