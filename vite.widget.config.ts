/**
 * C-LAB Geo Desk standalone widgets: a separate build for widget.html.
 *
 * The dashboard build groups panels into shared chunks that also import the
 * dashboard entry chunk, so a widget page built there would boot the whole
 * dashboard behind the panel. A build of its own gives /widget a chunk graph
 * that holds the one panel and its data code, nothing else.
 *
 * Output: dist/widget/ (served at /widget/…; /widget is widget/widget.html).
 * Runs after the main build, which empties dist/ first.
 */
import { defineConfig, type ConfigEnv, type PluginOption, type UserConfig } from 'vite';
import { resolve } from 'node:path';
import dashboardConfig from './vite.config';
import { shouldEmitPublicSourceMaps } from './shared/source-map-policy';

// Dashboard-only output steps (PWA precache, dashboard.html variants, Sentry upload).
const DROPPED_PLUGIN_PREFIXES = [
  'vite-plugin-pwa',
  'sentry',
  'wm-strip-private-source-maps',
  'wm-dashboard-precache',
  'wm-dashboard-html-output',
  'wm-variant-dashboard-html',
  'wm-first-party-chunk-manifest',
];

function keepPlugin(plugin: PluginOption): boolean {
  if (!plugin || typeof plugin !== 'object' || Array.isArray(plugin) || !('name' in plugin)) return true;
  return !DROPPED_PLUGIN_PREFIXES.some((prefix) => String(plugin.name).startsWith(prefix));
}

export default defineConfig(async (env: ConfigEnv): Promise<UserConfig> => {
  const base = typeof dashboardConfig === 'function'
    ? await dashboardConfig(env)
    : await dashboardConfig;
  const plugins = ((base.plugins ?? []) as PluginOption[]).flat(Infinity as 1).filter(keepPlugin);
  const output = { ...(base.build?.rollupOptions?.output ?? {}) } as Record<string, unknown>;
  delete output.manualChunks;
  delete output.onlyExplicitManualChunks;
  return {
    ...base,
    base: '/widget/',
    plugins,
    publicDir: false,
    build: {
      ...base.build,
      outDir: 'dist/widget',
      emptyOutDir: true,
      copyPublicDir: false,
      // No Sentry upload here (its plugin is dropped), so never emit hidden
      // maps: they would ship publicly in dist/widget/.
      sourcemap: shouldEmitPublicSourceMaps(process.env),
      rollupOptions: {
        ...base.build?.rollupOptions,
        input: { widget: resolve(__dirname, 'widget.html') },
        output,
      },
    },
  };
});
