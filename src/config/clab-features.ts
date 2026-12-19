// C-LAB Geo Desk feature flags for the browser bundle. Source of truth:
// /feature-flags.json (shared with the server, relay and seeders).
import flags from '../../feature-flags.json';

export const CLAB_FLAGS = flags;
export const PRO_UPSELL_ENABLED: boolean = flags.product.proUpsell;
export const PRO_PANELS_ENABLED: boolean = flags.product.proPanels;
export const DESKTOP_DOWNLOAD_ENABLED: boolean = flags.product.desktopDownload;
export const VARIANT_SWITCHER_ENABLED: boolean = flags.product.variantSwitcher;
export const UPSTREAM_ACCOUNTS_ENABLED: boolean = flags.product.upstreamAccounts;

const PANELS_OFF = new Set<string>(flags.panelsOff);

/** True when a panel is switched off by the C-LAB flags (hidden everywhere). */
export function isPanelSwitchedOff(key: string, premium?: string): boolean {
  if (PANELS_OFF.has(key)) return true;
  if (!PRO_PANELS_ENABLED && premium === 'locked') return true;
  return false;
}

export { isFeedSwitchedOff } from '../../shared/clab-source-policy';
