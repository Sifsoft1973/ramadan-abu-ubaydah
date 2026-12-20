import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_THEME_ID,
  THEMES,
  isValidThemeId,
  resolveInitialTheme,
} from './themes';

test('THEMES exposes exactly 5 distinct themes starting with emerald default', () => {
  assert.equal(THEMES.length, 5);
  assert.equal(THEMES[0].id, 'emerald');
  assert.deepEqual(
    THEMES.map((t) => t.id),
    ['emerald', 'midnight', 'lantern', 'dawn', 'daylight']
  );
  const uniqueIds = new Set(THEMES.map((t) => t.id));
  assert.equal(uniqueIds.size, 5);
});

test('isValidThemeId accepts only supported theme identifiers', () => {
  assert.equal(isValidThemeId('emerald'), true);
  assert.equal(isValidThemeId('midnight'), true);
  assert.equal(isValidThemeId('lantern'), true);
  assert.equal(isValidThemeId('dawn'), true);
  assert.equal(isValidThemeId('daylight'), true);
  assert.equal(isValidThemeId('neon'), false);
  assert.equal(isValidThemeId(''), false);
  assert.equal(isValidThemeId(null), false);
  assert.equal(isValidThemeId(undefined), false);
});

test('resolveInitialTheme restores valid saved theme or falls back to emerald', () => {
  assert.equal(resolveInitialTheme('midnight'), 'midnight');
  assert.equal(resolveInitialTheme('daylight'), 'daylight');
  assert.equal(resolveInitialTheme('invalid-theme'), DEFAULT_THEME_ID);
  assert.equal(resolveInitialTheme(null), DEFAULT_THEME_ID);
  assert.equal(resolveInitialTheme(undefined), DEFAULT_THEME_ID);
});
