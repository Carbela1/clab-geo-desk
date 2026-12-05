// C-LAB Geo Desk: wraps node:test `it` so named upstream tests for World
// Monitor SEO/marketing surfaces this fork removed on purpose (JSON-LD product
// graph, sitemaps, pricing/agent markdown, llms briefs, hreflang landings) are
// reported as skipped instead of deleted. A rebase onto upstream then shows
// exactly which guards were retired, and why.
const REASON = 'C-LAB Geo Desk: upstream SEO/marketing surface removed';

export function retireUpstreamTests(nodeIt, names) {
  const retired = new Set(names);
  const it = (name, ...rest) => {
    if (!retired.has(name)) return nodeIt(name, ...rest);
    const fn = rest.find((arg) => typeof arg === 'function');
    return nodeIt(name, { skip: REASON }, fn ?? (() => {}));
  };
  it.skip = nodeIt.skip;
  it.todo = nodeIt.todo;
  it.only = nodeIt.only;
  return it;
}
