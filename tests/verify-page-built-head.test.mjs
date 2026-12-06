import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { guardBuiltOutput, shouldSkipBuiltOutput } from './_lib/built-output-guard.mjs';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const builtVerify = resolve(repoRoot, 'dist/verify.html');

guardBuiltOutput(builtVerify);

function headTags(html) {
  return {
    title: html.match(/<title>(.*?)<\/title>/)?.[1],
    description: html.match(/<meta name="description" content="(.*?)" \/>/)?.[1],
    canonical: html.match(/<link rel="canonical" href="(.*?)" \/>/)?.[1],
  };
}

describe('built /verify page head', { skip: shouldSkipBuiltOutput(builtVerify) }, () => {
  it('keeps its own title, description and canonical instead of the dashboard brand meta', () => {
    // C-LAB Geo Desk: source HTML carries %BRAND_*% placeholders that the
    // build fills from brand.config.json, so compare after substitution.
    const brand = JSON.parse(readFileSync(resolve(repoRoot, 'brand.config.json'), 'utf8'));
    const raw = readFileSync(resolve(repoRoot, 'verify.html'), 'utf8');
    const source = headTags(raw);
    assert.equal(source.canonical, '%BRAND_URL%/verify');
    const built = headTags(readFileSync(builtVerify, 'utf8'));
    assert.equal(built.canonical, 'https://geo.clabdesk.com/verify');
    assert.equal(built.description, source.description);
    assert.match(built.title, /C-LAB Geo Desk/);
    assert.ok(brand, 'brand.config.json must parse');
  });

  it('keeps built /verify scripts and modulepreloads isolated from dashboard runtime and map chunks (#11764)', () => {
    const builtHtml = readFileSync(builtVerify, 'utf8');
    const refs = [...builtHtml.matchAll(/\b(?:src|href)="([^"]+)"/g)]
      .map((m) => m[1])
      .filter((ref) => ref.includes('/assets/'));
    assert.ok(refs.some((ref) => /\/assets\/verify[-.]/i.test(ref)), 'expected built verify entry asset');
    for (const ref of refs) {
      assert.doesNotMatch(
        ref,
        /dashboard-styles|runtime|deckgl|deck-stack|maplibre|\/App[-.]/i,
        `/verify must stay isolated from dashboard runtime/map chunks, found ${ref}`,
      );
    }
  });
});
