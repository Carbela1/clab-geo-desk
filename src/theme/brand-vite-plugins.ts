// Build-time branding: turns /brand.config.json + src/theme/theme.json into
// HTML placeholders and a CSS file of custom properties. No product name,
// colour or logo path should be hard-coded elsewhere.
import type { Plugin } from 'vite';
import brand from '../../brand.config.json';
import theme from './theme.json';
import { clabFooterHtml } from '../components/ClabFooter';

const esc = (v: string) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export const BRAND_HTML_TOKENS: Record<string, string> = {
  '%BRAND_NAME%': brand.productName,
  '%BRAND_SHORT_NAME%': brand.shortName,
  '%BRAND_TAGLINE%': brand.tagline,
  '%BRAND_DESCRIPTION%': brand.description,
  '%BRAND_URL%': brand.publicUrl,
  '%BRAND_REPO%': brand.sourceRepoUrl,
  '%UPSTREAM_REPO%': brand.upstreamRepoUrl,
  '%THEME_COLOR%': theme.colors.dark.themeColor,
};

export function applyBrandTokens(html: string): string {
  let out = html;
  for (const [token, value] of Object.entries(BRAND_HTML_TOKENS)) out = out.split(token).join(esc(value));
  return out;
}

const STANDALONE_FOOTER = `<style>
.clab-footer-standalone{margin:24px 0 0;padding:8px 12px calc(8px + env(safe-area-inset-bottom,0px));border-top:1px solid rgba(127,127,127,.25);font:11px/1.4 ${theme.fonts.body.replace(/"/g, "'")};color:inherit;opacity:.85}
.clab-footer-standalone .clab-footer-row{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 8px;text-align:center}
.clab-footer-standalone a{color:inherit;text-decoration:underline}
</style>
<footer class="site-footer clab-footer clab-footer-standalone" aria-label="${esc(brand.productName)}">${clabFooterHtml()}</footer>`;

export function brandHtmlPlugin(): Plugin {
  return {
    name: 'clab-brand-html',
    enforce: 'pre',
    transformIndexHtml: {
      order: 'pre',
      handler: (html, ctx) => {
        const out = applyBrandTokens(html);
        // The dashboard (index.html) renders the footer from the app layout.
        // Every other page gets a static, JS-free copy of the legal footer.
        const page = (ctx.filename || ctx.path || '').split(/[\\/]/).pop() || '';
        if (page === 'index.html' || out.includes('class="site-footer clab-footer')) return out;
        return out.replace(/<\/body>/i, `${STANDALONE_FOOTER}\n</body>`);
      },
    },
  };
}

type Palette = typeof theme.colors.dark;
const paletteVars = (p: Palette) => `
  --bg: ${p.bg};
  --bg-secondary: ${p.bgSecondary};
  --surface: ${p.surface};
  --surface-hover: ${p.surfaceHover};
  --border: ${p.border};
  --border-strong: ${p.borderStrong};
  --text: ${p.text};
  --text-secondary: ${p.textSecondary};
  --text-dim: ${p.textDim};
  /* Upstream's --text-faint was tuned for a darker page; these keep AA 4.5:1 on our surfaces and hovers. */
  --text-faint: ${p.textFaint};
  --accent: ${p.accent};
  --input-bg: ${p.inputBg};
  --panel-bg: ${p.panelBg};
  --panel-border: ${p.panelBorder};
  --map-bg: ${p.mapBg};
  --map-grid: ${p.mapGrid};
  --map-country: ${p.mapCountry};
  --map-stroke: ${p.mapStroke};
  /* Carbel signal colours: emerald for "up/ok/active", gold for live marks. Severity scales stay upstream. */
  --green: ${p.signal};
  --green-text: ${p.signalText};
  --semantic-positive: ${p.signal};
  --semantic-positive-text: ${p.signalText};
  --status-live: ${p.live};
  --status-live-text: ${p.signalText};
  --clab-live: ${p.live};
  --clab-signal: ${p.signal};`;

