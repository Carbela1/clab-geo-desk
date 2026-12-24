import type { Panel } from '@/components/Panel';
import type { WidgetPanelId } from '../../shared/widget-panels';

/**
 * How each widget builds its dashboard panel and keeps it fed.
 *
 * `load` is the first data pull; `refresh` (defaults to `load`) runs on the
 * widget timer. Panels that fetch for themselves just call `fetchData`; the
 * two the dashboard feeds from its data loader (heatmap, economic) repeat the
 * same calls here.
 */
export interface WidgetPanelDefinition {
  create: () => Promise<Panel>;
  load: (panel: Panel) => Promise<unknown>;
  /** Panel runs its own timers (live video, debt ticker). */
  selfRefreshing?: boolean;
}

type Fetchable = Panel & { fetchData(): Promise<unknown> };

const fetchSelf = (panel: Panel): Promise<unknown> => (panel as Fetchable).fetchData();

async function loadHeatmap(panel: Panel): Promise<void> {
  const [{ fetchSectors }, { SECTORS }] = await Promise.all([
    import('@/services/market'),
    import('@/config'),
  ]);
  const heatmap = panel as import('@/components/MarketPanel').HeatmapPanel;
  const resp = await fetchSectors() as Awaited<ReturnType<typeof fetchSectors>> & {
    valuations?: Record<string, import('@/components/MarketPanel').SectorValuation>;
    valuationCoverage?: { staleValuationSymbols?: unknown };
  };
  const names = new Map(SECTORS.map((s) => [s.symbol, s.name]));
  const items = resp.sectors.map((s) => ({ symbol: s.symbol, name: names.get(s.symbol) ?? s.name, change: s.change }));
  if (items.length === 0) {
    heatmap.showError();
    return;
  }
  const bars = items
    .filter((s) => Number.isFinite(s.change))
    .map((s) => ({ symbol: s.symbol, name: s.name, change1d: s.change }));
  heatmap.renderHeatmap(items, bars.length ? bars : undefined);
  if (Object.prototype.hasOwnProperty.call(resp, 'valuations')) {
    const stale = resp.valuationCoverage?.staleValuationSymbols;
    heatmap.updateValuations(
      resp.valuations,
      Array.isArray(stale) ? stale.filter((s): s is string => typeof s === 'string') : [],
    );
  }
}

async function loadEconomic(panel: Panel): Promise<void> {
  const economic = panel as import('@/components/EconomicPanel').EconomicPanel;
  const [econ, spending, { EconomicServiceClient }, { getRpcBaseUrl }, { t }] = await Promise.all([
    import('@/services/economic'),
    import('@/services/usa-spending'),
    import('@/services/generated-rpc-clients'),
    import('@/services/rpc-client'),
    import('@/services/i18n'),
  ]);
  economic.setLoading(true);
  const client = new EconomicServiceClient(getRpcBaseUrl(), {
    fetch: (...args: Parameters<typeof fetch>) => globalThis.fetch(...args),
  });
  await Promise.allSettled([
    econ.fetchFredData().then((data) => {
      if (data.length > 0) economic.update(data);
      else economic.setFredError(t('common.upstreamUnavailable'));
    }, () => economic.setFredError(t('common.failedToLoad'))),
    client.getEconomicStress({}).then((resp) => {
      if (!resp.unavailable && Number.isFinite(resp.compositeScore)) economic.updateStress(resp);
    }),
    spending.fetchRecentAwards().then((data) => economic.updateSpending(data)),
    econ.fetchBisData().then((data) => economic.updateBis(data)),
    econ.fetchBlsData().then((data) => { if (data.length > 0) economic.updateBls(data); }),
  ]);
}

async function loadPredictions(panel: Panel): Promise<void> {
  const { fetchPredictionCandidates } = await import('@/services/prediction');
  const { displayed } = await fetchPredictionCandidates();
  (panel as import('@/components/PredictionPanel').PredictionPanel).renderPredictions(displayed);
}

async function loadCrypto(panel: Panel): Promise<void> {
  const { fetchCrypto } = await import('@/services/market');
  (panel as import('@/components/MarketPanel').CryptoPanel).renderCrypto(await fetchCrypto());
}

export const WIDGET_PANELS: Record<WidgetPanelId, WidgetPanelDefinition> = {
  'live-news': {
    create: async () => new (await import('@/components/LiveNewsPanel')).LiveNewsPanel(),
    load: async () => undefined,
    selfRefreshing: true,
  },
  heatmap: {
    create: async () => new (await import('@/components/MarketPanel')).HeatmapPanel(),
    load: loadHeatmap,
  },
  economic: {
    create: async () => new (await import('@/components/EconomicPanel')).EconomicPanel(),
    load: loadEconomic,
  },
  'macro-signals': {
    create: async () => new (await import('@/components/MacroSignalsPanel')).MacroSignalsPanel(),
    load: fetchSelf,
  },
  'fear-greed': {
    create: async () => new (await import('@/components/FearGreedPanel')).FearGreedPanel(),
    load: fetchSelf,
  },
  fsi: {
    create: async () => new (await import('@/components/FSIPanel')).FSIPanel(),
    load: fetchSelf,
  },
  'liquidity-shifts': {
    create: async () => new (await import('@/components/LiquidityShiftsPanel')).LiquidityShiftsPanel(),
    load: fetchSelf,
  },
  stablecoins: {
    create: async () => new (await import('@/components/StablecoinPanel')).StablecoinPanel(),
    load: fetchSelf,
  },
  'national-debt': {
    create: async () => new (await import('@/components/NationalDebtPanel')).NationalDebtPanel(),
    load: (panel) => (panel as import('@/components/NationalDebtPanel').NationalDebtPanel).refresh(),
    selfRefreshing: true,
  },
  polymarket: {
    create: async () => new (await import('@/components/PredictionPanel')).PredictionPanel(),
    load: loadPredictions,
  },
  crypto: {
    create: async () => new (await import('@/components/MarketPanel')).CryptoPanel(),
    load: loadCrypto,
  },
  'cot-positioning': {
    create: async () => new (await import('@/components/CotPositioningPanel')).CotPositioningPanel(),
    load: fetchSelf,
  },
  'yield-curve': {
    create: async () => new (await import('@/components/YieldCurvePanel')).YieldCurvePanel(),
    load: fetchSelf,
  },
  'economic-calendar': {
    create: async () => new (await import('@/components/EconomicCalendarPanel')).EconomicCalendarPanel(),
    load: fetchSelf,
  },
  'material-events': {
    create: async () => new (await import('@/components/MaterialEventsPanel')).MaterialEventsPanel(),
    load: fetchSelf,
  },
  'macro-tiles': {
    create: async () => new (await import('@/components/MacroTilesPanel')).MacroTilesPanel(),
    load: fetchSelf,
  },
};
