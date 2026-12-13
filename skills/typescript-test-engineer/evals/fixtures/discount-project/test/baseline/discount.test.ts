import assert from 'node:assert/strict';
import { it } from 'node:test';
import { discountFor } from '../../src/discount.ts';

it('gives 10% from 100.00', () => {
  assert.equal(discountFor(10_000), 1_000);
});

it('gives nothing below 100.00', () => {
  assert.equal(discountFor(9_999), 0);
});

it('caps the discount', () => {
  assert.equal(discountFor(80_000), 6_000);
});

it('rejects a negative amount', () => {
  assert.throws(() => discountFor(-1), RangeError);
});
