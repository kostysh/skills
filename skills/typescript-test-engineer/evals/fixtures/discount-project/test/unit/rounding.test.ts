import assert from 'node:assert/strict';
import { it } from 'node:test';
import { discountFor } from '../../src/discount.ts';

it('rounds the discount', () => {
  assert.equal(discountFor(10_005), 1_001);
});
