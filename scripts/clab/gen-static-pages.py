#!/usr/bin/env python3
"""Regenerate public/404.html, 500.html and offline.html from brand.config.json
and src/theme/theme.json. These files are copied verbatim by Vite (no HTML
transform), so branding is baked in here. Re-run after a rebrand:
    python3 scripts/clab/gen-static-pages.py
"""
import html, json, pathlib, datetime
root = pathlib.Path(__file__).resolve().parents[2]
b = json.loads((root / 'brand.config.json').read_text())
t = json.loads((root / 'src/theme/theme.json').read_text())
d = t['colors']['dark']
e = html.escape
HE = 'המידע לצורכי מידע בלבד ואינו מהווה ייעוץ השקעות או המלצה'
EN = 'Information only. Not investment advice or a recommendation.'
year = datetime.date.today().year

def page(title, eyebrow, h1, lede, extra='', he=None):
    # Hebrew first (the site's default language, right-to-left), then English.
    he_block = '' if not he else (
        '<section lang="he" dir="rtl" class="he">\n'
        f'      <p class="eyebrow">{e(he[0])}</p>\n'
        f'      <h1>{e(he[1])}</h1>\n'
        f'      <p class="lede">{e(he[2])}</p>\n'
        f'      {he[3] if len(he) > 3 else ""}\n'
        '    </section>\n    ')
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex">
  <title>{e(title)} — {e(b['productName'])}</title>
  <link rel="icon" href="/favicon.ico">
  <style>
    :root {{ color-scheme: dark; --bg: {d['bg']}; --panel: {d['surface']}; --text: {d['text']}; --muted: {d['textSecondary']}; --line: {d['border']}; --accent: {t['colors']['brandPrimary']}; }}
    * {{ box-sizing: border-box; }}
    body {{ margin: 0; min-height: 100vh; display: flex; flex-direction: column; background: var(--bg); color: var(--text); font-family: {t['fonts']['body']}; line-height: 1.55; }}
    a {{ color: var(--accent); }}
    header, main, footer {{ width: 100%; max-width: 880px; margin: 0 auto; padding: 0 20px; }}
    header {{ padding: 14px 20px; border-bottom: 1px solid var(--line); display: flex; align-items: center; gap: 10px; }}
    header img {{ width: 24px; height: 24px; border-radius: {t['radius']['sm']}; }}
    header a {{ color: var(--text); font-weight: 700; text-decoration: none; }}
    main {{ flex: 1; padding-top: 56px; padding-bottom: 56px; }}
    .eyebrow {{ margin: 0 0 12px; color: var(--accent); text-transform: uppercase; letter-spacing: .08em; font-size: 12px; font-weight: 700; }}
    h1 {{ font-size: clamp(28px, 5vw, 44px); line-height: 1.1; margin: 0 0 16px; }}
    .lede {{ margin: 0; max-width: 620px; color: var(--muted); font-size: 17px; }}
    .cta {{ display: inline-block; margin-top: 28px; padding: 12px 18px; border-radius: {t['radius']['md']}; background: var(--accent); color: {t['colors']['brandPrimaryContrast']}; font-weight: 700; text-decoration: none; }}
    footer {{ border-top: 1px solid var(--line); padding-top: 12px; padding-bottom: 16px; color: var(--muted); font-size: 12px; text-align: center; }}
    footer p {{ margin: 2px 0; }}
    .he {{ margin-bottom: 40px; padding-bottom: 32px; border-bottom: 1px solid var(--line); }}
  </style>
</head>
<body>
  <header><img src="{e(t['logo']['mark'])}" alt=""><a href="/">{e(b['productName'])}</a></header>
  <main>
    {he_block}<section lang="en">
    <p class="eyebrow">{e(eyebrow)}</p>
    <h1>{e(h1)}</h1>
    <p class="lede">{e(lede)}</p>
    {extra}
    </section>
  </main>
  <footer class="clab-footer">
    <p>&copy; {year} <a href="{e(b['parentSiteUrl'])}">{e(b['parentSiteName'])}</a> · Built on the open-source <a href="{e(b['upstreamRepoUrl'])}">World Monitor</a> project · AGPL-3.0 · <a href="{e(b['sourceRepoUrl'])}">Source code</a> · <a href="https://bella-digitalab.myshopify.com/he/pages/free-calculators" rel="noopener" lang="he" dir="rtl">ללמוד את הבסיס עם בלה</a> · <a href="https://bella-digitalab.myshopify.com/pages/free-calculators" rel="noopener" lang="en">Learn the basics with Bella</a></p>
    <p><span lang="he" dir="rtl">{HE}</span> · <span lang="en">{EN}</span></p>
  </footer>
</body>
</html>
'''

pub = root / 'public'
(pub / '404.html').write_text(page('Page not found', '404 · Not found', 'This page does not exist',
    'The link may be old or mistyped.', '<a class="cta" href="/">Open the dashboard</a>',
    he=('404 · לא נמצא', 'הדף הזה לא קיים', 'ייתכן שהקישור ישן או שגוי.', '<a class="cta" href="/">לפתיחת הלוח</a>')))
(pub / '500.html').write_text(page('Server error', '500 · Server error', 'Something went wrong on our side',
    'The server hit an unexpected error. It is usually temporary; try again in a moment.',
    '<a class="cta" href="/">Open the dashboard</a>',
    he=('500 · שגיאת שרת', 'משהו השתבש אצלנו', 'השרת נתקל בשגיאה לא צפויה. בדרך כלל זה זמני, נסו שוב בעוד רגע.', '<a class="cta" href="/">לפתיחת הלוח</a>')))
# Offline strings come from the app locales (shell.offline*), so the page and
# the app say the same thing; tests/offline-locale-contract.test.mjs checks it.
def shell(lang):
    sh = json.loads((root / 'src/locales' / f'{lang}.json').read_text())['shell']
    fill = lambda v: v.replace('{{appName}}', b['productName'])
    return fill(sh['offlineTitle']), fill(sh['offlineMessage']), fill(sh['offlineRetry'])
he_t, he_m, he_r = shell('he')
en_t, en_m, en_r = shell('en')
(pub / 'offline.html').write_text(page('Offline', 'Offline', en_t, en_m,
    f'<a class="cta" href="/">{e(en_r)}</a>',
    he=('לא מקוון', he_t, he_m, f'<a class="cta" href="/">{e(he_r)}</a>')))
print('wrote 404.html, 500.html, offline.html')
