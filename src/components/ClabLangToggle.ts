// Header language switcher: Hebrew (default) <-> English. Other locales stay
// available in Settings -> Language.
import { changeLanguage, getCurrentLanguage } from '@/services/i18n';

export function clabLangToggleHtml(): string {
  const isHe = (getCurrentLanguage() || 'he').startsWith('he');
  const target = isHe ? 'en' : 'he';
  const label = isHe ? 'English' : 'עברית';
  return `<button type="button" class="clab-lang-toggle" id="clabLangToggle" data-lang="${target}" lang="${target}" aria-label="${label}" title="${label}">${isHe ? 'EN' : 'עב'}</button>`;
}

let bound = false;
export function bindClabLangToggle(): void {
  if (bound || typeof document === 'undefined') return;
  bound = true;
  document.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement | null)?.closest?.('#clabLangToggle') as HTMLElement | null;
    if (!btn) return;
    e.preventDefault();
    void changeLanguage(btn.dataset.lang || 'en');
  });
}
