// C-LAB Geo Desk: wraps vitest's `it`/`describe` so named upstream DOM tests
// for surfaces this fork removes or switches off are reported as skipped,
// with the reason in the test name, instead of being deleted. A rebase onto
// upstream then shows exactly which checks were retired, and why.
const REASONS: Record<string, string> = {
  seo: 'upstream SEO/marketing surface removed',
  analytics: 'upstream analytics/telemetry removed (no third-party tracking)',
  pro: 'upstream Pro/checkout/hosted-account surface removed',
  brand: 'upstream World Monitor hosting/brand identity removed',
  switchedOff: 'feed or panel switched off in feature-flags.json',
};

type TestFn = ((name: string, ...rest: any[]) => any) & { skip: (name: string, fn: () => void) => any };

export function retireUpstreamTests<T extends TestFn>(nodeFn: T, retired: Record<string, keyof typeof REASONS>): T {
  // A Proxy keeps every chained helper (it.skipIf, it.concurrent...). An
  // it.each table is retired by its name template, e.g. 'shows the %s state'.
  const label = (name: string, key: keyof typeof REASONS) => `${name} [retired, C-LAB Geo Desk: ${REASONS[key]}]`;
  return new Proxy(nodeFn, {
    get(target, prop, receiver) {
      const value = Reflect.get(target, prop, receiver);
      if (prop !== 'each' || typeof value !== 'function') return value;
      return (...table: unknown[]) => (name: string, ...rest: unknown[]) => {
        const key = retired[name];
        return key ? target.skip(label(name, key), () => {}) : value.apply(target, table)(name, ...rest);
      };
    },
    apply(target, thisArg, args: [string, ...unknown[]]) {
      const key = retired[args[0]];
      if (!key) return Reflect.apply(target, thisArg, args);
      return target.skip(label(args[0], key), () => {});
    },
  });
}
