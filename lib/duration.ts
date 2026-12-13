import { useSyncExternalStore } from 'react';

const MONTHS = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');

/** "Aug 2022" as a count of months since year 0. */
export function monthCount(date: string): number {
  const [month, year] = date.split(' ');
  return Number(year) * 12 + MONTHS.indexOf(month);
}

/** The current month as a count of months since year 0. */
export function thisMonth(now: Date = new Date()): number {
  return now.getFullYear() * 12 + now.getMonth();
}

/**
 * Time in a role as "4y 5m", counting both the first and the last month, as LinkedIn does.
 * An open role (no end) runs to `current`; empty when it cannot be worked out.
 */
export function durationLabel(
  start: string,
  end: string | null,
  current: number | null
): string {
  const last = end === null ? current : monthCount(end);
  if (last === null) return '';
  const months = last - monthCount(start) + 1;
  if (months < 1) return '';
  const years = Math.floor(months / 12);
  const rest = months % 12;
  return [years ? `${years}y` : '', rest ? `${rest}m` : '']
    .filter(Boolean)
    .join(' ');
}

const noSubscription = () => () => {};

/**
 * The current month in the reader's browser, and null while the page is rendered ahead of time,
 * so an open role's duration is never frozen at the date the site was built.
 */
export function useThisMonth(): number | null {
  return useSyncExternalStore(noSubscription, thisMonth, () => null);
}
