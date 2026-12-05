// C-LAB Geo Desk: wraps node:test `it` so named upstream tests for World
// Monitor SEO/marketing surfaces this fork removed on purpose (JSON-LD product
// graph, sitemaps, pricing/agent markdown, llms briefs, hreflang landings) are
// reported as skipped instead of deleted. A rebase onto upstream then shows
// exactly which guards were retired, and why.
const REASONS = {
  seo: 'C-LAB Geo Desk: upstream SEO/marketing surface removed',
  analytics: 'C-LAB Geo Desk: upstream analytics/telemetry removed (no third-party tracking)',
  pro: 'C-LAB Geo Desk: upstream Pro/checkout/hosted-account surface removed',
  brand: 'C-LAB Geo Desk: upstream World Monitor hosting/brand identity removed',
  switchedOff: 'C-LAB Geo Desk: feed or panel switched off in feature-flags.json',
};

export function retireUpstreamTests(nodeIt, names, reasonKey = 'seo') {
  const REASON = REASONS[reasonKey] ?? reasonKey;
  const retired = new Set(names);
  const it = (name, ...rest) => {
    if (!retired.has(name)) return nodeIt(name, ...rest);
    // Never pass the real body: node:test still runs a skipped describe's body
    // to collect its children, and a retired suite may read removed files.
    return nodeIt(name, { skip: REASON }, () => {});
  };
  it.skip = nodeIt.skip;
  it.todo = nodeIt.todo;
  it.only = nodeIt.only;
  return it;
}
