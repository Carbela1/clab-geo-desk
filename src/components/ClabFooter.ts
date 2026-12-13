// Site-wide legal footer for C-LAB Geo Desk.
//  - AGPL-3.0 network clause: every page links to the public source repository.
//  - Upstream attribution (World Monitor, AGPL-3.0) — required, do not remove.
//  - Investment disclaimer, Hebrew + English, always both.
// The footer text is fixed legal wording and is intentionally not translated
// per locale; both disclaimer languages are always shown.
import brand from '../../brand.config.json';
import { setTrustedHtml, trustedHtml } from '../utils/dom-utils';

export const DISCLAIMER_HE = 'המידע לצורכי מידע בלבד ואינו מהווה ייעוץ השקעות או המלצה';
export const DISCLAIMER_EN = 'Information only. Not investment advice or a recommendation.';
export const BELLA_HE = { label: 'ללמוד את הבסיס עם בלה', href: 'https://bella-digitalab.myshopify.com/he/pages/free-calculators' };
export const BELLA_EN = { label: 'Learn the basics with Bella', href: 'https://bella-digitalab.myshopify.com/pages/free-calculators' };

const esc = (v: string) => v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

export function clabFooterHtml(): string {
  const year = new Date().getFullYear();
  return `
        <div class="clab-footer-row clab-footer-attribution">
          <span class="clab-footer-copy">&copy; ${year} <a href="${esc(brand.parentSiteUrl)}" target="_top">${esc(brand.parentSiteName)}</a></span>
          <span class="clab-footer-sep" aria-hidden="true">·</span>
          <span class="clab-footer-agpl">Built on the open-source <a href="${esc(brand.upstreamRepoUrl)}" target="_blank" rel="noopener">World Monitor</a> project · AGPL-3.0 · <a class="clab-source-link" href="${esc(brand.sourceRepoUrl)}" target="_blank" rel="noopener">Source code</a></span>
          <span class="clab-footer-sep" aria-hidden="true">·</span>
          <span class="clab-footer-bella"><a href="${BELLA_HE.href}" target="_top" rel="noopener" lang="he" dir="rtl">${BELLA_HE.label}</a> · <a href="${BELLA_EN.href}" target="_top" rel="noopener" lang="en" dir="ltr">${BELLA_EN.label}</a></span>
        </div>
        <div class="clab-footer-row clab-footer-disclaimer" role="note">
          <span lang="he" dir="rtl">${DISCLAIMER_HE}</span>
          <span class="clab-footer-sep" aria-hidden="true">·</span>
          <span lang="en" dir="ltr">${DISCLAIMER_EN}</span>
        </div>`;
}

/** Mounts the footer on standalone pages that do not render the dashboard layout. */
export function mountClabFooter(target: HTMLElement = document.body): void {
  if (document.querySelector('footer.clab-footer')) return;
  const footer = document.createElement('footer');
  footer.className = 'site-footer clab-footer clab-footer-standalone';
  footer.setAttribute('aria-label', brand.productName);
  setTrustedHtml(footer, trustedHtml(clabFooterHtml(), 'static footer built from brand.config.json at build time'));
  target.appendChild(footer);
}
