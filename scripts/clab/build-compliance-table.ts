// Builds DATA_SOURCES_COMPLIANCE.md: one row per news feed and per structured
// data provider, with licence posture, commercial-use reading and default state.
//
//   npx tsx scripts/clab/build-compliance-table.ts          # write the table
//   npx tsx scripts/clab/build-compliance-table.ts --apply  # also switch OFF, in
//        feature-flags.json, every structured host whose terms are non-commercial,
//        "all rights reserved", or a permission granted to the upstream project only
//
// Inputs: scripts/shared/news-catalog.json, shared/source-attribution-manifest.json,
// feature-flags.json. "Default state" is computed with the same code the running
// app uses (shared/clab-source-policy.ts and scripts/clab/source-guard.mjs).
import { readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isFeedSwitchedOff } from '../../shared/clab-source-policy';
// @ts-expect-error plain ESM module without types
import { blockedReason } from './source-guard.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const read = (p: string) => JSON.parse(readFileSync(join(root, p), 'utf8'));
const APPLY = process.argv.includes('--apply');

type Entry = { host: string; provider: string; kind: string; license: string; status: string; references?: { path: string }[] };
type Feed = { name: string; url: string; placements: { edition: string; category: string }[] };

const manifest = read('shared/source-attribution-manifest.json') as { entries: Entry[] };
const catalog = read('scripts/shared/news-catalog.json') as { feeds: Feed[] };
const flagsPath = join(root, 'feature-flags.json');
const flags = JSON.parse(readFileSync(flagsPath, 'utf8'));

const byHost = new Map<string, Entry>();
for (const e of manifest.entries) byHost.set(e.host.toLowerCase(), e);
const lookup = (host: string): Entry | undefined => {
  let h = host.toLowerCase();
  if (byHost.has(h)) return byHost.get(h);
  if (byHost.has(`www.${h}`)) return byHost.get(`www.${h}`);
  while (h.includes('.')) { h = h.slice(h.indexOf('.') + 1); if (byHost.has(h)) return byHost.get(h); }
  return undefined;
};

// ---- commercial-use reading of the licence text --------------------------------
type Yn = 'yes' | 'no' | 'unclear';
const NOT_TRANSFERABLE = /world ?monitor|repository owner|used with permission|direct permission|operator-approved/i;
function commercial(license: string): { v: Yn; why: string } {
  if (NOT_TRANSFERABLE.test(license)) return { v: 'no', why: 'permission granted to the upstream project only' };
  if (/non-?commercial|cc[ -]by-nc|personal use|not for commercial/i.test(license)) return { v: 'no', why: 'non-commercial terms' };
  if (/all rights reserved/i.test(license)) return { v: 'no', why: 'all rights reserved' };
  if (/redistribution restricted/i.test(license)) return { v: 'no', why: 'redistribution restricted' };
  if (/\bcc0\b|public[- ]domain|cc[ -]?by(?![ -]?nc)|creative commons attribution|open government licen[cs]e|\bogl\b|odbl|u\.?s\.? (federal )?government|us government|federal government work|free, full and open|open licen[cs]e|including commercial use|freely use|freely distribute/i.test(license)) {
    return { v: 'yes', why: 'open licence / public data' };
  }
  return { v: 'unclear', why: 'provider terms not reviewed for commercial reuse' };
}

