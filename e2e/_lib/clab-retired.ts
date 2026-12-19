// C-LAB Geo Desk: wraps Playwright's `test` so named upstream browser tests for
// surfaces this fork removes or switches off are reported as skipped, with the
// reason in the title, instead of being deleted. A rebase onto upstream then
// shows exactly which checks were retired, and why. A key ending in '*'
// retires every title that starts with the rest (for titles built in a loop).
const REASONS = {
  seo: 'upstream SEO/marketing surface removed',
  analytics: 'upstream analytics/telemetry removed (no third-party tracking)',
  pro: 'upstream Pro/checkout/hosted-account surface removed',
  brand: 'upstream World Monitor hosting/brand identity removed',
  switchedOff: 'feed or panel switched off in feature-flags.json',
} as const;

type ReasonKey = keyof typeof REASONS;
type TestFn = ((title: string, ...rest: any[]) => any) & { skip: (title: string, body: () => void) => any };

export function retireUpstreamTests<T extends TestFn>(base: T, retired: Record<string, ReasonKey>): T {
  const reasonFor = (title: string): ReasonKey | undefined => {
    if (retired[title]) return retired[title];
    const prefix = Object.keys(retired).find((key) => key.endsWith('*') && title.startsWith(key.slice(0, -1)));
    return prefix ? retired[prefix] : undefined;
  };
  return new Proxy(base, {
    apply(target, thisArg, args: [string, ...unknown[]]) {
      const key = typeof args[0] === 'string' ? reasonFor(args[0]) : undefined;
      if (!key) return Reflect.apply(target, thisArg, args);
      return target.skip(`${args[0]} [retired, C-LAB Geo Desk: ${REASONS[key]}]`, () => {});
    },
  });
}
