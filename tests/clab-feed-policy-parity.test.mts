// C-LAB Geo Desk: the seeder copy of the publisher policy must agree with the
// TypeScript one the browser and digest use, on every catalog feed.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { it } from 'node:test';
import { isFeedSwitchedOff as tsPolicy } from '../shared/clab-source-policy.ts';
import { isFeedSwitchedOff as seederPolicy } from '../scripts/clab/feed-policy.mjs';

const catalog = JSON.parse(readFileSync(new URL('../scripts/shared/news-catalog.json', import.meta.url), 'utf8')) as {
  feeds: Array<{ name: string; url: string | Record<string, string> }>;
};

it('agrees with shared/clab-source-policy.ts on every catalog feed', () => {
  let off = 0;
  for (const feed of catalog.feeds) {
    const urls = typeof feed.url === 'string' ? [feed.url] : Object.values(feed.url);
    for (const url of urls) {
      const expected = tsPolicy(feed.name, url);
      assert.equal(seederPolicy(feed.name, url), expected, `${feed.name} ${url}`);
      if (expected) off += 1;
    }
  }
  assert.ok(off > 0, 'the catalog should contain switched-off publishers');
});
