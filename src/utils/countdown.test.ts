import test from 'node:test';
import assert from 'node:assert/strict';
import {
  HIJRI_START_MS,
  RAMADAN_TARGET_MS,
  buildShareLinks,
  calculateCountdown,
  calculatePeriodProgress,
  formatPercentage,
  formatTwoDigits,
} from './countdown';

test('calculateCountdown returns exact zeros and isArrived at or after target', () => {
  const atTarget = calculateCountdown(RAMADAN_TARGET_MS);
  assert.equal(atTarget.isArrived, true);
  assert.equal(atTarget.years, 0);
  assert.equal(atTarget.months, 0);
  assert.equal(atTarget.days, 0);
  assert.equal(atTarget.hours, 0);
  assert.equal(atTarget.minutes, 0);
  assert.equal(atTarget.seconds, 0);

  const afterTarget = calculateCountdown(RAMADAN_TARGET_MS + 86_400_000);
  assert.equal(afterTarget.isArrived, true);
  assert.equal(afterTarget.totalRemainingMs, 0);
});

test('calculateCountdown breaks down months, days, hours, minutes, seconds accurately', () => {
  const now = Date.parse('2026-12-19T22:30:45+01:00');
  const result = calculateCountdown(now);
  assert.equal(result.isArrived, false);
  assert.equal(result.years, 0);
  assert.equal(result.months, 1);
  // Dec 19 22:30:45 -> Jan 19 22:30:45 is 1 month
  // Jan 19 -> Feb 8 is 20 days minus 22h30m45s => 19 days, 1 hour, 29 min, 15 sec
  assert.equal(result.days, 19);
  assert.equal(result.hours, 1);
  assert.equal(result.minutes, 29);
  assert.equal(result.seconds, 15);
});

test('calculateCountdown handles durations longer than one year', () => {
  const now = Date.parse('2025-11-08T00:00:00+01:00');
  const result = calculateCountdown(now);
  assert.equal(result.years, 1);
  assert.equal(result.months, 3);
  assert.equal(result.days, 0);
  assert.equal(result.hours, 0);
  assert.equal(result.minutes, 0);
  assert.equal(result.seconds, 0);
});

test('calculatePeriodProgress clamps before start and after arrival', () => {
  const before = calculatePeriodProgress(HIJRI_START_MS - 10_000);
  assert.equal(before.remainingPercent, 100);
  assert.equal(before.elapsedPercent, 0);
  assert.equal(before.isBeforeStart, true);

  const atEnd = calculatePeriodProgress(RAMADAN_TARGET_MS);
  assert.equal(atEnd.remainingPercent, 0);
  assert.equal(atEnd.elapsedPercent, 100);
  assert.equal(atEnd.isArrived, true);
  assert.equal(atEnd.remainingDays, 0);
});

test('calculatePeriodProgress decreases remaining percentage over time', () => {
  const totalDays = Math.round((RAMADAN_TARGET_MS - HIJRI_START_MS) / 86_400_000);
  assert.equal(totalDays, 237);

  const mid = calculatePeriodProgress(HIJRI_START_MS + (RAMADAN_TARGET_MS - HIJRI_START_MS) / 2);
  assert.ok(Math.abs(mid.remainingPercent - 50) < 0.01);
  assert.ok(Math.abs(mid.elapsedPercent - 50) < 0.01);

  const dec19 = calculatePeriodProgress(Date.parse('2026-12-19T00:00:00+01:00'));
  assert.equal(dec19.remainingDays, 51);
  assert.equal(dec19.elapsedDays, 186);
  assert.ok(dec19.remainingPercent > 21 && dec19.remainingPercent < 22);
});

test('formatting helpers pad numbers and format percentages cleanly', () => {
  assert.equal(formatTwoDigits(0), '00');
  assert.equal(formatTwoDigits(7), '07');
  assert.equal(formatTwoDigits(42), '42');
  assert.equal(formatPercentage(21.54), '21.5%');
  assert.equal(formatPercentage(120), '100.0%');
  assert.equal(formatPercentage(-5), '0.0%');
});

test('buildShareLinks safely encodes Arabic text and URL', () => {
  const { whatsappUrl, facebookUrl } = buildShareLinks(
    'https://abu-ubaydah.pages.dev/',
    'مسجد أبو عبيدة بن الجراح - العد التنازلي لرمضان'
  );
  assert.ok(whatsappUrl.startsWith('https://wa.me/?text='));
  assert.ok(whatsappUrl.includes(encodeURIComponent('https://abu-ubaydah.pages.dev/')));
  assert.ok(facebookUrl.startsWith('https://www.facebook.com/sharer/sharer.php?u='));
  assert.ok(facebookUrl.includes(encodeURIComponent('مسجد أبو عبيدة بن الجراح')));
});
