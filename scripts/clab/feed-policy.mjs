// C-LAB Geo Desk: plain-Node copy of shared/clab-source-policy.ts
// (isFeedSwitchedOff) for seeders that cannot import TypeScript.
// tests/clab-feed-policy-parity.test.mts keeps the two in step.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

function loadNewsFlags() {
  const here = dirname(fileURLToPath(import.meta.url));
  const candidates = [
    process.env.CLAB_FEATURE_FLAGS,
    join(here, '..', '..', 'feature-flags.json'),
    join(here, '..', 'feature-flags.json'),
    join(here, 'feature-flags.json'),
    join(process.cwd(), 'feature-flags.json'),
  ].filter(Boolean);
  for (const p of candidates) {
    try { return JSON.parse(readFileSync(p, 'utf8')).news ?? {}; } catch { /* try next */ }
  }
  return {};
}

const news = loadNewsFlags();
const PUBLISHER_DOMAINS = (news.disabledPublisherDomains ?? []).map((d) => d.toLowerCase());
const PUBLISHER_PREFIXES = (news.disabledPublisherNamePrefixes ?? []).map((p) => p.toLowerCase());
const hostMatches = (host, entry) => host === entry || host.endsWith(`.${entry}`);

/** True when a news feed belongs to a publisher switched off in feature-flags.json. */
export function isFeedSwitchedOff(name, url) {
  const lower = (name || '').toLowerCase();
  if (PUBLISHER_PREFIXES.some((p) => lower.startsWith(p))) return true;
  if (!url) return false;
  try {
    const u = new URL(url, 'https://example.invalid');
    const host = u.hostname.toLowerCase();
    if (PUBLISHER_DOMAINS.some((d) => hostMatches(host, d))) return true;
    const inner = u.searchParams.get('url');
    if (inner) return isFeedSwitchedOff('', inner);
    if (host === 'news.google.com') {
      const q = (u.searchParams.get('q') || '').toLowerCase();
      return PUBLISHER_DOMAINS.some((d) => q.includes(`site:${d}`));
    }
  } catch { /* not a URL */ }
  return false;
}
