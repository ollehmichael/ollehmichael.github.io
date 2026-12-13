import { renderHook } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { durationLabel, monthCount, thisMonth, useThisMonth } from './duration';

describe('durationLabel', () => {
  it('counts both the first and the last month', () => {
    expect(durationLabel('Aug 2016', 'Jun 2018', null)).toBe('1y 11m');
    expect(durationLabel('Aug 2020', 'Dec 2020', null)).toBe('5m');
    expect(durationLabel('Jan 2021', 'Dec 2021', null)).toBe('1y');
    expect(durationLabel('Jun 2020', 'Jun 2020', null)).toBe('1m');
  });

  it('runs an open role to the current month, and shows nothing until it is known', () => {
    const dec2026 = monthCount('Dec 2026');
    expect(durationLabel('Aug 2022', null, dec2026)).toBe('4y 5m');
    expect(durationLabel('Oct 2025', null, dec2026)).toBe('1y 3m');
    expect(durationLabel('Aug 2022', null, null)).toBe('');
  });

  it('shows nothing for an end before the start', () => {
    expect(durationLabel('Aug 2022', 'Jan 2020', null)).toBe('');
  });
});

describe('thisMonth', () => {
  it('counts the given date, and defaults to today', () => {
    expect(thisMonth(new Date(2026, 11, 14))).toBe(monthCount('Dec 2026'));
    expect(thisMonth()).toBe(thisMonth(new Date()));
  });
});

describe('useThisMonth', () => {
  it('reads the current month in the browser', () => {
    const { result, unmount } = renderHook(() => useThisMonth());
    expect(result.current).toBe(thisMonth());
    unmount();
  });

  it('is unknown while the page is rendered ahead of time', () => {
    function Probe() {
      return <span>{String(useThisMonth())}</span>;
    }
    expect(renderToString(<Probe />)).toBe('<span>null</span>');
  });
});