// ---- key required (heuristic: env vars read by the files that call the host) ----
const INTERNAL_ENV = /^(UPSTASH|REDIS|RELAY|WM_|WORLDMONITOR|VITE_|NODE_|LOCAL_API|SENTRY|CLERK|CONVEX|DODO|RESEND|VERCEL|AI_|LLM_|OLLAMA|OPENROUTER|GROQ|ANTHROPIC|OPENAI|TYPESAFE|CLAB)/;
const KEY_ENV = /process\.env\.([A-Z0-9_]+?(?:API_KEY|_KEY|_TOKEN|_PASSWORD|_SECRET|_EMAIL|_USER|_CLIENT_ID))\b/g;
const fileCache = new Map<string, string>();
const KNOWN_KEYS: Record<string, string> = {
  'finnhub.io': 'FINNHUB_API_KEY', 'alphavantage.co': 'ALPHA_VANTAGE_API_KEY', 'api.eia.gov': 'EIA_API_KEY',
  'api.stlouisfed.org': 'FRED_API_KEY', 'firms.modaps.eosdis.nasa.gov': 'NASA_FIRMS_API_KEY',
  'acleddata.com': 'ACLED_EMAIL/ACLED_PASSWORD', 'stream.aisstream.io': 'AISSTREAM_API_KEY',
  'api.cloudflare.com': 'CLOUDFLARE_API_TOKEN', 'api.aviationstack.com': 'AVIATIONSTACK_API',
  'opensky-network.org': 'OpenSky OAuth client', 'ucdpapi.pcr.uu.se': 'UCDP_ACCESS_TOKEN',
};
function keyRequired(e: Entry): string {
  for (const [h, k] of Object.entries(KNOWN_KEYS)) if (e.host === h || e.host.endsWith(`.${h}`)) return `yes (${k})`;
  const refs = (e.references ?? []).map((r) => r.path).filter((p) => !/__tests__|\.test\.|news-catalog|manifest/.test(p));
  if (refs.length === 0 || refs.length > 4) return 'no';
  const found = new Set<string>();
  for (const p of refs) {
    let s = fileCache.get(p);
    if (s === undefined) {
      try { s = statSync(join(root, p)).size < 250_000 ? readFileSync(join(root, p), 'utf8') : ''; } catch { s = ''; }
      fileCache.set(p, s);
    }
    for (const m of s.matchAll(KEY_ENV)) if (!INTERNAL_ENV.test(m[1]!)) found.add(m[1]!);
  }
  return found.size ? `yes (${[...found].slice(0, 2).join(', ')})` : 'no';
}

// ---- rows -------------------------------------------------------------------
const cell = (s: string) => s.replace(/\|/g, '\\|').replace(/\s+/g, ' ').trim();
const short = (s: string, n = 110) => (s.length > n ? `${s.slice(0, n - 1)}…` : s);
const feedHost = (url: string): string => {
  try {
    const u = new URL(url);
    if (u.hostname === 'news.google.com') {
      const m = /site:([a-z0-9.-]+)/i.exec(u.searchParams.get('q') || '');
      if (m) return m[1]!.toLowerCase();
    }
    return u.hostname.toLowerCase();
  } catch { return ''; }
};

type Row = { provider: string; type: string; key: string; posture: string; commercial: Yn; state: 'ON' | 'OFF'; offWhy: string };
const feedRows: Row[] = [];
let otherVariantFeeds = 0;
for (const f of catalog.feeds) {
  const full = f.placements.filter((p) => p.edition === 'full');
  if (full.length === 0) { otherVariantFeeds++; continue; }
  const host = feedHost(f.url);
  const e = lookup(host);
  const license = e?.license ?? 'Publisher terms apply (headline, summary and link-out only)';
  const c = commercial(license);
  const offFlag = isFeedSwitchedOff(f.name, f.url);
  const guard = blockedReason(f.url) as string | null;
  const off = offFlag || !!guard || c.why === 'permission granted to the upstream project only';
  feedRows.push({
    provider: `${f.name} (${host})`,
    type: `News headlines · ${[...new Set(full.map((p) => p.category))].join(', ')}`,
    key: 'no',
    posture: short(license),
    commercial: off && c.v === 'unclear' ? 'no' : (c.v === 'yes' ? 'yes' : c.v),
    state: off ? 'OFF' : 'ON',
    offWhy: off ? (guard ?? 'major commercial publisher (feature-flags.json news)') : '',
  });
}

const apiRows: Row[] = [];
const toBlock: Record<string, string> = {};
for (const e of manifest.entries) {
  if (e.status === 'excluded') continue;
  if (!/structured|operational-status/.test(e.kind)) continue;
  if (/worldmonitor\.app$/.test(e.host)) continue;
  const c = commercial(e.license);
  let guard = blockedReason(`https://${e.host}/`) as string | null;
  if (!guard && c.v === 'no') {
    toBlock[e.host] = `Auto (compliance table): ${c.why}.`;
    guard = APPLY ? `source switched off in feature-flags.json (${e.host})` : `${c.why} (run with --apply to switch off)`;
  }
  apiRows.push({
    provider: `${e.provider === e.host ? e.host : `${e.provider} (${e.host})`}`,
    type: e.kind === 'operational-status' ? 'Service status' : (e.kind === 'feed+structured' ? 'Feed + structured data' : 'Structured data / API'),
    key: keyRequired(e),
    posture: short(e.license),
    commercial: c.v,
    state: guard ? 'OFF' : 'ON',
    offWhy: guard ?? '',
  });
}

if (APPLY && Object.keys(toBlock).length) {
  flags.sources.blockedHosts = { ...flags.sources.blockedHosts, ...toBlock };
  writeFileSync(flagsPath, `${JSON.stringify(flags, null, 2)}\n`);
}

