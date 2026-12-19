// C-LAB Geo Desk egress guard (browser side).
// Hard rule: the fork never contacts World Monitor's hosted services
// (*.worldmonitor.app: API, checkout, auth, analytics). The server side is
// covered by scripts/clab/source-guard.mjs; this module covers the browser by
// refusing fetch / XHR / WebSocket / EventSource / sendBeacon to those hosts.
// Import it first in every entry point.

// Built from parts on purpose: the build-time rebrand step rewrites every
// literal upstream hostname to geo.clabdesk.com, which turned this list into
// a block on our own origin (no news, markets or map on the live site).
const BLOCKED_SUFFIXES = [['worldmonitor', 'app'].join('.')];

function blockedHost(input: unknown): string | null {
  try {
    const raw = typeof input === 'string' ? input
      : input instanceof URL ? input.href
      : (input as { url?: string } | null)?.url;
    if (!raw) return null;
    const host = new URL(raw, location.href).hostname.toLowerCase();
    return BLOCKED_SUFFIXES.some((s) => host === s || host.endsWith(`.${s}`)) ? host : null;
  } catch {
    return null;
  }
}

function warn(host: string): void {
  console.warn(`[clab-egress-guard] blocked request to ${host}`);
}

declare global {
  interface Window { __clabEgressGuard?: boolean }
}

if (typeof window !== 'undefined' && !window.__clabEgressGuard) {
  window.__clabEgressGuard = true;

  const origFetch = window.fetch.bind(window);
  window.fetch = (input: RequestInfo | URL, init?: RequestInit) => {
    const host = blockedHost(input);
    if (host) { warn(host); return Promise.reject(new TypeError(`Blocked by C-LAB egress guard: ${host}`)); }
    return origFetch(input, init);
  };

  const origOpen = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function (this: XMLHttpRequest, method: string, url: string | URL, ...rest: unknown[]) {
    const host = blockedHost(url);
    if (host) { warn(host); url = 'about:blank'; }
    return (origOpen as (...a: unknown[]) => void).call(this, method, url, ...rest);
  } as typeof XMLHttpRequest.prototype.open;

  if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
    const origBeacon = navigator.sendBeacon.bind(navigator);
    navigator.sendBeacon = (url: string | URL, data?: BodyInit | null) => {
      const host = blockedHost(url);
      if (host) { warn(host); return false; }
      return origBeacon(url, data);
    };
  }

  const wrapCtor = <T extends new (...a: any[]) => object>(Ctor: T | undefined): T | undefined => {
    if (!Ctor) return Ctor;
    const Wrapped = function (this: unknown, url: string | URL, ...rest: unknown[]) {
      const host = blockedHost(url);
      if (host) { warn(host); throw new DOMException(`Blocked by C-LAB egress guard: ${host}`, 'SecurityError'); }
      return new Ctor(url, ...rest);
    } as unknown as T;
    Object.setPrototypeOf(Wrapped, Ctor);
    (Wrapped as unknown as { prototype: unknown }).prototype = Ctor.prototype;
    return Wrapped;
  };
  window.WebSocket = wrapCtor(window.WebSocket)!;
  if (window.EventSource) window.EventSource = wrapCtor(window.EventSource)!;
}

export {};
