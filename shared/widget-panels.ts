/**
 * C-LAB Geo Desk standalone widgets.
 *
 * `/widget?panel=<id>` renders ONE dashboard panel on its own page so another
 * site (Carbel Invest) can place it in an iframe. Only ids listed here render.
 * Ids match the dashboard panel keys in src/config/panels.ts.
 *
 * Kept free of browser imports so the nginx/vercel config test and the browser
 * entry share one list.
 */
export const WIDGET_PANEL_IDS = [
  'live-news',
  'heatmap',
  'economic',
  'macro-signals',
  'fear-greed',
  'fsi',
  'liquidity-shifts',
  'stablecoins',
  'national-debt',
  'polymarket',
  'crypto',
  'cot-positioning',
  'yield-curve',
  'economic-calendar',
  'material-events',
  'macro-tiles',
] as const;

export type WidgetPanelId = (typeof WIDGET_PANEL_IDS)[number];

/** Default refresh for widgets whose panel has no timer of its own. */
export const WIDGET_REFRESH_MS = 5 * 60 * 1000;

export function parseWidgetPanelId(value: string | null | undefined): WidgetPanelId | null {
  const id = (value ?? '').trim().toLowerCase();
  return (WIDGET_PANEL_IDS as readonly string[]).includes(id) ? (id as WidgetPanelId) : null;
}