// ---- markdown -----------------------------------------------------------------
const sortRows = (a: Row, b: Row) => (a.state === b.state ? a.provider.localeCompare(b.provider) : a.state === 'OFF' ? -1 : 1);
feedRows.sort(sortRows); apiRows.sort(sortRows);
const count = (rows: Row[], pred: (r: Row) => boolean) => rows.filter(pred).length;
const table = (rows: Row[]) => [
  '| # | Provider | Data type | Key required | Licence / terms posture | Commercial use allowed? | Default state |',
  '|---|---|---|---|---|---|---|',
  ...rows.map((r, i) => `| ${i + 1} | ${cell(r.provider)} | ${cell(r.type)} | ${cell(r.key)} | ${cell(r.posture)} | ${r.commercial} | **${r.state}**${r.offWhy ? ` (${cell(r.offWhy)})` : ''} |`),
].join('\n');

const all = [...feedRows, ...apiRows];
const today = new Date().toISOString().slice(0, 10);
const md = `# Data sources — compliance table

Generated ${today} by \`scripts/clab/build-compliance-table.ts\` from the upstream
source manifest, the news catalog and \`feature-flags.json\`. Do not edit by hand;
change \`feature-flags.json\` and re-run.

**This is an operator's working review, not legal advice.** "Commercial use
allowed?" reads the licence text recorded upstream: **yes** = open licence or
public-sector open data; **no** = non-commercial, all-rights-reserved, restricted,
or a permission granted to the upstream project only; **unclear** = provider
terms not reviewed for commercial reuse. News feeds are ingested as headline,
short summary, timestamp, publisher credit and a link to the original article.
"Key required" for structured sources is detected from the code that calls the
host and may miss keys read elsewhere.

## Summary

| | Rows | ON | OFF | yes | no | unclear |
|---|---|---|---|---|---|---|
| News feeds (shipped \`full\` edition) | ${feedRows.length} | ${count(feedRows, (r) => r.state === 'ON')} | ${count(feedRows, (r) => r.state === 'OFF')} | ${count(feedRows, (r) => r.commercial === 'yes')} | ${count(feedRows, (r) => r.commercial === 'no')} | ${count(feedRows, (r) => r.commercial === 'unclear')} |
| Structured data / APIs / status | ${apiRows.length} | ${count(apiRows, (r) => r.state === 'ON')} | ${count(apiRows, (r) => r.state === 'OFF')} | ${count(apiRows, (r) => r.commercial === 'yes')} | ${count(apiRows, (r) => r.commercial === 'no')} | ${count(apiRows, (r) => r.commercial === 'unclear')} |
| **Total** | **${all.length}** | **${count(all, (r) => r.state === 'ON')}** | **${count(all, (r) => r.state === 'OFF')}** | ${count(all, (r) => r.commercial === 'yes')} | ${count(all, (r) => r.commercial === 'no')} | ${count(all, (r) => r.commercial === 'unclear')} |

${otherVariantFeeds} further feeds belong only to upstream variants this fork does not ship (tech, finance, happy, commodity, energy) and are not listed.

Policy (owner decision, 2026-12-05): sources whose terms are under review stay
**ON**; major commercial publishers, publishers licensed to the upstream project
only, and personal / non-commercial API tiers are **OFF**. Rows are sorted OFF first.

## Switched OFF

### Product features

${Object.entries(flags.product).filter(([k]) => !k.startsWith('_')).map(([k, v]) => `- \`${k}\`: ${v ? 'on' : 'off'}`).join('\n')}

### Panels

${flags.panelsOff.map((p: string) => `- \`${p}\``).join('\n')}

### Structured sources (feature-flags.json \`sources.blockedHosts\`)

${Object.entries({ ...flags.sources.blockedHosts, ...(APPLY ? {} : toBlock) }).map(([h, why]) => `- \`${h}\`: ${why}`).join('\n')}

### News publishers (feature-flags.json \`news.disabledPublisherDomains\`)

${flags.news.disabledPublisherDomains.map((d: string) => `\`${d}\``).join(', ')}

## News feeds

${table(feedRows)}

## Structured data, APIs and status endpoints

${table(apiRows)}
`;
writeFileSync(join(root, 'DATA_SOURCES_COMPLIANCE.md'), md);
console.log(`feeds=${feedRows.length} (OFF ${count(feedRows, (r) => r.state === 'OFF')}), apis=${apiRows.length} (OFF ${count(apiRows, (r) => r.state === 'OFF')}), autoBlock=${Object.keys(toBlock).length}${APPLY ? ' applied' : ''}`);
