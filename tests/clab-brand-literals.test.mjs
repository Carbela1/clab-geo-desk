// C-LAB Geo Desk: modules that cannot import brand.config.json (middleware
// bundle, plain-node generators) carry the product name as a literal. This
// keeps each literal equal to the brand config, so a rebrand cannot miss one.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const brand = JSON.parse(readFileSync(new URL('../brand.config.json', import.meta.url), 'utf8'));

test('schema-graph-ids carries the brand product name', () => {
  const source = readFileSync(new URL('../src/config/schema-graph-ids.ts', import.meta.url), 'utf8');
  const match = source.match(/const PRODUCT_NAME: string = '([^']+)';/);
  assert.ok(match, 'PRODUCT_NAME literal not found');
  assert.equal(match[1], brand.productName);
});
