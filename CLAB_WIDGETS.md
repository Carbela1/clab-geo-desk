# C-LAB Geo Desk widgets for Carbel Invest

Each widget is one Geo Desk panel on its own page, made to sit in an iframe on another site.
Paste the code for a widget into an HTML / Embed block on the page (Wix: Embed code, WordPress: Custom HTML, Webflow: Embed).

Options in the address:

- `lang=he` (Hebrew, right to left) or `lang=en`
- `theme=dark` or `theme=light`

Every widget shows a bottom line with a link to C-LAB Geo Desk, a link to the source code (AGPL-3.0) and "not investment advice". Keep it visible: the AGPL licence requires the source link.

Works after the server runs the build that contains this change (see the pull request).

## חדשות בשידור חי (Live News)

```html
<iframe src="https://geo.clabdesk.com/widget?panel=live-news&lang=he&theme=dark" title="Live News" width="100%" height="520" style="border:0;border-radius:8px" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture; fullscreen"></iframe>
```

## מפת חום סקטוריאלית (Sector Heatmap)

```html
<iframe src="https://geo.clabdesk.com/widget?panel=heatmap&lang=he&theme=dark" title="Sector Heatmap" width="100%" height="520" style="border:0;border-radius:8px" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture; fullscreen"></iframe>
```

## לחץ מאקרו (Macro Stress)

```html
<iframe src="https://geo.clabdesk.com/widget?panel=economic&lang=he&theme=dark" title="Macro Stress" width="100%" height="560" style="border:0;border-radius:8px" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture; fullscreen"></iframe>
```

## תנאי שוק ביטקוין (Bitcoin market conditions)

```html
<iframe src="https://geo.clabdesk.com/widget?panel=macro-signals&lang=he&theme=dark" title="Bitcoin market conditions" width="100%" height="520" style="border:0;border-radius:8px" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture; fullscreen"></iframe>
```

## פחד וחמדנות (Fear & Greed)

```html
<iframe src="https://geo.clabdesk.com/widget?panel=fear-greed&lang=he&theme=dark" title="Fear & Greed" width="100%" height="480" style="border:0;border-radius:8px" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture; fullscreen"></iframe>
```

## מדד לחץ פיננסי (Financial Stress Indicator)

```html
<iframe src="https://geo.clabdesk.com/widget?panel=fsi&lang=he&theme=dark" title="Financial Stress Indicator" width="100%" height="480" style="border:0;border-radius:8px" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture; fullscreen"></iframe>
```

## שינויי נזילות (Liquidity Shifts)

```html
<iframe src="https://geo.clabdesk.com/widget?panel=liquidity-shifts&lang=he&theme=dark" title="Liquidity Shifts" width="100%" height="560" style="border:0;border-radius:8px" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture; fullscreen"></iframe>
```

## מטבעות יציבים (Stablecoins)

```html
<iframe src="https://geo.clabdesk.com/widget?panel=stablecoins&lang=he&theme=dark" title="Stablecoins" width="100%" height="480" style="border:0;border-radius:8px" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture; fullscreen"></iframe>
```

## שעון החוב הלאומי (National Debt Clock)

```html
<iframe src="https://geo.clabdesk.com/widget?panel=national-debt&lang=he&theme=dark" title="National Debt Clock" width="100%" height="560" style="border:0;border-radius:8px" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture; fullscreen"></iframe>
```
