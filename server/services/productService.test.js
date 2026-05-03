import assert from 'node:assert/strict';
import test from 'node:test';
import { getProduct, listProducts } from './productService.js';

test('listProducts filters by search and returns pagination metadata', () => {
  const result = listProducts({ search: 'redux', limit: '2' });

  assert.equal(result.items.length, 1);
  assert.equal(result.items[0].id, 'p-2');
  assert.equal(result.meta.total, 1);
});

test('getProduct throws for missing product', () => {
  assert.throws(() => getProduct('missing'), /Product not found/);
});
