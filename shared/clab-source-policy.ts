// C-LAB Geo Desk news-publisher policy, shared by the browser bundle and the
// server digest. Source of truth: /feature-flags.json (news section).
import flags from '../feature-flags.json';

const PUBLISHER_DOMAINS = flags.news.disabledPublisherDomains.map((d) => d.toLowerCase());
const PUBLISHER_PREFIXES = flags.news.disabledPublisherNamePrefixes.map((p) => p.toLowerCase());

const hostMatches = (host: string, entry: string) => host === entry || host.endsWith(`.${entry}`);

/** True when a news feed belongs to a publisher switched off in feature-flags.json. */
export function isFeedSwitchedOff(name: string, url: string | undefined): boolean {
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