export function buildThemeCss(): string {
  return `/* generated from src/theme/theme.json */
:root {
  --clab-primary: ${theme.colors.brandPrimary};
  --clab-primary-contrast: ${theme.colors.brandPrimaryContrast};
  --clab-secondary: ${theme.colors.brandSecondary};
  --clab-font-body: ${theme.fonts.body};
  --clab-font-mono: ${theme.fonts.mono};
  --clab-font-hebrew: ${theme.fonts.hebrew};
  --clab-radius-sm: ${theme.radius.sm};
  --clab-radius-md: ${theme.radius.md};
  --clab-radius-lg: ${theme.radius.lg};
  --font-mono: var(--clab-font-mono);
  /* Carbel type: Hanken Grotesk for UI text (upstream default is mono), JetBrains Mono for data. */
  --font-body-base: var(--clab-font-body);
  --radius-sm: var(--clab-radius-sm);${paletteVars(theme.colors.dark)}
}
[data-theme="light"] {${paletteVars(theme.colors.light)}
}
html[lang="he"] { --font-body-base: var(--clab-font-hebrew); }
/* Keep the user's "system font" preference working over the brand default. */
[data-font="system"] { --font-body-base: system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; }
`;
}

const VIRTUAL_ID = 'virtual:clab-theme.css';
const RESOLVED_ID = '\0' + VIRTUAL_ID;

export function brandThemePlugin(): Plugin {
  return {
    name: 'clab-brand-theme',
    resolveId: (id) => (id === VIRTUAL_ID ? RESOLVED_ID : null),
    load: (id) => (id === RESOLVED_ID ? buildThemeCss() : null),
  };
}

// Last-resort rewrite of upstream hosted-service URLs left in third-party-style
// code paths (Pro upsell links, docs links, absolute API URLs). Source-level
// references were already replaced; this guarantees the shipped bundle never
// links to or calls *.worldmonitor.app. API URLs become same-origin.
const UPSTREAM_URL_REWRITES: Array<[RegExp, string]> = [
  [/https:\/\/api\.worldmonitor\.app/g, ''],
  [/https:\/\/(?:www\.)?worldmonitor\.app\/api\//g, '/api/'],
  [/https:\/\/(?:www\.)?worldmonitor\.app\/(?:pro|pricing)[^"'`\s)]*/g, '/'],
  [/https:\/\/(?:www\.)?worldmonitor\.app\/(?:docs|blog)[^"'`\s)]*/g, `${brand.upstreamRepoUrl}#readme`],
  [/https:\/\/[a-z0-9-]+\.worldmonitor\.app/g, brand.publicUrl],
  [/https:\/\/(?:www\.)?worldmonitor\.app/g, brand.publicUrl],
  [/mailto:support@worldmonitor\.app[^"'`\s]*/g, brand.parentSiteUrl],
  [/(?:email )?support@worldmonitor\.app/g, 'contact the site operator'],
  // Bare hostnames (allowlists, cookie domains) now name this deployment.
  [/(?:www\.|[a-z0-9-]+\.)?worldmonitor\.app/g, new URL(brand.publicUrl).hostname],
];
export function rewriteUpstreamUrls(code: string): string {
  let out = code;
  for (const [re, to] of UPSTREAM_URL_REWRITES) out = out.replace(re, to);
  return out;
}
export function upstreamUrlRewritePlugin(): Plugin {
  return {
    name: 'clab-upstream-url-rewrite',
    apply: 'build',
    enforce: 'post',
    renderChunk(code) {
      if (!code.includes('worldmonitor.app')) return null;
      return { code: rewriteUpstreamUrls(code), map: null };
    },
    generateBundle(_o, bundle) {
      for (const f of Object.values(bundle)) {
        if (f.type === 'asset' && typeof f.source === 'string' && f.source.includes('worldmonitor.app')) {
          f.source = rewriteUpstreamUrls(f.source);
        }
      }
    },
  };
}
