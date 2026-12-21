/**
 * C-LAB ad-free Live News: the Bella Digital Lab store hands out one access
 * password to email subscribers. A widget opened with `?key=<password>` plays
 * only the broadcasters' own HLS streams (no YouTube player, so no YouTube
 * pre-roll or mid-roll ads) and hides channels that have no HLS feed.
 *
 * Only the SHA-256 of the password lives in the bundle. To rotate it, change
 * ADFREE_KEY_SHA256 here and update the password in the store's email.
 */
export const ADFREE_KEY_SHA256 = 'e8c17f2b8354e6d5986e5c57c93c474c63673ea9924773513babd9df2edaf8e9';

let adFree = false;

export function isAdFreeMode(): boolean {
  return adFree;
}

async function sha256Hex(text: string): Promise<string> {
  const data = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
}

/** Turns ad-free mode on when `key` matches the configured password. */
export async function enableAdFreeIfKeyValid(key: string | null): Promise<boolean> {
  const candidate = key?.trim() ?? '';
  if (!candidate || !globalThis.crypto?.subtle) return false;
  try {
    adFree = (await sha256Hex(candidate)) === ADFREE_KEY_SHA256;
  } catch {
    adFree = false;
  }
  return adFree;
}

/** The entries that play without a YouTube player: https HLS manifests only. */
export function adFreeEntries(entries: readonly string[]): string[] {
  return entries.filter((entry) => /^https:\/\/.+\.m3u8(\?.*)?$/i.test(entry));
}
