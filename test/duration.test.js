import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseDuration } from '../src/duration.js';

test('hours and minutes', () => {
  assert.equal(parseDuration('1h30m'), 5_400_000);
});

test('seconds', () => {
  assert.equal(parseDuration('45s'), 45_000);
});

test('rejects text without a unit', () => {
  assert.throws(() => parseDuration('soon'));
});
