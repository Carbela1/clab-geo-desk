/**
 * C-LAB Geo Desk standalone widget: one dashboard panel per page, built for an
 * iframe on another site. `/widget?panel=fear-greed&theme=dark&lang=he`.
 *
 * Uses the dashboard's own panel classes and data endpoints (same origin), so
 * a widget shows exactly what the panel shows on the dashboard.
 */
import './styles/base-layer.css';
import 'virtual:clab-theme.css';
import './theme/clab.css';
import './styles/main.css';
import './styles/widget.css';
import './bootstrap/abort-signal-fallbacks';
import './bootstrap/dom-fallbacks';
// C-LAB: block upstream hosts before any app module can fetch.
import './bootstrap/clab-egress-guard';
import { PRODUCT_NAME, SOURCE_REPO_URL } from '@/config/brand';
import { initI18n, t } from '@/services/i18n';
import { ensureWmSession, installWmSessionFetchInterceptor } from '@/services/wm-session';
import { parseWidgetPanelId, WIDGET_REFRESH_MS } from '../shared/widget-panels';
import { WIDGET_PANELS } from '@/widget/widget-panels';
import { enableAdFreeIfKeyValid } from '@/services/clab-adfree';

function applyThemeParam(params: URLSearchParams): void {
  const theme = params.get('theme') === 'light' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
}

function mountMessage(root: HTMLElement, text: string): void {
  const box = document.createElement('div');
  box.className = 'clab-widget-message';
  box.textContent = text;
  root.replaceChildren(box);
}

function markAdFree(element: HTMLElement): void {
  const title = element.querySelector('.panel-title');
  if (!title) return;
  const badge = document.createElement('span');
  badge.className = 'clab-widget-adfree';
  badge.textContent = document.documentElement.lang.startsWith('he') ? 'ללא פרסומות' : 'AD-FREE';
  badge.title = document.documentElement.lang.startsWith('he')
    ? 'שידורי הערוצים עצמם, בלי נגן YouTube'
    : "Broadcasters' own streams, no YouTube player";
  title.insertAdjacentElement('afterend', badge);
}

function mountAttribution(root: HTMLElement): void {
  const bar = document.createElement('div');
  bar.className = 'clab-widget-attribution';
  const home = document.createElement('a');
  home.href = new URL('/', window.location.origin).toString();
  home.target = '_blank';
  home.rel = 'noopener noreferrer';
  home.textContent = PRODUCT_NAME;
  const source = document.createElement('a');
  source.href = SOURCE_REPO_URL;
  source.target = '_blank';
  source.rel = 'noopener noreferrer';
  source.textContent = 'Source (AGPL-3.0)';
  const disclaimer = document.createElement('span');
  disclaimer.textContent = document.documentElement.lang.startsWith('he')
    ? 'אינו ייעוץ השקעות'
    : 'Not investment advice';
  bar.append(home, ' · ', source, ' · ', disclaimer);
  root.appendChild(bar);
}

async function bootWidget(): Promise<void> {
  const root = document.getElementById('widgetRoot');
  if (!root) return;
  const params = new URLSearchParams(window.location.search);
  applyThemeParam(params);
  await initI18n({ waitForFullTranslation: true });

  const id = parseWidgetPanelId(params.get('panel'));
  if (!id) {
    mountMessage(root, `Unknown ${PRODUCT_NAME} widget "${params.get('panel') ?? ''}".`);
    document.body.dataset.widgetReady = 'error';
    return;
  }

  // Same anonymous session the dashboard uses for its API calls.
  installWmSessionFetchInterceptor();
  void ensureWmSession().catch(() => false);

  // Live News only: a valid subscriber password switches the player to HLS-only, ad-free sources.
  const adFree = id === 'live-news' && await enableAdFreeIfKeyValid(params.get('key'));

  const definition = WIDGET_PANELS[id];
  try {
    const panel = await definition.create();
    const element = panel.getElement();
    element.classList.add('clab-widget-panel');
    if (adFree) markAdFree(element);
    const frame = document.createElement('div');
    frame.className = 'clab-widget-frame';
    frame.appendChild(element);
    root.replaceChildren(frame);
    mountAttribution(root);
    document.title = `${element.querySelector('.panel-title')?.textContent?.trim() || id} | ${PRODUCT_NAME}`;

    const run = (): void => {
      void definition.load(panel).catch((error: unknown) => {
        console.warn(`[widget] ${id} load failed:`, error);
        panel.showError(t('common.failedToLoad'), run);
      });
    };
    run();
    if (!definition.selfRefreshing) {
      const timer = window.setInterval(() => {
        if (document.visibilityState === 'visible') run();
      }, WIDGET_REFRESH_MS);
      window.addEventListener('pagehide', () => window.clearInterval(timer), { once: true });
    }
    document.body.dataset.widgetReady = 'true';
  } catch (error) {
    console.error('[widget] Failed to boot panel:', error);
    mountMessage(root, `${PRODUCT_NAME} widget could not load.`);
    document.body.dataset.widgetReady = 'error';
  }
}

void bootWidget();
