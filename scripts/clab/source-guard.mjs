// C-LAB Geo Desk outbound source guard.
//
// Preload with `node --import <path>/source-guard.mjs ...` (the API sidecar,
// the relay and run-seeders.sh do this). It blocks outbound requests to:
//   - any host ending in a suffix from feature-flags.json sources.alwaysBlockedHostSuffixes
//     (worldmonitor.app: no calls to the upstream's hosted services), and
//   - any host listed in feature-flags.json sources.blockedHosts (personal /
//     non-commercial data tiers), including its subdomains,
//   - Google News / publisher feed URLs for publishers listed in news.disabledPublisherDomains.
// A blocked request fails like a network error, so callers fall back to their
// "unavailable" path. Set CLAB_SOURCE_GUARD=off to disable (local debugging only).
import { EventEmitter } from 'node:events';
import { readFileSync } from 'node:fs';
import http from 'node:http';
import https from 'node:https';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

function loadFlags() {
  const here = dirname(fileURLToPath(import.meta.url));
  const candidates = [
    process.env.CLAB_FEATURE_FLAGS,
    join(here, '..', '..', 'feature-flags.json'),
    join(here, '..', 'feature-flags.json'),
    join(here, 'feature-flags.json'),
    join(process.cwd(), 'feature-flags.json'),
  ].filter(Boolean);
  for (const p of candidates) {
    try { return JSON.parse(readFileSync(p, 'utf8')); } catch { /* try next */ }
  }
  return { sources: { blockedHosts: {}, alwaysBlockedHostSuffixes: ['worldmonitor.app'] }, news: { disabledPublisherDomains: [] } };
}

const flags = loadFlags();
const ALWAYS = (flags.sources?.alwaysBlockedHostSuffixes ?? ['worldmonitor.app']).map((s) => s.toLowerCase());
const BLOCKED = Object.keys(flags.sources?.blockedHosts ?? {}).map((s) => s.toLowerCase());
const PUBLISHERS = (flags.news?.disabledPublisherDomains ?? []).map((s) => s.toLowerCase());

const hostMatches = (host, entry) => host === entry || host.endsWith(`.${entry}`);

export function blockedReason(rawUrl) {
  let u;
  try { u = rawUrl instanceof URL ? rawUrl : new URL(String(rawUrl)); } catch { return null; }
  const host = u.hostname.toLowerCase();
  for (const s of ALWAYS) if (hostMatches(host, s)) return `upstream hosted service (${s})`;
  for (const h of BLOCKED) if (hostMatches(host, h)) return `source switched off in feature-flags.json (${h})`;
  for (const d of PUBLISHERS) {
    if (hostMatches(host, d)) return `publisher switched off in feature-flags.json (${d})`;
    if (host === 'news.google.com') {
      const q = decodeURIComponent(u.searchParams.get('q') || '').toLowerCase();
      if (q.includes(`site:${d}`)) return `publisher switched off in feature-flags.json (${d})`;
    }
  }
  return null;
}

const logged = new Set();
function note(url, reason) {
  const key = `${reason}`;
  if (logged.has(key)) return;
  logged.add(key);
  console.warn(`[clab-source-guard] blocked ${String(url).slice(0, 120)}: ${reason}`);
}

if ((process.env.CLAB_SOURCE_GUARD || '').toLowerCase() !== 'off') {
  const nativeFetch = globalThis.fetch;
  if (typeof nativeFetch === 'function') {
    globalThis.fetch = function guardedFetch(input, init) {
      const url = typeof input === 'string' || input instanceof URL ? input : input?.url;
      const reason = url ? blockedReason(url) : null;
      if (reason) {
        note(url, reason);
        return Promise.reject(new TypeError(`fetch blocked by C-LAB source guard: ${reason}`));
      }
      return nativeFetch.call(this, input, init);
    };
  }

  // Behaves like a ClientRequest whose connection failed: emits 'error' async.
  const blockedRequest = (err, autoEnd) => {
    const req = new EventEmitter();
    let fired = false;
    const fail = () => { if (fired) return; fired = true; process.nextTick(() => req.emit('error', err)); };
    Object.assign(req, {
      write: () => true, end: () => { fail(); return req; }, setTimeout: () => req, setHeader: () => {},
      getHeader: () => undefined, removeHeader: () => {}, setNoDelay: () => {}, setSocketKeepAlive: () => {},
      flushHeaders: () => {}, destroy: () => { fail(); return req; }, abort: () => fail(), destroyed: false,
    });
    if (autoEnd) fail();
    return req;
  };

  const wrap = (mod, proto) => {
    for (const name of ['request', 'get']) {
      const orig = mod[name];
      mod[name] = function guardedRequest(...args) {
        let url = null;
        const a0 = args[0];
        if (typeof a0 === 'string' || a0 instanceof URL) url = a0;
        else if (a0 && typeof a0 === 'object') {
          const host = a0.hostname || a0.host;
          if (host) url = `${proto}//${String(host).replace(/:\d+$/, '')}${a0.path || '/'}`;
        }
        const reason = url ? blockedReason(url) : null;
        if (reason) {
          note(url, reason);
          return blockedRequest(new Error(`request blocked by C-LAB source guard: ${reason}`), name === 'get');
        }
        return orig.apply(this, args);
      };
    }
  };
  wrap(http, 'http:');
  wrap(https, 'https:');
}
