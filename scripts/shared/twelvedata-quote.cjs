'use strict';
// Twelve Data batch quotes (C-LAB Geo Desk licensed equity source).
//
// Twelve Data's business plans (Venture and up) are licensed for external
// display, unlike the personal-use Finnhub / Alpha Vantage / Yahoo tiers that
// feature-flags.json switches off. Venture covers US listings; non-US prices
// need extra approval from Twelve Data, so callers pass US symbols only.
//
// One /quote request carries up to BATCH_SIZE symbols and costs one credit per
// symbol. Responses are normalised to { price, changePercent, lastTradeAt }.

const ENDPOINT = 'https://api.twelvedata.com/quote';
const BATCH_SIZE = 50;

/** Twelve Data spells class shares with a dot (BRK.B), Yahoo with a dash. */
function toTwelveDataSymbol(symbol) {
  return /^[A-Z]+-[A-Z]$/.test(symbol) ? symbol.replace('-', '.') : symbol;
}

/** US-listed plain tickers only: no ^indices, =F futures or exchange suffixes. */
function isTwelveDataUsSymbol(symbol) {
  return /^[A-Z]{1,5}(-[A-Z])?$/.test(symbol);
}

function parseQuote(row) {
  if (!row || typeof row !== 'object' || row.status === 'error' || row.code) return null;
  const price = Number(row.close);
  if (!Number.isFinite(price) || price <= 0) return null;
  const pct = Number(row.percent_change);
  const ts = Number(row.last_quote_at ?? row.timestamp);
  return {
    price,
    changePercent: Number.isFinite(pct) ? pct : 0,
    lastTradeAt: Number.isFinite(ts) && ts > 0 ? ts : undefined,
  };
}

/**
 * @param {string[]} symbols Yahoo-style symbols (callers filter to US listings)
 * @param {string} apiKey
 * @param {{ fetchImpl?: typeof fetch; timeoutMs?: number; log?: (msg: string) => void }} [opts]
 * @returns {Promise<Map<string, { price: number; changePercent: number; lastTradeAt?: number }>>}
 *   keyed by the caller's original symbol
 */
async function fetchTwelveDataQuotes(symbols, apiKey, opts = {}) {
  const fetchImpl = opts.fetchImpl ?? fetch;
  const timeoutMs = opts.timeoutMs ?? 15_000;
  const log = opts.log ?? ((m) => console.warn(m));
  const out = new Map();
  const wanted = symbols.filter(isTwelveDataUsSymbol);
  if (!apiKey || wanted.length === 0) return out;

  for (let i = 0; i < wanted.length; i += BATCH_SIZE) {
    const batch = wanted.slice(i, i + BATCH_SIZE);
    const tdToOriginal = new Map(batch.map((s) => [toTwelveDataSymbol(s), s]));
    const url = `${ENDPOINT}?symbol=${encodeURIComponent([...tdToOriginal.keys()].join(','))}`;
    let body;
    try {
      const resp = await fetchImpl(url, {
        headers: { Authorization: `apikey ${apiKey}`, Accept: 'application/json' },
        signal: AbortSignal.timeout(timeoutMs),
      });
      if (!resp.ok) {
        log(`  [TwelveData] HTTP ${resp.status} for ${batch.length} symbols`);
        continue;
      }
      body = await resp.json();
    } catch (err) {
      log(`  [TwelveData] request failed: ${err?.message || err}`);
      continue;
    }
    if (!body || typeof body !== 'object') continue;
    if (body.status === 'error') {
      log(`  [TwelveData] ${body.code ?? ''} ${body.message ?? 'error'}`.trimEnd());
      continue;
    }
    // A one-symbol request returns the quote itself; several return a map.
    const rows = tdToOriginal.size === 1 && typeof body.symbol === 'string'
      ? { [body.symbol]: body }
      : body;
    for (const [tdSymbol, original] of tdToOriginal) {
      const q = parseQuote(rows[tdSymbol]);
      if (q) out.set(original, q);
    }
  }
  return out;
}

module.exports = { fetchTwelveDataQuotes, isTwelveDataUsSymbol, toTwelveDataSymbol, TWELVE_DATA_BATCH_SIZE: BATCH_SIZE };
