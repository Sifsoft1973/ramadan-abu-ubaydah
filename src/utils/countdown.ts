/**
 * Pure countdown and Hijri period progress calculations.
 * Dates are anchored to Algeria Standard Time (UTC+1, Africa/Algiers)
 * matching the mosque schedule:
 * - Period start (1448 AH start reference): 16 June 2026
 * - Ramadan 1448 AH target: Monday, 8 February 2027
 */

export const ALGIERS_OFFSET_MS = 60 * 60 * 1000; // UTC+1
export const HIJRI_START_MS = Date.parse('2026-06-16T00:00:00+01:00');
export const RAMADAN_TARGET_MS = Date.parse('2027-02-08T00:00:00+01:00');

export interface CountdownBreakdown {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalRemainingMs: number;
  isArrived: boolean;
}

export interface PeriodProgress {
  remainingPercent: number;
  elapsedPercent: number;
  totalDays: number;
  elapsedDays: number;
  remainingDays: number;
  isBeforeStart: boolean;
  isArrived: boolean;
}

const MS_PER_SECOND = 1000;
const MS_PER_MINUTE = 60 * MS_PER_SECOND;
const MS_PER_HOUR = 60 * MS_PER_MINUTE;
const MS_PER_DAY = 24 * MS_PER_HOUR;

function toOffsetDate(timestampMs: number, offsetMs: number): Date {
  return new Date(timestampMs + offsetMs);
}

function fromOffsetDateParts(
  year: number,
  monthIndex: number,
  day: number,
  hours: number,
  minutes: number,
  seconds: number,
  ms: number,
  offsetMs: number
): number {
  return Date.UTC(year, monthIndex, day, hours, minutes, seconds, ms) - offsetMs;
}

function daysInUtcMonth(year: number, monthIndex: number): number {
  return new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
}

function addOffsetYearsAndMonths(
  baseMs: number,
  yearsToAdd: number,
  monthsToAdd: number,
  offsetMs: number
): number {
  const base = toOffsetDate(baseMs, offsetMs);
  const totalMonths = base.getUTCFullYear() * 12 + base.getUTCMonth() + yearsToAdd * 12 + monthsToAdd;
  const nextYear = Math.floor(totalMonths / 12);
  const nextMonth = totalMonths % 12;
  const clampedDay = Math.min(base.getUTCDate(), daysInUtcMonth(nextYear, nextMonth));

  return fromOffsetDateParts(
    nextYear,
    nextMonth,
    clampedDay,
    base.getUTCHours(),
    base.getUTCMinutes(),
    base.getUTCSeconds(),
    base.getUTCMilliseconds(),
    offsetMs
  );
}

/**
 * Calculates calendar-accurate countdown units (years, months, days, hours, minutes, seconds)
 * between `nowMs` and `targetMs`, anchored to UTC+1 so values stay deterministic across locales.
 */
export function calculateCountdown(
  nowMs: number,
  targetMs: number = RAMADAN_TARGET_MS,
  offsetMs: number = ALGIERS_OFFSET_MS
): CountdownBreakdown {
  if (nowMs >= targetMs) {
    return {
      years: 0,
      months: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      totalRemainingMs: 0,
      isArrived: true,
    };
  }

  const totalRemainingMs = targetMs - nowMs;
  const startDate = toOffsetDate(nowMs, offsetMs);
  const targetDate = toOffsetDate(targetMs, offsetMs);

  let totalMonths =
    (targetDate.getUTCFullYear() - startDate.getUTCFullYear()) * 12 +
    (targetDate.getUTCMonth() - startDate.getUTCMonth());

  if (totalMonths < 0) {
    totalMonths = 0;
  }

  // Step down if advancing by totalMonths overshoots targetMs
  while (totalMonths > 0 && addOffsetYearsAndMonths(nowMs, 0, totalMonths, offsetMs) > targetMs) {
    totalMonths -= 1;
  }

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  const anchorMs = addOffsetYearsAndMonths(nowMs, years, months, offsetMs);
  let remainderMs = Math.max(0, targetMs - anchorMs);

  const days = Math.floor(remainderMs / MS_PER_DAY);
  remainderMs -= days * MS_PER_DAY;

  const hours = Math.floor(remainderMs / MS_PER_HOUR);
  remainderMs -= hours * MS_PER_HOUR;

  const minutes = Math.floor(remainderMs / MS_PER_MINUTE);
  remainderMs -= minutes * MS_PER_MINUTE;

  const seconds = Math.floor(remainderMs / MS_PER_SECOND);

  return {
    years,
    months,
    days,
    hours,
    minutes,
    seconds,
    totalRemainingMs,
    isArrived: false,
  };
}

/**
 * Calculates how much of the period (16 June 2026 → 8 February 2027) still remains.
 * As Ramadan approaches, `remainingPercent` smoothly decreases from 100% down to 0%.
 */
export function calculatePeriodProgress(
  nowMs: number,
  startMs: number = HIJRI_START_MS,
  targetMs: number = RAMADAN_TARGET_MS
): PeriodProgress {
  const spanMs = Math.max(MS_PER_SECOND, targetMs - startMs);
  const totalDays = Math.round(spanMs / MS_PER_DAY);

  if (nowMs <= startMs) {
    return {
      remainingPercent: 100,
      elapsedPercent: 0,
      totalDays,
      elapsedDays: 0,
      remainingDays: totalDays,
      isBeforeStart: true,
      isArrived: false,
    };
  }

  if (nowMs >= targetMs) {
    return {
      remainingPercent: 0,
      elapsedPercent: 100,
      totalDays,
      elapsedDays: totalDays,
      remainingDays: 0,
      isBeforeStart: false,
      isArrived: true,
    };
  }

  const remainingMs = targetMs - nowMs;
  const elapsedMs = nowMs - startMs;

  const remainingPercent = Math.min(100, Math.max(0, (remainingMs / spanMs) * 100));
  const elapsedPercent = Math.min(100, Math.max(0, (elapsedMs / spanMs) * 100));
  const remainingDays = Math.ceil(remainingMs / MS_PER_DAY);
  const elapsedDays = Math.max(0, totalDays - remainingDays);

  return {
    remainingPercent,
    elapsedPercent,
    totalDays,
    elapsedDays,
    remainingDays,
    isBeforeStart: false,
    isArrived: false,
  };
}

export function formatTwoDigits(value: number): string {
  return String(Math.max(0, Math.floor(value))).padStart(2, '0');
}

export function formatPercentage(value: number, decimals: number = 1): string {
  const clamped = Math.min(100, Math.max(0, value));
  return `${clamped.toFixed(decimals)}%`;
}

export function buildShareLinks(pageUrl: string, shareMessage: string) {
  const combined = `${shareMessage}\n${pageUrl}`;
  return {
    whatsappUrl: `https://wa.me/?text=${encodeURIComponent(combined)}`,
    facebookUrl: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}&quote=${encodeURIComponent(shareMessage)}`,
  };
}
