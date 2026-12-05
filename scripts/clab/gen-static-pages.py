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

def page(title, eyebrow, h1, lede, extra=''):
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
  </style>
</head>
<body>
  <header><img src="{e(t['logo']['mark'])}" alt=""><a href="/">{e(b['productName'])}</a></header>
  <main>
    <p class="eyebrow">{e(eyebrow)}</p>
    <h1>{e(h1)}</h1>
    <p class="lede">{e(lede)}</p>
    {extra}
  </main>
  <footer class="clab-footer">
    <p>&copy; {year} <a href="{e(b['parentSiteUrl'])}">{e(b['parentSiteName'])}</a> · Built on the open-source <a href="{e(b['upstreamRepoUrl'])}">World Monitor</a> project · AGPL-3.0 · <a href="{e(b['sourceRepoUrl'])}">Source code</a></p>
    <p><span lang="he" dir="rtl">{HE}</span> · <span lang="en">{EN}</span></p>
  </footer>
</body>
</html>
'''

pub = root / 'public'
(pub / '404.html').write_text(page('Page not found', '404 · Not found', 'This page does not exist',
    'The link may be old or mistyped.', '<a class="cta" href="/">Open the dashboard</a>'))
(pub / '500.html').write_text(page('Server error', '500 · Server error', 'Something went wrong on our side',
    'The server hit an unexpected error. It is usually temporary; try again in a moment.',
    '<a class="cta" href="/">Open the dashboard</a>'))
(pub / 'offline.html').write_text(page('Offline', 'Offline', 'You are offline',
    'Live data needs a network connection. Press Retry once you are back online.',
    '<a class="cta" href="/">Retry</a>'))
print('wrote 404.html, 500.html, offline.html')
