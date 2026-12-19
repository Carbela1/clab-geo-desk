# Data sources — compliance table

Generated 2026-12-05 by `scripts/clab/build-compliance-table.ts` from the upstream
source manifest, the news catalog and `feature-flags.json`. Do not edit by hand;
change `feature-flags.json` and re-run.

**This is an operator's working review, not legal advice.** "Commercial use
allowed?" reads the licence text recorded upstream: **yes** = open licence or
public-sector open data; **no** = non-commercial, all-rights-reserved, restricted,
or a permission granted to the upstream project only; **unclear** = provider
terms not reviewed for commercial reuse. News feeds are ingested as headline,
short summary, timestamp, publisher credit and a link to the original article.
"Key required" for structured sources is detected from the code that calls the
host and may miss keys read elsewhere.

## Summary

| | Rows | ON | OFF | yes | no | unclear |
|---|---|---|---|---|---|---|
| News feeds (shipped `full` edition) | 1005 | 864 | 141 | 2 | 141 | 862 |
| Structured data / APIs / status | 443 | 408 | 35 | 69 | 23 | 351 |
| **Total** | **1448** | **1272** | **176** | 71 | 164 | 1213 |

349 further feeds belong only to upstream variants this fork does not ship (tech, finance, happy, commodity, energy) and are not listed.

Policy (owner decision, 2026-12-05): sources whose terms are under review stay
**ON**; major commercial publishers, publishers licensed to the upstream project
only, and personal / non-commercial API tiers are **OFF**. Rows are sorted OFF first.

## Switched OFF

### Product features

- `proUpsell`: off
- `proPanels`: off
- `desktopDownload`: off
- `variantSwitcher`: off
- `upstreamAccounts`: off
- `analytics`: off

### Panels

- `latest-brief`
- `stock-analysis`
- `stock-backtest`
- `daily-market-brief`
- `chat-analyst`
- `global-procurement`
- `trade-policy`
- `live-webcams`
- `windy-webcams`

### Structured sources (feature-flags.json `sources.blockedHosts`)

- `opensky-network.org`: OpenSky: free data for research and non-commercial use only
- `finnhub.io`: Finnhub free tier: personal use
- `alphavantage.co`: Alpha Vantage free key: commercial use needs a premium plan
- `aviationstack.com`: AviationStack free plan: non-commercial
- `acleddata.com`: ACLED: commercial use needs a licence
- `query1.finance.yahoo.com`: Yahoo Finance: personal, non-commercial use
- `query2.finance.yahoo.com`: Yahoo Finance: personal, non-commercial use
- `fc.yahoo.com`: Yahoo Finance: personal, non-commercial use
- `finance.yahoo.com`: Yahoo Finance: personal, non-commercial use
- `windy.com`: Windy webcams free tier: non-commercial
- `travelpayouts.com`: Travelpayouts: commercial use and redistribution require review
- `511.alberta.ca`: Alberta 511: non-commercial / educational reproduction only
- `sipri.org`: SIPRI: non-commercial use only without prior authorisation
- `bgs.ac.uk`: BGS mineral statistics: redistribution restricted
- `api.alternative.me`: Alternative.me Fear & Greed: redistribution requires review
- `api.cammesa.com`: Upstream manifest marks the data "All rights reserved".
- `evn.com.vn`: Upstream manifest marks the data "All rights reserved".
- `iccc.gov.pg`: Upstream manifest marks the data "All rights reserved".
- `www.niggrid.org`: Upstream manifest marks the data "All rights reserved".
- `ammancity.gov.jo`: Auto (compliance table): all rights reserved.
- `api.airplanes.live`: Auto (compliance table): non-commercial terms.
- `api.imd.gov.in`: Auto (compliance table): permission granted to the upstream project only.
- `fccc.gov.fj`: Auto (compliance table): all rights reserved.
- `gtaupdate.com`: Auto (compliance table): permission granted to the upstream project only.
- `hormuz.data-tracking.net`: Auto (compliance table): permission granted to the upstream project only.
- `mausam.imd.gov.in`: Auto (compliance table): permission granted to the upstream project only.
- `open-meteo.caseyjhand.com`: Auto (compliance table): non-commercial terms.
- `opendata.adsb.fi`: Auto (compliance table): non-commercial terms.
- `transparency.ems.rs`: Auto (compliance table): permission granted to the upstream project only.
- `www.frontex.europa.eu`: Auto (compliance table): permission granted to the upstream project only.
- `www.mepso.com.mk`: Auto (compliance table): permission granted to the upstream project only.
- `www.migracion.gob.pa`: Auto (compliance table): permission granted to the upstream project only.
- `www.nosbih.ba`: Auto (compliance table): permission granted to the upstream project only.
- `www.toronto.ca`: Auto (compliance table): permission granted to the upstream project only.

### News publishers (feature-flags.json `news.disabledPublisherDomains`)

`reuters.com`, `bloomberg.com`, `cnbc.com`, `ft.com`, `nikkei.com`, `asia.nikkei.com`, `wsj.com`, `dowjones.io`, `marketwatch.com`, `barrons.com`, `apnews.com`, `afp.com`, `nytimes.com`, `washingtonpost.com`, `economist.com`, `businessinsider.com`, `finance.yahoo.com`, `seekingalpha.com`, `investing.com`, `fortune.com`, `forbes.com`, `theinformation.com`, `spglobal.com`, `binance.com`, `chainwire.org`, `coinbase.com`, `businesswire.com`, `interfax.com`, `interfax.ru`, `jin10.com`, `foxbusiness.com`, `timesofindia.indiatimes.com`, `globenewswire.com`, `handelsblatt.com`, `prnewswire.com`, `telegraph.co.uk`, `welt.de`, `wired.com`

## News feeds

| # | Provider | Data type | Key required | Licence / terms posture | Commercial use allowed? | Default state |
|---|---|---|---|---|---|---|
| 1 | AP — Bahrain (apnews.com) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (apnews.com)) |
| 2 | AP — Comoros (apnews.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (apnews.com)) |
| 3 | AP — Denmark (apnews.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (apnews.com)) |
| 4 | AP — Dominica (apnews.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (apnews.com)) |
| 5 | AP — El Salvador (apnews.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (apnews.com)) |
| 6 | AP — Equatorial Guinea (apnews.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (apnews.com)) |
| 7 | AP — Eritrea (apnews.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (apnews.com)) |
| 8 | AP — Eswatini (apnews.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (apnews.com)) |
| 9 | AP — Guinea-Bissau (apnews.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (apnews.com)) |
| 10 | AP — Kiribati (apnews.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (apnews.com)) |
| 11 | AP — Liechtenstein (apnews.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (apnews.com)) |
| 12 | AP — Marshall Islands (apnews.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (apnews.com)) |
| 13 | AP — Micronesia (apnews.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (apnews.com)) |
| 14 | AP — Montenegro (apnews.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (apnews.com)) |
| 15 | AP — Myanmar (Burma) (apnews.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (apnews.com)) |
| 16 | AP — Nauru (apnews.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (apnews.com)) |
| 17 | AP — North Macedonia (apnews.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (apnews.com)) |
| 18 | AP — Palau (apnews.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (apnews.com)) |
| 19 | AP — Panama (apnews.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (apnews.com)) |
| 20 | AP — Paraguay (apnews.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (apnews.com)) |
| 21 | AP — Seychelles (apnews.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (apnews.com)) |
| 22 | AP — St. Kitts & Nevis (apnews.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (apnews.com)) |
| 23 | AP — St. Vincent & Grenadines (apnews.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (apnews.com)) |
| 24 | AP — Suriname (apnews.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (apnews.com)) |
| 25 | AP — Tonga (apnews.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (apnews.com)) |
| 26 | AP — Trinidad & Tobago (apnews.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (apnews.com)) |
| 27 | AP — Tuvalu (apnews.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (apnews.com)) |
| 28 | AP — Vanuatu (apnews.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (apnews.com)) |
| 29 | AP — Vatican City (apnews.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (apnews.com)) |
| 30 | AP — Zambia (apnews.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (apnews.com)) |
| 31 | AP Mexico (apnews.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (apnews.com)) |
| 32 | AP News (apnews.com) | News headlines · politics | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (apnews.com)) |
| 33 | Binance Announcements (binance.com) | News headlines · finance | no | Licensed publisher content; redistribution governed by the World Monitor agreement | no | **OFF** (publisher switched off in feature-flags.json (binance.com)) |
| 34 | Business Insider (www.businessinsider.com) | News headlines · finance | no | Licensed publisher content; redistribution governed by the World Monitor agreement | no | **OFF** (publisher switched off in feature-flags.json (businessinsider.com)) |
| 35 | Business Wire (feed.businesswire.com) | News headlines · finance | no | Licensed publisher content; redistribution governed by the World Monitor agreement | no | **OFF** (publisher switched off in feature-flags.json (businesswire.com)) |
| 36 | Chainwire (chainwire.org) | News headlines · finance | no | Licensed publisher content; redistribution governed by the World Monitor agreement | no | **OFF** (publisher switched off in feature-flags.json (chainwire.org)) |
| 37 | CNBC (www.cnbc.com) | News headlines · finance | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (cnbc.com)) |
| 38 | Coinbase Blog (coinbase.com) | News headlines · finance | no | Licensed publisher content; redistribution governed by the World Monitor agreement | no | **OFF** (publisher switched off in feature-flags.json (coinbase.com)) |
| 39 | Financial Times (www.ft.com) | News headlines · finance | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (ft.com)) |
| 40 | Fox Business (moxie.foxbusiness.com) | News headlines · finance | no | Licensed publisher content; redistribution governed by the World Monitor agreement | no | **OFF** (publisher switched off in feature-flags.json (foxbusiness.com)) |
| 41 | GlobeNewswire (www.globenewswire.com) | News headlines · finance | no | Licensed publisher content; redistribution governed by the World Monitor agreement | no | **OFF** (publisher switched off in feature-flags.json (globenewswire.com)) |
| 42 | Handelsblatt (www.handelsblatt.com) | News headlines · europe | no | Licensed publisher content; redistribution governed by the World Monitor agreement | no | **OFF** (publisher switched off in feature-flags.json (handelsblatt.com)) |
| 43 | Interfax EN (interfax.com) | News headlines · europe | no | Licensed publisher content; redistribution governed by the World Monitor agreement | no | **OFF** (publisher switched off in feature-flags.json (interfax.com)) |
| 44 | Interfax RU (www.interfax.ru) | News headlines · europe | no | Licensed publisher content; redistribution governed by the World Monitor agreement | no | **OFF** (publisher switched off in feature-flags.json (interfax.ru)) |
| 45 | Jin10 (jin10.com) | News headlines · finance | no | Licensed publisher content; redistribution governed by the World Monitor agreement | no | **OFF** (publisher switched off in feature-flags.json (jin10.com)) |
| 46 | MarketWatch (feeds.content.dowjones.io) | News headlines · finance | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (dowjones.io)) |
| 47 | MIIT (China) (api.worldmonitor.app) | News headlines · asia | no | Excluded: World Monitor own service/control plane | no | **OFF** (upstream hosted service (worldmonitor.app)) |
| 48 | New York Times World (rss.nytimes.com) | News headlines · politics | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | no | **OFF** (publisher switched off in feature-flags.json (nytimes.com)) |
| 49 | Nikkei Asia (asia.nikkei.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (asia.nikkei.com)) |
| 50 | PR Newswire (www.prnewswire.com) | News headlines · finance | no | Licensed publisher content; redistribution governed by the World Monitor agreement | no | **OFF** (publisher switched off in feature-flags.json (prnewswire.com)) |
| 51 | Reuters — Algeria (reuters.com) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 52 | Reuters — Andorra (reuters.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 53 | Reuters — Angola (reuters.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 54 | Reuters — Bahrain (reuters.com) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 55 | Reuters — Benin (reuters.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 56 | Reuters — Bhutan (reuters.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 57 | Reuters — Bolivia (reuters.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 58 | Reuters — Botswana (reuters.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 59 | Reuters — Brunei (reuters.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 60 | Reuters — Bulgaria (reuters.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 61 | Reuters — Burkina Faso (reuters.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 62 | Reuters — Burundi (reuters.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 63 | Reuters — Cameroon (reuters.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 64 | Reuters — Central African Republic (reuters.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 65 | Reuters — Chad (reuters.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 66 | Reuters — Comoros (reuters.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 67 | Reuters — Congo - Brazzaville (reuters.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 68 | Reuters — Congo - Kinshasa (reuters.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 69 | Reuters — Costa Rica (reuters.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 70 | Reuters — Cuba (reuters.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 71 | Reuters — Denmark (reuters.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 72 | Reuters — Djibouti (reuters.com) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 73 | Reuters — Dominica (reuters.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 74 | Reuters — Dominican Republic (reuters.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 75 | Reuters — Equatorial Guinea (reuters.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 76 | Reuters — Eritrea (reuters.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 77 | Reuters — Estonia (reuters.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 78 | Reuters — Grenada (reuters.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 79 | Reuters — Guatemala (reuters.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 80 | Reuters — Guinea (reuters.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 81 | Reuters — Guinea-Bissau (reuters.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 82 | Reuters — Guyana (reuters.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 83 | Reuters — Honduras (reuters.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 84 | Reuters — Iceland (reuters.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 85 | Reuters — Jordan (reuters.com) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 86 | Reuters — Kiribati (reuters.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 87 | Reuters — Kuwait (reuters.com) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 88 | Reuters — Laos (reuters.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 89 | Reuters — Lesotho (reuters.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 90 | Reuters — Liberia (reuters.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 91 | Reuters — Libya (reuters.com) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 92 | Reuters — Maldives (reuters.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 93 | Reuters — Mali (reuters.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 94 | Reuters — Marshall Islands (reuters.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 95 | Reuters — Mauritania (reuters.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 96 | Reuters — Mauritius (reuters.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 97 | Reuters — Mexico (reuters.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 98 | Reuters — Monaco (reuters.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 99 | Reuters — Montenegro (reuters.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 100 | Reuters — Myanmar (Burma) (reuters.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 101 | Reuters — Namibia (reuters.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 102 | Reuters — Nauru (reuters.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 103 | Reuters — North Korea (reuters.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 104 | Reuters — Palau (reuters.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 105 | Reuters — Palestinian Territories (reuters.com) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 106 | Reuters — Panama (reuters.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 107 | Reuters — Papua New Guinea (reuters.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 108 | Reuters — Paraguay (reuters.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 109 | Reuters — Portugal (reuters.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 110 | Reuters — Rwanda (reuters.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 111 | Reuters — Samoa (reuters.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 112 | Reuters — Saudi Arabia (reuters.com) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 113 | Reuters — Seychelles (reuters.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 114 | Reuters — Sierra Leone (reuters.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 115 | Reuters — St. Kitts & Nevis (reuters.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 116 | Reuters — Sudan (reuters.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 117 | Reuters — Timor-Leste (reuters.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 118 | Reuters — Togo (reuters.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 119 | Reuters — Tonga (reuters.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 120 | Reuters — Tuvalu (reuters.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 121 | Reuters — United Arab Emirates (reuters.com) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 122 | Reuters — Vatican City (reuters.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 123 | Reuters — Yemen (reuters.com) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 124 | Reuters — Zambia (reuters.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 125 | Reuters — Zimbabwe (reuters.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 126 | Reuters Asia (reuters.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 127 | Reuters Business (reuters.com) | News headlines · finance | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 128 | Reuters Energy (reuters.com) | News headlines · energy | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 129 | Reuters India (reuters.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 130 | Reuters LatAm (reuters.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 131 | Reuters Science (reuters.com) | News headlines · science | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 132 | Reuters US (reuters.com) | News headlines · us | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 133 | Reuters World (reuters.com) | News headlines · politics | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (reuters.com)) |
| 134 | Telegraph (www.telegraph.co.uk) | News headlines · europe | no | Licensed publisher content; redistribution governed by the World Monitor agreement | no | **OFF** (publisher switched off in feature-flags.json (telegraph.co.uk)) |
| 135 | The Economist (economist.com) | News headlines · politics | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | no | **OFF** (publisher switched off in feature-flags.json (economist.com)) |
| 136 | Times of India (timesofindia.indiatimes.com) | News headlines · asia | no | Licensed publisher content; redistribution governed by the World Monitor agreement | no | **OFF** (publisher switched off in feature-flags.json (timesofindia.indiatimes.com)) |
| 137 | Wall Street Journal (feeds.content.dowjones.io) | News headlines · us | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (publisher switched off in feature-flags.json (dowjones.io)) |
| 138 | Washington Post World (feeds.washingtonpost.com) | News headlines · politics | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | no | **OFF** (publisher switched off in feature-flags.json (washingtonpost.com)) |
| 139 | Welt (www.welt.de) | News headlines · europe | no | Licensed publisher content; redistribution governed by the World Monitor agreement | no | **OFF** (publisher switched off in feature-flags.json (welt.de)) |
| 140 | Wired (www.wired.com) | News headlines · tech | no | Licensed publisher content; redistribution governed by the World Monitor agreement | no | **OFF** (publisher switched off in feature-flags.json (wired.com)) |
| 141 | Yahoo Finance (finance.yahoo.com) | News headlines · finance | no | Provider terms for this feed publisher; verify before redistribution | no | **OFF** (source switched off in feature-flags.json (finance.yahoo.com)) |
| 142 | +972 Magazine (www.972mag.com) | News headlines · middleeast | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 143 | 14ymedio (www.14ymedio.com) | News headlines · latam | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 144 | 15min.lt (www.15min.lt) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 145 | 24.hu (24.hu) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 146 | 24.kg (24.kg) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 147 | 2424.mg (2424.mg) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 148 | 24ur.com (www.24ur.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 149 | 444.hu (444.hu) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 150 | A Nação (www.anacao.cv) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 151 | Aaj Tak (www.aajtak.in) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 152 | ABC News (feeds.abcnews.com) | News headlines · us | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 153 | ABC News Albania (abcnews.al) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 154 | ABC News Australia (www.abc.net.au) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 155 | ABS TV Radio Antigua & Barbuda (abstvradio.com) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 156 | ABS-CBN News (abs-cbn.com) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 157 | Actualite.cd (actualite.cd) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 158 | ActuNiger (actuniger.com) | News headlines · africa | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 159 | Addis Fortune (addisfortune.news) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 160 | Addis Standard (addisstandard.com) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 161 | Africa News (news.google.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 162 | Africanews (www.africanews.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 163 | Aftenposten (www.aftenposten.no) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 164 | Agence de Presse Senegalaise (APS) (aps.sn) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 165 | Agence Ivoirienne de Presse (AIP) (www.aip.ci) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 166 | Agência Brasil (agenciabrasil.ebc.com.br) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 167 | Agência de Notícias da Guiné (ANG) (ang.gw) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 168 | Agriculture (news.google.com) | News headlines · commodities | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 169 | AHORAEG Guinea Ecuatorial (ahoraeg.com) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 170 | Ahram Online (english.ahram.org.eg) | News headlines · middleeast | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 171 | AI News (news.google.com) | News headlines · ai | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 172 | Aïr Info (airinfoagadez.com) | News headlines · africa | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 173 | Akipress (akipress.com) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 174 | Aktuality.sk (www.aktuality.sk) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 175 | Al Arabiya (english.alarabiya.net) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 176 | Al Jazeera — Micronesia (aljazeera.com) | News headlines · asia | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 177 | Al Jazeera (www.aljazeera.com) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 178 | Al Mada Newspaper (almadapaper.net) | News headlines · middleeast | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 179 | Al Wasat (alwasat.ly) | News headlines · middleeast | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 180 | Al-Ayam (الأيام) (alayyam.info) | News headlines · middleeast | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 181 | Al-Jumhuriya (aljumhuriya.net) | News headlines · middleeast | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 182 | Al-Quds Newspaper (alquds.com) | News headlines · middleeast | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 183 | Al-Roya (alroya.om) | News headlines · middleeast | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 184 | Al-Sumaria (www.alsumaria.tv) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 185 | Alakhbar (www.alakhbar.info) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 186 | Algérie Presse Service (aps.dz) | News headlines · middleeast | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 187 | Alwihda Info (www.alwihdainfo.com) | News headlines · africa | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 188 | Amandala (amandala.com.bz) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 189 | Amar Ujala (www.amarujala.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 190 | Ammon News (ammonnews.net) | News headlines · middleeast | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 191 | AMNA (amna.gr) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 192 | Amu TV (amu.tv) | News headlines · asia | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 193 | Annahar (annahar.com) | News headlines · middleeast | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 194 | ANSA (www.ansa.it) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 195 | ANTARA News (www.antaranews.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 196 | Antigua News Room (antiguanewsroom.com) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 197 | Antigua Observer (antiguaobserver.com) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 198 | Antigua.news (antigua.news) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 199 | Arab News (www.arabnews.com) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 200 | Arab Times Kuwait (arabtimesonline.com) | News headlines · middleeast | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 201 | Arctic Today (arctictoday.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 202 | Äripäev (www.aripaev.ee) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 203 | Armenpress (armenpress.am) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 204 | Ars Technica (feeds.arstechnica.com) | News headlines · tech | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 205 | ArXiv AI (export.arxiv.org) | News headlines · ai | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 206 | Asahi Shimbun (www.asahi.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 207 | Asharq Business (asharqbusiness.com) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 208 | Asharq News (asharq.com) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 209 | Asia News (asianews.it) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 210 | Asia-Plus (asiaplus.news) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 211 | Atlantic Council (www.atlanticcouncil.org) | News headlines · thinktanks | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 212 | ATV (www.atv.hu) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 213 | Avesta (avesta.tj) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 214 | Awate.com (awate.com) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 215 | Awoko (awokonewspaper.sl) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 216 | Axios (api.axios.com) | News headlines · us | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 217 | AyiboPost (ayibopost.com) | News headlines · latam | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 218 | Azadliq Radiosu (RFE/RL - Azerbaijan) (www.azadliq.org) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 219 | Azertag (azertag.az) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 220 | Bahrain Mirror (bahrainmirror.com) | News headlines · middleeast | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 221 | Balkan Insight (balkaninsight.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 222 | Bangkok Post (bangkokpost.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 223 | Barbados Today (barbadostoday.bb) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 224 | BBC — Angola (bbc.com) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 225 | BBC — Barbados (bbc.com) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 226 | BBC — Central African Republic (bbc.com) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 227 | BBC — Comoros (bbc.com) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 228 | BBC — Côte d’Ivoire (bbc.com) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 229 | BBC — El Salvador (bbc.com) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 230 | BBC — Equatorial Guinea (bbc.com) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 231 | BBC — Eswatini (bbc.com) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 232 | BBC — Kiribati (bbc.com) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 233 | BBC — Laos (bbc.com) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 234 | BBC — Liechtenstein (bbc.com) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 235 | BBC — Micronesia (bbc.com) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 236 | BBC — Nauru (bbc.com) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 237 | BBC — Tonga (bbc.com) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 238 | BBC — Tuvalu (bbc.com) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 239 | BBC — Vanuatu (bbc.com) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 240 | BBC — Vatican City (bbc.com) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 241 | BBC Africa (feeds.bbci.co.uk) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 242 | BBC Afrique (www.bbc.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 243 | BBC Asia (feeds.bbci.co.uk) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 244 | BBC Hindi (feeds.bbci.co.uk) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 245 | BBC Korean (bbc.com) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 246 | BBC Latin America (feeds.bbci.co.uk) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 247 | BBC Middle East (feeds.bbci.co.uk) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 248 | BBC Mundo (www.bbc.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 249 | BBC News (feeds.bbci.co.uk) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 250 | BBC News Brasil (feeds.bbci.co.uk) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 251 | BBC Northern Ireland (feeds.bbci.co.uk) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 252 | BBC Persian (feeds.bbci.co.uk) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 253 | BBC Russian (feeds.bbci.co.uk) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 254 | BBC Science (feeds.bbci.co.uk) | News headlines · science | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 255 | BBC Turkce (feeds.bbci.co.uk) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 256 | BBC UK (feeds.bbci.co.uk) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 257 | BBC World (feeds.bbci.co.uk) | News headlines · politics | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 258 | bdnews24 (bdnews24.com) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 259 | Belsat TV (belsat.eu) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 260 | Bernama (bernama.com) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 261 | Bhutan Broadcasting Service (www.bbs.bt) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 262 | Bihus.Info (bihus.info) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 263 | Bild (www.bild.de) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 264 | BioBioChile (feeds.feedburner.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 265 | BirGün (www.birgun.net) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 266 | Bondia (www.bondia.ad) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 267 | Borneo Bulletin (borneobulletin.com.bn) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 268 | Brasil Paralelo (www.brasilparalelo.com.br) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 269 | Brazil Reports (brazilreports.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 270 | Brecha (brecha.com.uy) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 271 | Brookings (brookings.edu) | News headlines · thinktanks | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 272 | Burkina24 (burkina24.com) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 273 | Business Recorder (brecorder.com) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 274 | Caixin Global (caixinglobal.com) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 275 | Calgary Herald (calgaryherald.com) | News headlines · us | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 276 | CamboJA News (www.camboja.net) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 277 | Caracas Chronicles (www.caracaschronicles.com) | News headlines · latam | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 278 | Caribbean Broadcasting Corporation (CBC) (www.cbc.bb) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 279 | Carnegie (carnegieendowment.org) | News headlines · thinktanks | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 280 | Carta de Moçambique (cartamz.com) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 281 | Catholic Radio Network (catholicradionetwork.org) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 282 | CBC News (www.cbc.ca) | News headlines · us | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 283 | CBS News (www.cbsnews.com) | News headlines · us | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 284 | CDC (cdc.gov) | News headlines · gov | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 285 | Channel 4 News (www.channel4.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 286 | Channel 5 Belize (www.greaterbelize.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 287 | Channels TV (www.channelstv.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 288 | Chosun Ilbo (www.chosun.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 289 | Chronicles of Turkmenistan (www.hronikatm.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 290 | Ciperchile (www.ciperchile.cl) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 291 | CISA (www.cisa.gov) | News headlines · gov | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 292 | Citi Newsroom (www.citinewsroom.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 293 | Citizen TV (citizen.digital) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 294 | Civil.ge (civil.ge) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 295 | CivilNet (civilnet.am) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 296 | Clarín (www.clarin.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 297 | Club of Mozambique (clubofmozambique.com) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 298 | CNA (www.channelnewsasia.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 299 | CNC3 (www.cnc3.co.tt) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 300 | CNN Chile (www.cnnchile.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 301 | CNN Greece (www.cnn.gr) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 302 | CNN World (www.cnn.com) | News headlines · politics | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 303 | Commodity Trading (news.google.com) | News headlines · commodities | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 304 | Confidencial (confidencial.digital) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 305 | CongoPage (congopage.com) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 306 | Connection Ivoirienne (connectionivoirienne.net) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 307 | Corbeau News Centrafrique (corbeaunews-centrafrique.org) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 308 | Corriere della Sera (corriere.it) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 309 | Courrier international (www.courrierinternational.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 310 | CP24 (www.cp24.com) | News headlines · us | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 311 | CrisisWatch (www.crisisgroup.org) | News headlines · crisis | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 312 | Criterio.hn (criterio.hn) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 313 | CRTV (Cameroon Radio Television) (crtv.cm) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 314 | CSIS (www.csis.org) | News headlines · thinktanks | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 315 | ČT24 (ct24.ceskatelevize.cz) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 316 | CTV News (www.ctvnews.ca) | News headlines · us | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 317 | Cumhuriyet (www.cumhuriyet.com.tr) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 318 | Cyprus Mail (cyprus-mail.com) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 319 | Cyprus News Agency (cna.org.cy) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 320 | Dabanga Sudan (www.dabangasudan.org) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 321 | Dagens Nyheter (www.dn.se) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 322 | Dagsavisen (www.dagsavisen.no) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 323 | Daily Maverick (www.dailymaverick.co.za) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 324 | Daily Mirror Sri Lanka (dailymirror.lk) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 325 | Daily Nation (nation.africa) | News headlines · africa | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 326 | Daily News (dailynews.co.tz) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 327 | Daily News Egypt (www.dailynewsegypt.com) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 328 | Daily NK (www.dailynk.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 329 | Daily Sabah (www.dailysabah.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 330 | Daily Trust (dailytrust.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 331 | Danas (www.danas.rs) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 332 | Dawn (www.dawn.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 333 | DBS TV St Lucia (dbstvstlucia.com) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 334 | De Standaard (standaard.be) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 335 | De Telegraaf (telegraaf.nl) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 336 | de Volkskrant (www.volkskrant.nl) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 337 | De Ware Tijd (dwtonline.com) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 338 | De West (dagbladdewest.com) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 339 | Delfi Latvia (delfi.lv) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 340 | DELFI Lithuania (delfi.lt) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 341 | Delo (www.delo.si) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 342 | Demerara Waves Online News (demerarawaves.com) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 343 | Denník N (dennikn.sk) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 344 | Der Spiegel (www.spiegel.de) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 345 | Der Standard (www.derstandard.at) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 346 | Deutschlandfunk (www.deutschlandfunk.de) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 347 | Dhaka Tribune (www.dhakatribune.com) | News headlines · asia | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 348 | Dhauru (dhauru.com) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 349 | DHS (dhs.gov) | News headlines · gov | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 350 | Diari d'Andorra (www.diariandorra.ad) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 351 | Diario Co Latino (www.diariocolatino.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 352 | Diario de Cuba (diariodecuba.com) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 353 | Diario Libre (www.diariolibre.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 354 | Die Presse (www.diepresse.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 355 | Die Zeit (newsfeed.zeit.de) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 356 | Diena (www.diena.lv) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 357 | Digi24 (www.digi24.ro) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 358 | Divergentes (www.divergentes.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 359 | Dnevnik (www.dnevnik.bg) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 360 | Doha News (dohanews.co) | News headlines · middleeast | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 361 | DOJ (justice.gov) | News headlines · gov | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 362 | Dominica News Online (dominicanewsonline.com) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 363 | DR Nyheder (www.dr.dk) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 364 | DW Brasil (rss.dw.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 365 | DW News (rss.dw.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 366 | DW Turkish (rss.dw.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 367 | EconomyNext (economynext.com) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 368 | Edmonton Journal (edmontonjournal.com) | News headlines · us | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 369 | Efecto Cocuyo (efectococuyo.com) | News headlines · latam | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 370 | Egypt Independent (www.egyptindependent.com) | News headlines · middleeast | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 371 | El Comercio (www.elcomercio.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 372 | El Comercio Peru (elcomercio.pe) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 373 | El Deber (eldeber.com.bo) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 374 | El Día (eldia.com.do) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 375 | El Espectador (www.elespectador.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 376 | El Faro (elfaro.net) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 377 | El Khabar (www.elkhabar.com) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 378 | El Mundo (e00-elmundo.uecdn.es) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 379 | El País (feeds.elpais.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 380 | El País Uruguay (elpais.com.uy) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 381 | El Periòdic d'Andorra (elperiodic.ad) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 382 | El Pitazo (elpitazo.net) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 383 | El Tiempo (www.eltiempo.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 384 | El Universo (www.eluniverso.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 385 | elDiario.es (www.eldiario.es) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 386 | Emonews (emonewsdm.com) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 387 | EMTV Online (emtv.com.pg) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 388 | Enab Baladi English (english.enabbaladi.net) | News headlines · middleeast | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 389 | Entekhab.ir (www.entekhab.ir) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 390 | ERR News (news.err.ee) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 391 | ERT (ert.gr) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 392 | Estadão Internacional (www.estadao.com.br) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 393 | Estadão Política (www.estadao.com.br) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 394 | Ethiopia Insight (www.ethiopia-insight.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 395 | Etilaat Roz (www.etilaatroz.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 396 | Eurasianet (eurasianet.org) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 397 | EuroNews (www.euronews.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 398 | Euroradio (euroradio.fm) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 399 | EVN Report (evnreport.com) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 400 | Evrensel (www.evrensel.net) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 401 | Expreso (www.expreso.ec) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 402 | Express Tribune (tribune.com.pk) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 403 | Expresso (rss.impresa.pt) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 404 | Expresso das Ilhas (expressodasilhas.cv) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 405 | Eye Radio (www.eyeradio.org) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 406 | Eyewitness News (ewnews.com) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 407 | Falter (www.falter.at) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 408 | Fars News (farsnews.ir) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 409 | FBC News (www.fbcnews.com.fj) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 410 | Federal Reserve (www.federalreserve.gov) | News headlines · gov | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 411 | FEMA (fema.gov) | News headlines · gov | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 412 | Fiji Sun (fijisun.com.fj) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 413 | Fiji Times (www.fijitimes.com.fj) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 414 | Financial Post (financialpost.com) | News headlines · us | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 415 | Focus Taiwan (focustaiwan.tw) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 416 | Folha de S.Paulo (feeds.folha.uol.com.br) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 417 | Folha Mundo (feeds.folha.uol.com.br) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 418 | Foreign Affairs (www.foreignaffairs.com) | News headlines · thinktanks | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 419 | Foreign Policy (foreignpolicy.com) | News headlines · thinktanks | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 420 | Foroyaa (foroyaa.net) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 421 | Fox News (moxie.foxnews.com) | News headlines · us | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 422 | FPRI (fpri.org) | News headlines · thinktanks | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 423 | France 24 (www.france24.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 424 | France 24 Africa (www.france24.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 425 | France 24 Asia Pacific (www.france24.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 426 | France 24 Français (www.france24.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 427 | France 24 LatAm (www.france24.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 428 | Franceinfo (www.franceinfo.fr) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 429 | FrontPage Africa (frontpageafricaonline.com) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 430 | g1 (g1.globo.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 431 | g1 Mundo (g1.globo.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 432 | G1 Política (g1.globo.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 433 | G4Media (www.g4media.ro) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 434 | Gabon Actu (gabonactu.com) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 435 | Gabonews (gabonews.com) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 436 | Gabonreview (www.gabonreview.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 437 | Garowe Online (garoweonline.com) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 438 | Gazeta Wyborcza (wyborcza.pl) | News headlines · europe | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 439 | Gazeta.uz (www.gazeta.uz) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 440 | Geo News (geo.tv) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 441 | Ghana Business News (www.ghanabusinessnews.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 442 | Giornale.sm (giornalesm.com) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 443 | Global News (globalnews.ca) | News headlines · us | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 444 | Globe and Mail (www.theglobeandmail.com) | News headlines · us | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 445 | GMA News (data.gmanews.tv) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 446 | GoGo Mongolia (gogo.mn) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 447 | Gold & Metals (news.google.com) | News headlines · commodities | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 448 | Goobjoog News (goobjoog.com) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 449 | Graphic Online (graphic.com.gh) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 450 | Grenada Broadcasting Network (GBN) (gbn.gd) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 451 | GroundUp (groundup.org.za) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 452 | Guardian — Angola (theguardian.com) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 453 | Guardian — Barbados (theguardian.com) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 454 | Guardian — Bolivia (theguardian.com) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 455 | Guardian — Kiribati (theguardian.com) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 456 | Guardian — Laos (theguardian.com) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 457 | Guardian — Liechtenstein (theguardian.com) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 458 | Guardian — Marshall Islands (theguardian.com) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 459 | Guardian — Micronesia (theguardian.com) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 460 | Guardian — Nauru (theguardian.com) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 461 | Guardian — Palau (theguardian.com) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 462 | Guardian — Paraguay (theguardian.com) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 463 | Guardian — Tuvalu (theguardian.com) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 464 | Guardian Africa (www.theguardian.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 465 | Guardian Americas (www.theguardian.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 466 | Guardian Australia (www.theguardian.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 467 | Guardian Brazil (www.theguardian.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 468 | Guardian Caribbean (www.theguardian.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 469 | Guardian ME (www.theguardian.com) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 470 | Guardian Pacific (www.theguardian.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 471 | Guardian Science (www.theguardian.com) | News headlines · science | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 472 | Guardian UK (www.theguardian.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 473 | Guardian World (www.theguardian.com) | News headlines · politics | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 474 | Guinee7.com (www.guinee7.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 475 | Guineematin.com (guineematin.com) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 476 | Guinéenews.org (guineenews.org) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 477 | Gulf Daily News (gdnonline.com) | News headlines · middleeast | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 478 | Gulf News (gulfnews.com) | News headlines · middleeast | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 479 | Gulf Times (www.gulf-times.com) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 480 | Haaretz (www.haaretz.com) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 481 | Habari Za Comores (www.habarizacomores.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 482 | Hacker News (hnrss.org) | News headlines · tech | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 483 | HaitiLibre English (www.haitilibre.com) | News headlines · latam | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 484 | Hankyoreh (hani.co.kr) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 485 | Havana Times (havanatimes.org) | News headlines · latam | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 486 | Helsingin Sanomat (www.hs.fi) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 487 | Hespress (www.hespress.com) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 488 | Hetq (hetq.am) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 489 | Hiiraan Online (hiiraan.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 490 | Híradó (hirado.hu) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 491 | Hospodářské noviny (hn.cz) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 492 | HotNews (www.hotnews.ro) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 493 | Hoy (hoy.com.do) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 494 | Hromadske (hromadske.ua) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 495 | Hromadske EN (hromadske.ua) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 496 | Hufvudstadsbladet (www.hbl.fi) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 497 | Hurriyet (www.hurriyet.com.tr) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 498 | HVG (hvg.hu) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 499 | IAEA (www.iaea.org) | News headlines · crisis | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 500 | Iceland Review (www.icelandreview.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 501 | IciLome (icilome.com) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 502 | IDL-Reporteros (www.idl-reporteros.pe) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 503 | iefimerida (www.iefimerida.gr) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 504 | Il Post (www.ilpost.it) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 505 | in.gr (www.in.gr) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 506 | Index.hr (www.index.hr) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 507 | Index.hu (index.hu) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 508 | India News Network (news.google.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 509 | Indian Express (indianexpress.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 510 | Infobae Americas (www.infobae.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 511 | Informburo.kz (informburo.kz) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 512 | Inforpress (inforpress.cv) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 513 | Inkyfada (inkyfada.com) | News headlines · middleeast | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 514 | Insajder (insajder.net) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 515 | InSight Crime (insightcrime.org) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 516 | iPolitics (www.ipolitics.ca) | News headlines · us | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 517 | Ir (ir.lv) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 518 | Iran International (www.iranintl.com) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 519 | Irish Independent (www.independent.ie) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 520 | IRNA (en.irna.ir) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 521 | Irrawaddy (www.irrawaddy.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 522 | Island Sun (theislandsun.com.sb) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 523 | Island Times (Palau) (islandtimes.org) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 524 | Islands Business (islandsbusiness.com) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 525 | ISW (understandingwar.org) | News headlines · thinktanks | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 526 | ITV Tanzania (www.itv.co.tz) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 527 | Iwacu (www.iwacu-burundi.org) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 528 | iWitness News (www.iwnsvg.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 529 | Jakarta Post (www.thejakartapost.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 530 | Jamaica Information Service (JIS) (jis.gov.jm) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 531 | Jamaica Observer (www.jamaicaobserver.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 532 | Jamestown (jamestown.org) | News headlines · thinktanks | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 533 | JAMnews (jam-news.net) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 534 | Japan Times (www.japantimes.co.jp) | News headlines · asia | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 535 | Japan Today (japantoday.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 536 | Japan Wire by Kyodo News (english.kyodonews.net) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 537 | Jerusalem Post (www.jpost.com) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 538 | Jeune Afrique (www.jeuneafrique.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 539 | Jordan News (www.jordannews.jo) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 540 | Jornal Tropical (www.jornaltropical.st) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 541 | Journal de Brazza (www.journaldebrazza.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 542 | Journal du Mali (journaldumali.com) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 543 | Jutarnji list (www.jutarnji.hr) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 544 | Jyllands-Posten (newsletter-proxy.aws.jyllands-posten.dk) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 545 | Kaieteur News (kaieteurnewsonline.com) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 546 | Kallxo (kallxo.com) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 547 | Kathimerini (www.kathimerini.gr) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 548 | Khaleej Times (www.khaleejtimes.com) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 549 | Khaosod English (khaosodenglish.com) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 550 | Kiripost (kiripost.com) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 551 | Klix.ba (www.klix.ba) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 552 | Kloop.kg (kloop.kg) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 553 | Koha (koha.net) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 554 | Kompas (kompas.com) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 555 | Korea Times (feed.koreatimes.co.kr) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 556 | Kosovo 2.0 (kosovotwopointzero.com) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 557 | KRIK (www.krik.rs) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 558 | KT Press (www.ktpress.rw) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 559 | Kuensel (kuenselonline.com) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 560 | Kun.uz (kun.uz) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 561 | Kuwait News Agency (kuna.net.kw) | News headlines · middleeast | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 562 | Kuwait Times (kuwaittimes.com) | News headlines · middleeast | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 563 | Kyiv Independent (kyivindependent.com) | News headlines · europe | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 564 | L'Express (www.lexpress.fr) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 565 | L'Express de Madagascar (www.lexpress.mg) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 566 | L'Express Mauritius (lexpress.mu) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 567 | L'Orient Today (lorientlejour.com) | News headlines · middleeast | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 568 | L'Union (union.sonapresse.com) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 569 | La Diaria (ladiaria.com.uy) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 570 | La Hora (lahora.gt) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 571 | La Nación (www.nacion.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 572 | La Nación Argentina (www.lanacion.com.ar) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 573 | La Nación Paraguay (lanacion.com.py) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 574 | La Nation (www.lanation.dj) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 575 | La Nouvelle Tribune (lanouvelletribune.info) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 576 | La Prensa (www.prensa.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 577 | La Prensa Honduras (laprensa.hn) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 578 | La Prensa Nicaragua (laprensani.com) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 579 | La Presse (www.lapresse.ca) | News headlines · us | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 580 | La Presse de Tunisie (www.lapresse.tn) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 581 | La República Colombia (www.larepublica.co) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 582 | La República Peru (larepublica.pe) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 583 | La Silla Vacía (www.lasillavacia.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 584 | La Tercera (www.latercera.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 585 | La Voix de Djibouti (lavoixdedjibouti.info) | News headlines · middleeast | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 586 | Laotian Times (laotiantimes.com) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 587 | Latin America (news.google.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 588 | Layoffs News (news.google.com) | News headlines · layoffs | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 589 | Layoffs.fyi (news.google.com) | News headlines · layoffs | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 590 | Le Calame (lecalame.info) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 591 | Le Défi Media Group (defimedia.info) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 592 | Le Desk (ledesk.ma) | News headlines · middleeast | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 593 | Le Devoir (www.ledevoir.com) | News headlines · us | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 594 | Le Figaro (www.lefigaro.fr) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 595 | Le Jour (lejour.cm) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 596 | Le Mauricien (www.lemauricien.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 597 | Le Monde (www.lemonde.fr) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 598 | Le Monde à la une (www.lemonde.fr) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 599 | Le Monde International (www.lemonde.fr) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 600 | Le Nouvel Obs (www.nouvelobs.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 601 | Le Nouvelliste (lenouvelliste.com) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 602 | Le Pays Tchad (www.lepaystchad.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 603 | Le Potentiel (lepotentiel.cd) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 604 | Le Quotidien (lequotidien.sn) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 605 | Le Quotidien Luxembourg (lequotidien.lu) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 606 | Le Sahel (www.lesahel.org) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 607 | Le Soir (lesoir.be) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 608 | Le Soleil (lesoleil.sn) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 609 | Le Temps (www.letemps.ch) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 610 | leFaso.net (lefaso.net) | News headlines · africa | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 611 | Les Dépêches de Brazzaville (adiac-congo.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 612 | Lesotho Times (lestimes.com) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 613 | Liberal GR (liberal.gr) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 614 | Libération (www.liberation.fr) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 615 | Liberian Observer (liberianobserver.com) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 616 | Libertas.sm (www.libertas.sm) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 617 | Libya Herald (libyaherald.com) | News headlines · middleeast | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 618 | Liechtensteiner Vaterland (vaterland.li) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 619 | Linfodrome (www.linfodrome.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 620 | Los Tiempos (lostiempos.com) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 621 | Love FM (lovefm.com) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 622 | LRT English (www.lrt.lt) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 623 | LSM English (eng.lsm.lv) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 624 | Lusaka Times (lusakatimes.com) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 625 | Luxemburger Wort (www.wort.lu) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 626 | Maclean's (macleans.ca) | News headlines · us | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 627 | Mada Masr (madamasr.com) | News headlines · middleeast | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 628 | Madagascar-Tribune.com (www.madagascar-tribune.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 629 | Mail & Guardian (mg.co.za) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 630 | Makfax (makfax.com.mk) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 631 | Malagen (malagen.org) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 632 | Malawi Nyasa Times (www.nyasatimes.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 633 | Malawi24 (malawi24.com) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 634 | Malay Mail (www.malaymail.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 635 | Malaysiakini (www.malaysiakini.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 636 | Maldives Independent (maldivesindependent.com) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 637 | MaltaToday (maltatoday.com.mt) | News headlines · middleeast | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 638 | Matangi Tonga (matangitonga.to) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 639 | Matichon (www.matichon.co.th) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 640 | Matin Libre (matinlibre.com) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 641 | Mediapool.bg (www.mediapool.bg) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 642 | Meduza (meduza.io) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 643 | Mehr News (en.mehrnews.com) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 644 | MercoPress (en.mercopress.com) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 645 | Meta.mk (meta.mk) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 646 | Mexico News Daily (mexiconewsdaily.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 647 | Mexico Security (news.google.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 648 | Meydan TV (www.meydan.tv) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 649 | Middle East Eye (middleeasteye.net) | News headlines · middleeast | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 650 | Midi Madagasikara (midi-madagasikara.mg) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 651 | Mining & Resources (news.google.com) | News headlines · energy | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 652 | MIT Tech Review (www.technologyreview.com) | News headlines · tech | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 653 | MIT Tech Review (www.technologyreview.com) | News headlines · ai | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 654 | Mmegi (mmegi.bw) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 655 | MOFCOM (China) (mofcom.gov.cn) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 656 | Moldova 1 (moldova1.md) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 657 | Monaco Life (monacolife.net) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 658 | Monaco Tribune (monaco-tribune.com) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 659 | Monaco-Matin (www.nicematin.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 660 | Montreal Gazette (montrealgazette.com) | News headlines · us | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 661 | Montsame (montsame.mn) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 662 | Morocco World News (www.moroccoworldnews.com) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 663 | Mosaique FM (www.mosaiquefm.net) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 664 | Moscow Times (www.themoscowtimes.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 665 | Mothership (mothership.sg) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 666 | Muscat Daily (www.muscatdaily.com) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 667 | Myanmar Now (www.myanmar-now.org) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 668 | MyJoyOnline (www.myjoyonline.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 669 | N1 Bosna i Hercegovina (n1info.ba) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 670 | N1 Croatia (n1info.hr) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 671 | N1 Info (n1info.rs) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 672 | N1 Slovenia (n1info.si) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 673 | Naftemporiki (www.naftemporiki.gr) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 674 | Naharnet Lebanon (www.naharnet.com) | News headlines · middleeast | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 675 | Namibia Economist (economist.com.na) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 676 | Nasha Niva (nashaniva.com) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 677 | National Post (nationalpost.com) | News headlines · us | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 678 | Nature News (www.nature.com) | News headlines · science | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 679 | Nawaat (nawaat.org) | News headlines · middleeast | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 680 | NBC News (feeds.nbcnews.com) | News headlines · us | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 681 | NBC Radio (www.nbcsvg.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 682 | NDTV (feeds.feedburner.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 683 | NDTV India (feeds.feedburner.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 684 | Nepali Times (nepalitimes.com) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 685 | Netgazeti (netgazeti.ge) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 686 | Neue Zürcher Zeitung (www.nzz.ch) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 687 | New Era (neweralive.na) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 688 | New Zealand Herald (nzherald.co.nz) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 689 | News Diggers! (diggers.news) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 690 | News First Sri Lanka (newsfirst.lk) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 691 | News Room Guyana (newsroom.gy) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 692 | News.MN (news.mn) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 693 | News24 (feeds.news24.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 694 | Newsbook Malta (newsbook.com.mt) | News headlines · middleeast | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 695 | NewsDay Zimbabwe (newsday.co.zw) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 696 | NewsMaker (newsmaker.md) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 697 | Newsroom (newsroom.co.nz) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 698 | Nexo Jornal (www.nexojornal.com.br) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 699 | NHK (日本放送協会) (www3.nhk.or.jp) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 700 | Nicaragua Investiga (nicaraguainvestiga.com) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 701 | NK News (www.nknews.org) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 702 | NOS Nieuws (feeds.nos.nl) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 703 | Notícias do Norte (noticiasdonorte.publ.cv) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 704 | Novaya Gazeta Europe (novayagazeta.eu) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 705 | Novi list (www.novilist.hr) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 706 | NOW Grenada (nowgrenada.com) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 707 | NPR News (feeds.npr.org) | News headlines · us | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 708 | NPR World (feeds.npr.org) | News headlines · politics | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 709 | NRC (www.nrc.nl) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 710 | NRK (www.nrk.no) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 711 | Nuclear Energy (news.google.com) | News headlines · energy | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 712 | NV EN (english.nv.ua) | News headlines · europe | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 713 | O Democrata (www.odemocratagb.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 714 | O Globo (oglobo.globo.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 715 | O País (opais.co.mz) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 716 | Observador (observador.pt) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 717 | OC Media (oc-media.org) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 718 | Oil & Gas (news.google.com) | News headlines · commodities, energy | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 719 | OKO.press (oko.press) | News headlines · europe | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 720 | Oman Observer (www.omanobserver.om) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 721 | Onet (wiadomosci.onet.pl) | News headlines · europe | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 722 | Online Khabar (www.onlinekhabar.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 723 | ORF.at (rss.orf.at) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 724 | ORTB Benin (srtb.bj) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 725 | Oslobođenje (www.oslobodjenje.ba) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 726 | Ottawa Citizen (ottawacitizen.com) | News headlines · us | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 727 | Página/12 (www.pagina12.com.ar) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 728 | Pajhwok Afghan News (pajhwok.com) | News headlines · asia | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 729 | Palestine News Network (english.pnn.ps) | News headlines · middleeast | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 730 | PAP (pap.pl) | News headlines · europe | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 731 | Papua New Guinea Post-Courier (www.postcourier.com.pg) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 732 | PBS NewsHour (www.pbs.org) | News headlines · us | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 733 | Pentagon (www.war.gov) | News headlines · gov | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 734 | Phileleftheros (www.philenews.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 735 | Philippine Daily Inquirer (www.inquirer.net) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 736 | Phnom Penh Post (phnompenhpost.com) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 737 | Plaza Pública (plazapublica.com.gt) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 738 | Podrobno.uz (podrobno.uz) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 739 | Politico (rss.politico.com) | News headlines · us | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 740 | Politis (www.politis.com.cy) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 741 | Polityka (www.polityka.pl) | News headlines · europe | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 742 | Polsat News (www.polsatnews.pl) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 743 | Portfolio.hu (portfolio.hu) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 744 | Postimees (www.postimees.ee) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 745 | Prachatai (feeds.feedburner.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 746 | Premium Times (www.premiumtimesng.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 747 | Prensa Comunitaria (prensacomunitaria.org) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 748 | PressAfrik (www.pressafrik.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 749 | Primicias (www.primicias.ec) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 750 | Proceso Digital (proceso.hn) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 751 | ProPublica (www.propublica.org) | News headlines · us | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 752 | Prothom Alo (www.prothomalo.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 753 | Proto Thema (www.protothema.gr) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 754 | Public Eye (publiceyenews.com) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 755 | Radio Azatlyk (azathabar.com) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 756 | Radio Azattyk (www.azattyk.org) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 757 | Radio Azattyq (azattyq.org) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 758 | Radio Ergo (radioergo.org) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 759 | Radio Jamaica News (radiojamaicanewsonline.com) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 760 | Rádio Nacional de Angola (RNA) (rna.ao) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 761 | Radio Ndeke Luka (www.radiondekeluka.org) | News headlines · africa | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 762 | Radio Okapi (www.radiookapi.net) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 763 | Radio Ozodi (ozodi.org) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 764 | Radio Prague International (english.radio.cz) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 765 | Rádio Somos Todos Primos (RSTP) (rstp.st) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 766 | Radio Tamazuj (www.radiotamazuj.org) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 767 | Radio-Canada (ici.radio-canada.ca) | News headlines · us | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 768 | RAND (www.rand.org) | News headlines · thinktanks | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 769 | Rappler (www.rappler.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 770 | Recorder (recorder.ro) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 771 | Reforma (www.reforma.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 772 | Reporter.al (www.reporter.al) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 773 | Repubblica (www.repubblica.it) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 774 | Responsible Statecraft (responsiblestatecraft.org) | News headlines · thinktanks | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 775 | RFE/RL Central Asia (rferl.org) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 776 | RFI (www.rfi.fr) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 777 | RFI Afrique (www.rfi.fr) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 778 | RFI Brasil (www.rfi.fr) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 779 | RNZ (www.rnz.co.nz) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 780 | RPP Noticias (rpp.pe) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 781 | RT (rt-english.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 782 | RT Russia (rt-english.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 783 | RTBF Info (rss.rtbf.be) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 784 | RTD Djibouti (rtd.dj) | News headlines · middleeast | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 785 | RTÉ News (rte.ie) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 786 | RTL Luxembourg (rtl.lu) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 787 | RTL Nieuws (www.rtl.nl) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 788 | RTP Notícias (www.rtp.pt) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 789 | RTV Slovenija (img.rtvslo.si) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 790 | RTVE Noticias (rtve.es) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 791 | Rudaw (rudaw.net) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 792 | Rukhshana Media (rukhshana.com) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 793 | RUSI (www.rusi.org) | News headlines · thinktanks | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 794 | RÚV (Ríkisútvarpið) (www.ruv.is) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 795 | Rzeczpospolita (www.rp.pl) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 796 | Sahara Medias (saharamedias.net) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 797 | Sahel Crisis (news.google.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 798 | Sahelien.com (sahelien.com) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 799 | Samoa Global News (samoaglobalnews.com) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 800 | Samoa Observer (samoaobserver.ws) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 801 | San Marino Fixing (sanmarinofixing.com) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 802 | San Marino RTV (sanmarinortv.sm) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 803 | Sana'a Center (sanaacenter.org) | News headlines · middleeast | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 804 | Saudi Gazette (saudigazette.com.sa) | News headlines · middleeast | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 805 | SBS News (www.sbs.com.au) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 806 | Schweizer Radio und Fernsehen (SRF) (www.srf.ch) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 807 | ScienceDaily (www.sciencedaily.com) | News headlines · science | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 808 | Scroll.in (feeds.feedburner.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 809 | SEC (www.sec.gov) | News headlines · gov | no | U.S. government public data; SEC terms apply | yes | **ON** |
| 810 | Setit (setit.org) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 811 | Setopati (setopati.com) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 812 | Seychelles Broadcasting Corporation (www.sbc.sc) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 813 | Seychelles Nation (nation.sc) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 814 | Seznam Zprávy (www.seznamzpravy.cz) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 815 | Shafaq News (shafaq.com) | News headlines · middleeast | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 816 | Shargh Daily (www.sharghdaily.com) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 817 | SIBC (sibconline.com.sb) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 818 | Sixth Tone (sixthtone.com) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 819 | Sky News (feeds.skynews.com) | News headlines · europe | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 820 | Slidstvo.Info (www.slidstvo.info) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 821 | Sme (www.sme.sk) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 822 | Solomon Star (solomonstarnews.com) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 823 | Solomon Times (www.solomontimes.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 824 | SOS Médias Burundi (www.sosmediasburundi.org) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 825 | South China Morning Post (www.scmp.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 826 | St Lucia Times (stluciatimes.com) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 827 | St Vincent Times (www.stvincenttimes.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 828 | State Dept (state.gov) | News headlines · gov | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 829 | STP-Press (www.stp-press.st) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 830 | Straits Times (www.straitstimes.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 831 | Studio Kalangou (www.studiokalangou.org) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 832 | Studio Tamani (www.studiotamani.org) | News headlines · africa | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 833 | Studio Yafa (www.studioyafa.bf) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 834 | Stuff NZ (www.stuff.co.nz) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 835 | Sudan Tribune (sudantribune.net) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 836 | Sudan War Monitor (sudanwarmonitor.com) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 837 | Sudans Post (www.sudanspost.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 838 | Sun Online (sun.mv) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 839 | Suriname Herald (www.srherald.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 840 | Suspilne (suspilne.media) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 841 | Svenska Dagbladet (www.svd.se) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 842 | Sveriges Radio (sverigesradio.se) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 843 | SVT Nyheter (www.svt.se) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 844 | Swaziland News (swazilandnews.co.za) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 845 | Sydney Morning Herald (www.smh.com.au) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 846 | Syria Direct (syriadirect.org) | News headlines · middleeast | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 847 | Ta Nea (www.tanea.gr) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 848 | TA3 (www.ta3.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 849 | Taarifa Rwanda (taarifa.rw) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 850 | Tages-Anzeiger (partner-feeds.publishing.tamedia.ch) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 851 | Tagesschau (www.tagesschau.de) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 852 | Taipei Times (taipeitimes.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 853 | Taiwan News (taiwannews.com.tw) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 854 | Tal Cual (talcualdigital.com) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 855 | Talamua Online News (talamua.com) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 856 | TASS (tass.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 857 | Tatoli (tatoli.tl) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 858 | Tchadinfos (tchadinfos.com) | News headlines · africa | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 859 | TechCrunch Layoffs (techcrunch.com) | News headlines · layoffs | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 860 | Téla Nón (www.telanon.info) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 861 | Telenoticias (Teletica) (www.teletica.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 862 | Telex (telex.hu) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 863 | TelQuel (telquel.ma) | News headlines · middleeast | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 864 | Tempo Indonesia (tempo.co) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 865 | Thai PBS (news.google.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 866 | Thanh Niên (thanhnien.vn) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 867 | The Astana Times (astanatimes.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 868 | The Atlantic (www.theatlantic.com) | News headlines · us | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 869 | The Bhutanese (thebhutanese.bt) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 870 | The Botswana Gazette (www.thegazette.news) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 871 | The Bruneian (thebruneian.news) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 872 | The Calabash Newspaper (thecalabashnewspaper.com) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 873 | The Cambodia Daily (www.cambodiadaily.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 874 | The Chanzo (thechanzo.com) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 875 | The Citizen Tanzania (www.thecitizen.co.tz) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 876 | The Daily Star (www.thedailystar.net) | News headlines · asia | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 877 | The Dili Weekly (thediliweekly.com) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 878 | The Diplomat (thediplomat.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 879 | The Financial Gazette (fingaz.co.zw) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 880 | The Gleaner (jamaica-gleaner.com) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 881 | The Guardian Post (theguardianpostcameroon.com) | News headlines · africa | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 882 | The Haitian Times (haitiantimes.com) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 883 | The Hill (thehill.com) | News headlines · us | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 884 | The Hindu (www.thehindu.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 885 | The Independent (Uganda) (www.independent.co.ug) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 886 | The Independent (www.independent.co.uk) | News headlines · politics | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 887 | The Insider (theins.ru) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 888 | The Irish Times (www.irishtimes.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 889 | The Island (island.lk) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 890 | The Jordan Times (jordantimes.com) | News headlines · middleeast | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 891 | The Kathmandu Post (kathmandupost.com) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 892 | The Korea Herald (www.koreaherald.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 893 | The Libya Observer (libyaobserver.ly) | News headlines · middleeast | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 894 | The Marshall Islands Journal (marshallislandsjournal.com) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 895 | The Monitor Uganda (www.monitor.co.ug) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 896 | The Namibian (www.namibian.com.na) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 897 | The Narwhal (thenarwhal.ca) | News headlines · us | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 898 | The Nassau Guardian (thenassauguardian.com) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 899 | The Nation Malawi (mwnation.com) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 900 | The National (www.thenationalnews.com) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 901 | The National PNG (thenational.com.pg) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 902 | The New Dawn Liberia (thenewdawnliberia.com) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 903 | The New Times Rwanda (newtimes.co.rw) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 904 | The Observer (observer.ug) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 905 | The Online Citizen (theonlinecitizen.com) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 906 | The Peninsula Qatar (thepeninsulaqatar.com) | News headlines · middleeast | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 907 | The Point (thepoint.gm) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 908 | The Province (theprovince.com) | News headlines · us | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 909 | The Public Source (thepublicsource.org) | News headlines · middleeast | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 910 | The Reporter (public.twreporter.org) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 911 | The Reporter Ethiopia (www.thereporterethiopia.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 912 | The Reporter Lesotho (www.thereporter.co.ls) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 913 | The Reykjavík Grapevine (grapevine.is) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 914 | The San Pedro Sun (www.sanpedrosun.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 915 | The Scoop (thescoop.co) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 916 | The Shift News (theshiftnews.com) | News headlines · middleeast | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 917 | The Sierra Leone Telegraph (www.thesierraleonetelegraph.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 918 | The Sofia Globe (feeds.feedburner.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 919 | The St Lucia Star (stluciastar.com) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 920 | The St. Kitts-Nevis Observer (www.thestkittsnevisobserver.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 921 | The Standard (standard.gm) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 922 | The Standard Kenya (standardmedia.co.ke) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 923 | The Star (Malaysia) (thestar.com.my) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 924 | The Star Kenya (the-star.co.ke) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 925 | The Syrian Observer (syrianobserver.com) | News headlines · middleeast | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 926 | The Tashkent Times (tashkenttimes.uz) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 927 | The Tico Times (ticotimes.net) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 928 | The Times Group Malawi (times.mw) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 929 | The Times of Central Asia (timesca.com) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 930 | The Tribune (www.tribune242.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 931 | The Tyee (thetyee.ca) | News headlines · us | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 932 | The UB Post (ubpost.mn) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 933 | The Verge (www.theverge.com) | News headlines · tech | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 934 | The Verge AI (www.theverge.com) | News headlines · ai | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 935 | The Voice (thevoicebw.com) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 936 | The Voice of Saint Lucia (thevoiceslu.com) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 937 | The Zimbabwe Independent (theindependent.co.zw) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 938 | TheJournal.ie (www.thejournal.ie) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 939 | ThisDay (www.thisdaylive.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 940 | Times of Eswatini (times.co.sz) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 941 | Times of Israel (timesofisrael.com) | News headlines · middleeast | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 942 | Times of Malta (rss.timesofmalta.com) | News headlines · middleeast | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 943 | Times of Oman (timesofoman.com) | News headlines · middleeast | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 944 | Timor Post (timorpost.com) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 945 | Tirana Times (www.tiranatimes.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 946 | Togo‑Presse (togopresse.tg) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 947 | Togotopnews (togotopnews.tg) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 948 | Toronto Star (www.thestar.com) | News headlines · us | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 949 | Treasury (treasury.gov) | News headlines · gov | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 950 | Trinidad Express (trinidadexpress.com) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 951 | Trinidad Guardian (guardian.co.tt) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 952 | Trump - Truth Social (trumpstruth.org) | News headlines · politics | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 953 | TSA Algérie (Tout Sur l'Algérie) (www.tsa-algerie.com) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 954 | Tuoi Tre News (news.tuoitre.vn) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 955 | Turan (turan.az) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 956 | Turkmen.news (turkmen.news) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 957 | Turun Sanomat (www.ts.fi) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 958 | TV 2 (www.tv2.no) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 959 | TV5Monde Info (information.tv5monde.com) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 960 | TV8 (tv8.md) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 961 | TVA Nouvelles (www.tvanouvelles.ca) | News headlines · us | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 962 | TVN Noticias (www.tvn-2.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 963 | TVN24 (tvn24.pl) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 964 | TVP Info (tvp.info) | News headlines · europe | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 965 | U.S. Trade Representative (ustr.gov) | News headlines · gov | no | U.S. government public information; site and document-specific notices apply | yes | **ON** |
| 966 | Uganda Radio Network (URN) (ugandaradionetwork.com) | News headlines · africa | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 967 | Ukrainska Pravda (www.pravda.com.ua) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 968 | Ukrainska Pravda EN (www.pravda.com.ua) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 969 | Ukrinform (www.ukrinform.net) | News headlines · europe | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 970 | UN News (news.un.org) | News headlines · gov | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 971 | UNHCR (unhcr.org) | News headlines · crisis | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 972 | Vancouver Sun (vancouversun.com) | News headlines · us | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 973 | Vanguard Nigeria (www.vanguardngr.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 974 | Vanuatu Daily Post (dailypost.vu) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 975 | Vatican News English (www.vaticannews.va) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 976 | VBTC Vanuatu (vbtc.vu) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 977 | VentureBeat AI (venturebeat.com) | News headlines · ai | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 978 | Verslo žinios (www.vz.lt) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 979 | Vietnam News (vietnamnews.vn) | News headlines · asia | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 980 | Vijesti (www.vijesti.me) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 981 | Vlast.kz (vlast.kz) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 982 | VnExpress (vnexpress.net) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 983 | VRT NWS (vrt.be) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 984 | WAFA English (english.wafa.ps) | News headlines · middleeast | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 985 | War on the Rocks (warontherocks.com) | News headlines · thinktanks | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 986 | WEE FM Radio Grenada (www.weefmgrenada.com) | News headlines · latam | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 987 | White House (www.whitehouse.gov) | News headlines · gov | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 988 | White House Actions (www.whitehouse.gov) | News headlines · gov | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 989 | WHO (www.who.int) | News headlines · crisis | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 990 | WINNFM 98.9 (winnfm.com) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 991 | Winnipeg Free Press (www.winnipegfreepress.com) | News headlines · us | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 992 | Woxx (www.woxx.lu) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 993 | Xinhua (news.cn) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 994 | Yaga Burundi (www.yaga-burundi.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 995 | Yemen Online (yemenonline.info) | News headlines · middleeast | no | Publisher-provided feed or Google News link metadata; ingest is limited to headlines, summaries, timestamps, … | unclear | **ON** |
| 996 | Yle News (yle.fi) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 997 | Ynetnews (www.ynetnews.com) | News headlines · middleeast | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 998 | Yonhap News (www.yonhapnewstv.co.kr) | News headlines · asia | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 999 | Your.tj (your.tj) | News headlines · europe | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |
| 1000 | ZDFheute (www.zdfheute.de) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 1001 | Zerkalo (zerkalo.io) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 1002 | Ziarul de Gardă (www.zdg.md) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 1003 | Zitamar News (www.zitamar.com) | News headlines · africa | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 1004 | ZN.UA (zn.ua) | News headlines · europe | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 1005 | ZNS Bahamas (znsbahamas.com) | News headlines · latam | no | Publisher terms apply; verify before redistribution. | unclear | **ON** |

## Structured data, APIs and status endpoints

| # | Provider | Data type | Key required | Licence / terms posture | Commercial use allowed? | Default state |
|---|---|---|---|---|---|---|
| 1 | acleddata.com | Structured data / API | yes (ACLED_EMAIL/ACLED_PASSWORD) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **OFF** (source switched off in feature-flags.json (acleddata.com)) |
| 2 | adsb.fi Open Data (opendata.adsb.fi) | Structured data / API | yes (OPENSKY_CLIENT_ID, OPENSKY_CLIENT_SECRET) | Public API restricted to personal, non-commercial use; 1 request/second limit | no | **OFF** (source switched off in feature-flags.json (opendata.adsb.fi)) |
| 3 | airplanes.live (api.airplanes.live) | Structured data / API | yes (OPENSKY_CLIENT_ID, OPENSKY_CLIENT_SECRET) | Public API restricted to non-commercial use; 1 request/second limit | no | **OFF** (source switched off in feature-flags.json (api.airplanes.live)) |
| 4 | Alberta 511 (511.alberta.ca) | Structured data / API | no | Alberta 511 terms (https://511.alberta.ca/about/about): non-commercial/educational reproduction allowed; comm… | no | **OFF** (source switched off in feature-flags.json (511.alberta.ca)) |
| 5 | Alternative.me Fear & Greed Index (api.alternative.me) | Structured data / API | yes (EIA_API_KEY, FINNHUB_API_KEY) | Alternative.me API terms; attribution and redistribution require review | unclear | **OFF** (source switched off in feature-flags.json (api.alternative.me)) |
| 6 | ammancity.gov.jo | Structured data / API | no | Site footer: "All rights reserved © 2001 - 2026 - Greater Amman Municipality"; displayed with attribution und… | no | **OFF** (source switched off in feature-flags.json (ammancity.gov.jo)) |
| 7 | api.aviationstack.com | Structured data / API | yes (AVIATIONSTACK_API) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **OFF** (source switched off in feature-flags.json (aviationstack.com)) |
| 8 | api.cammesa.com | Structured data / API | no | All rights reserved | no | **OFF** (source switched off in feature-flags.json (api.cammesa.com)) |
| 9 | api.windy.com | Structured data / API | yes (WINDY_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **OFF** (source switched off in feature-flags.json (windy.com)) |
| 10 | British Geological Survey World Mineral Statistics (ogcapi.bgs.ac.uk) | Structured data / API | no | BGS mineral statistics terms; attribution required; redistribution restricted | no | **OFF** (source switched off in feature-flags.json (bgs.ac.uk)) |
| 11 | British Geological Survey World Mineral Statistics (www.bgs.ac.uk) | Structured data / API | no | BGS mineral statistics terms; attribution required; redistribution restricted | no | **OFF** (source switched off in feature-flags.json (bgs.ac.uk)) |
| 12 | evn.com.vn | Structured data / API | no | All rights reserved | no | **OFF** (source switched off in feature-flags.json (evn.com.vn)) |
| 13 | fc.yahoo.com | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **OFF** (source switched off in feature-flags.json (fc.yahoo.com)) |
| 14 | fccc.gov.fj | Structured data / API | no | All rights reserved; robots content-signal ai-train=no, use=reference | no | **OFF** (source switched off in feature-flags.json (fccc.gov.fj)) |
| 15 | finnhub.io | Structured data / API | yes (FINNHUB_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **OFF** (source switched off in feature-flags.json (finnhub.io)) |
| 16 | GTA Update (gtaupdate.com) | Structured data / API | no | Reuse permission held by WorldMonitor, as confirmed by the repository owner on 2026-08-21. The private grant … | no | **OFF** (source switched off in feature-flags.json (gtaupdate.com)) |
| 17 | hormuz.data-tracking.net | Structured data / API | no | Public API, CC BY 4.0 (operator-approved, 30m poll); UKMTO under OGL v3.0. /api/sanctioned_vessels (CC BY-NC)… | no | **OFF** (source switched off in feature-flags.json (hormuz.data-tracking.net)) |
| 18 | iccc.gov.pg | Structured data / API | no | All rights reserved | no | **OFF** (source switched off in feature-flags.json (iccc.gov.pg)) |
| 19 | India Meteorological Department (api.imd.gov.in) | Structured data / API | no | IMD public API is account- and key-gated. RTI IMETD/R/E/25/00381 states APIs are without charges for non-comm… | no | **OFF** (source switched off in feature-flags.json (api.imd.gov.in)) |
| 20 | India Meteorological Department (mausam.imd.gov.in) | Structured data / API | no | Public IMD sea-area and coastal bulletin pages, parsed without an account or key. The RTI IMETD/R/E/25/00381 … | no | **OFF** (source switched off in feature-flags.json (mausam.imd.gov.in)) |
| 21 | open-meteo.caseyjhand.com | Structured data / API | no | Community-hosted MCP service. Open-Meteo weather data is CC BY 4.0; free API access is non-commercial only. C… | no | **OFF** (source switched off in feature-flags.json (open-meteo.caseyjhand.com)) |
| 22 | opensky-network.org | Structured data / API | yes (OpenSky OAuth client) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **OFF** (source switched off in feature-flags.json (opensky-network.org)) |
| 23 | opensky-network.org (auth.opensky-network.org) | Structured data / API | yes (OpenSky OAuth client) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **OFF** (source switched off in feature-flags.json (opensky-network.org)) |
| 24 | query1.finance.yahoo.com | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **OFF** (source switched off in feature-flags.json (query1.finance.yahoo.com)) |
| 25 | SIPRI Arms Transfers Database (atbackend.sipri.org) | Structured data / API | no | SIPRI fair use permits limited non-commercial use; commercial use requires prior authorization and may requir… | no | **OFF** (source switched off in feature-flags.json (sipri.org)) |
| 26 | Toronto Fire Services (www.toronto.ca) | Structured data / API | no | Direct permission: World Monitor's owner confirmed on 2026-08-21 that World Monitor holds redistribution and … | no | **OFF** (source switched off in feature-flags.json (www.toronto.ca)) |
| 27 | transparency.ems.rs | Structured data / API | no | All rights reserved (AD Elektromreža Srbije site footer); reuse cleared by the WorldMonitor owner on 2026-11-… | no | **OFF** (source switched off in feature-flags.json (transparency.ems.rs)) |
| 28 | Travelpayouts flight-price data (api.travelpayouts.com) | Structured data / API | no | Travelpayouts API terms; commercial use and redistribution require review | unclear | **OFF** (source switched off in feature-flags.json (travelpayouts.com)) |
| 29 | www.alphavantage.co | Structured data / API | yes (ALPHA_VANTAGE_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **OFF** (source switched off in feature-flags.json (alphavantage.co)) |
| 30 | www.frontex.europa.eu | Structured data / API | no | Used with permission; repository owner confirmed reuse permission on 2026-10-20. | no | **OFF** (source switched off in feature-flags.json (www.frontex.europa.eu)) |
| 31 | www.mepso.com.mk | Structured data / API | no | All rights reserved (MEPSO site footer); reuse cleared by the WorldMonitor owner on 2026-11-26 | no | **OFF** (source switched off in feature-flags.json (www.mepso.com.mk)) |
| 32 | www.migracion.gob.pa | Structured data / API | no | Used with permission; repository owner confirmed reuse permission on 2026-10-20. | no | **OFF** (source switched off in feature-flags.json (www.migracion.gob.pa)) |
| 33 | www.niggrid.org | Structured data / API | no | All rights reserved | no | **OFF** (source switched off in feature-flags.json (www.niggrid.org)) |
| 34 | www.nosbih.ba | Structured data / API | no | Copyright footer of the Independent System Operator in Bosnia and Herzegovina, no data licence; reuse cleared… | no | **OFF** (source switched off in feature-flags.json (www.nosbih.ba)) |
| 35 | www.windy.com | Structured data / API | yes (WINDY_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **OFF** (source switched off in feature-flags.json (windy.com)) |
| 36 | admin.gse.com.ge | Structured data / API | no | Unconfirmed | unclear | **ON** |
| 37 | adsb.lol (api.adsb.lol) | Structured data / API | yes (OPENSKY_CLIENT_ID, OPENSKY_CLIENT_SECRET) | Open Database License (ODbL) 1.0 | yes | **ON** |
| 38 | ae.usembassy.gov | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 39 | aerotime.aero | Structured data / API | yes (ICAO_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 40 | agentskills.io | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 41 | agriculture.ld.admin.ch | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 42 | agsi.gie.eu | Structured data / API | yes (GIE_API_KEY, AGSI_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 43 | airlinegeeks.com | Structured data / API | yes (ICAO_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 44 | Alberta Emergency Alert (www.alberta.ca) | Structured data / API | no | Alberta.ca terms of use. Open Government Licence - Alberta exists on the open.alberta.ca licence page but is … | yes | **ON** |
| 45 | api-nms.aim.faa.gov | Structured data / API | yes (NOTAM_KEY, NOTAM_SECRET) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 46 | api.abuseipdb.com | Structured data / API | yes (URLHAUS_AUTH_KEY, OTX_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 47 | api.cloudflare.com | Structured data / API | yes (CLOUDFLARE_API_TOKEN) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 48 | api.coingecko.com | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 49 | api.data.gov.my | Structured data / API | yes (EIA_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 50 | api.e-stat.go.jp | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 51 | api.eia.gov | Structured data / API | yes (EIA_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 52 | api.exa.ai | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 53 | api.fiscaldata.treasury.gov | Structured data / API | yes (WTO_API_KEY, FRED_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 54 | api.gdeltproject.org | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 55 | api.gdeltproject.org (storage.googleapis.com) | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 56 | api.github.com | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 57 | api.iea.org | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 58 | api.imf.org | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 59 | api.mercadopublico.cl | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 60 | api.planespotters.net | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 61 | api.rainviewer.com | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 62 | api.riksbank.se | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 63 | api.sam.gov | Structured data / API | yes (SAM_GOV_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 64 | api.scrapecreators.com | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 65 | api.spdrgoldshares.com | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 66 | api.statistiken.bundesbank.de | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 67 | api.stlouisfed.org | Structured data / API | yes (FRED_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 68 | api.ted.europa.eu | Structured data / API | yes (SAM_GOV_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 69 | api.telegram.org | Structured data / API | yes (TELEGRAM_BOT_TOKEN, VAPID_PUBLIC_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 70 | api.tzevaadom.co.il | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 71 | api.unhcr.org | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 72 | api.usaspending.gov | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 73 | api.weather.gov | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 74 | api.wto.org | Structured data / API | yes (WTO_API_KEY, FRED_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 75 | archive-api.open-meteo.com | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 76 | arxiv.org | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 77 | AusTender (www.tenders.gov.au) | Structured data / API | yes (SAM_GOV_API_KEY) | Australian Government data and feed terms | unclear | **ON** |
| 78 | azure.status.microsoft | Service status | no | Provider terms for this service-status endpoint; verify before redistribution | unclear | **ON** |
| 79 | B.C. Evacuation Orders and Alerts (catalogue.data.gov.bc.ca) | Structured data / API | no | Open Government Licence - British Columbia (OGL-BC). The B.C. Data Catalogue record 7efd46d0-b5d3-4dff-af80-d… | yes | **ON** |
| 80 | B.C. Evacuation Orders and Alerts (services6.arcgis.com) | Structured data / API | no | Open Government Licence - British Columbia (OGL-BC). The B.C. Data Catalogue record 7efd46d0-b5d3-4dff-af80-d… | yes | **ON** |
| 81 | Bank of Canada (www.bankofcanada.ca) | Structured data / API | no | Bank of Canada Terms of Use — permission to freely use, copy, distribute and transmit website content with at… | yes | **ON** |
| 82 | Barchart (www.barchart.com) | Structured data / API | no | Barchart terms; redistribution requires review | unclear | **ON** |
| 83 | BC Open511 (api.open511.gov.bc.ca) | Structured data / API | no | Open Government Licence - British Columbia (OGL-BC). Confirmed on https://api.open511.gov.bc.ca/help. API Ter… | yes | **ON** |
| 84 | BC Wildfire Service (OpenMaps) (openmaps.gov.bc.ca) | Structured data / API | no | Open Government Licence - British Columbia; redistribution granted (copy, modify, publish, distribute, includ… | yes | **ON** |
| 85 | bd.usembassy.gov | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 86 | besttime.app | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 87 | bitbucket.status.atlassian.com | Service status | no | Provider terms for this service-status endpoint; verify before redistribution | unclear | **ON** |
| 88 | Brave Search API (api.search.brave.com) | Structured data / API | no | Brave Search API terms | unclear | **ON** |
| 89 | budgetlab.yale.edu | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 90 | canadabuys.canada.ca | Structured data / API | yes (SAM_GOV_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 91 | catalogue.data.wa.gov.au | Structured data / API | no | CC-BY-4.0 (FuelWatch Historic Fuel Prices dataset licence on catalogue.data.wa.gov.au, read 2026-11-26; the m… | yes | **ON** |
| 92 | CelesTrak (celestrak.org) | Structured data / API | no | Public U.S. Space Force GP orbit elements republished by CelesTrak; CelesTrak usage terms apply and require r… | unclear | **ON** |
| 93 | CFTC Commitments of Traders (publicreporting.cftc.gov) | Structured data / API | no | U.S. government public data; endpoint terms apply | yes | **ON** |
| 94 | CFTC public notices (www.cftc.gov) | Structured data / API | no | U.S. government public data; CFTC terms apply | yes | **ON** |
| 95 | City of Toronto Open Data (ckan0.cf.opendata.inter.prod-toronto.ca) | Structured data / API | no | CKAN package_show for police-annual-statistical-report-calls-for-service-attended (package id bfffadee-e6e5-4… | yes | **ON** |
| 96 | City of Toronto Open Data (open.toronto.ca) | Structured data / API | no | CKAN package_show for police-annual-statistical-report-calls-for-service-attended (package id bfffadee-e6e5-4… | yes | **ON** |
| 97 | City of Toronto Open Data (secure.toronto.ca) | Structured data / API | no | CKAN package_show for road-restrictions: license_id=notspecified, license_title="License not specified" (http… | yes | **ON** |
| 98 | climate.copernicus.eu | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 99 | co.usembassy.gov | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 100 | CoinPaprika (api.coinpaprika.com) | Structured data / API | yes (COINGECKO_API_KEY, COINGECKO_DEMO_API_KEY) | CoinPaprika API terms | unclear | **ON** |
| 101 | comtradeapi.un.org | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 102 | confluence.status.atlassian.com | Service status | no | Provider terms for this service-status endpoint; verify before redistribution | unclear | **ON** |
| 103 | corridorrisk.io | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 104 | creg.gov.co | Structured data / API | no | Unconfirmed | unclear | **ON** |
| 105 | CWFIS / CWFIF (NRCan) (geoserver.cwfif.nrcan.gc.ca) | Structured data / API | no | Open Government Licence - Canada; redistribution granted (copy, modify, publish, distribute, including commer… | yes | **ON** |
| 106 | dados.ons.org.br | Structured data / API | no | CC-BY | yes | **ON** |
| 107 | data-api.ecb.europa.eu | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 108 | data.1212.mn | Structured data / API | no | Table metadata names the National Statistics Office of Mongolia as source; no reuse licence stated; displayed… | unclear | **ON** |
| 109 | data.api.abs.gov.au | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 110 | data.ecb.europa.eu | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 111 | data.humdata.org | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 112 | data.moa.gov.tw | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 113 | data.norges-bank.no | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 114 | data.snb.ch | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 115 | data.ssb.no | Structured data / API | yes (EIA_API_KEY) | CC BY 4.0 (SSB Public APIs and Licence pages) | yes | **ON** |
| 116 | data.stat.gov.lv | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 117 | data.stats.gov.cn | Structured data / API | no | NBS Terms of Service section III permits statistical data download and use, with NBS attribution (https://www… | unclear | **ON** |
| 118 | data.unhcr.org | Structured data / API | no | ODP footer states datasets are CC BY 4.0 (observed 2026-10-19). | yes | **ON** |
| 119 | data.weather.gov.hk | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 120 | datalab.wto.org | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 121 | dataservices.icao.int | Structured data / API | yes (ICAO_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 122 | datos.energia.gob.ar | Structured data / API | no | CC-BY-4.0 (dataset licence on datos.gob.ar/dataset/precios-en-surtidor, read 2026-11-26) | yes | **ON** |
| 123 | datos.odepa.gob.cl | Structured data / API | no | Creative Commons Attribution (CKAN dataset license_id cc-by, read 2026-11-23) | yes | **ON** |
| 124 | datosabiertos.dgcp.gob.do | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 125 | de.usembassy.gov | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 126 | dev.events | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 127 | discordstatus.com | Service status | no | Provider terms for this service-status endpoint; verify before redistribution | unclear | **ON** |
| 128 | do.usembassy.gov | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 129 | doe.gov.ph | Structured data / API | no | Public domain unless otherwise stated (site footer) | yes | **ON** |
| 130 | doe.gov.ph (d24qbtp4vooyzi.cloudfront.net) | Structured data / API | no | Public domain unless otherwise stated (site footer) | yes | **ON** |
| 131 | drmkc.jrc.ec.europa.eu | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 132 | dtmapi.iom.int | Structured data / API | yes (DTM_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 133 | earthobservatory.nasa.gov | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 134 | earthquake.usgs.gov | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 135 | Earthquakes Canada (NRCan) (www.earthquakescanada.nrcan.gc.ca) | Structured data / API | no | Earthquakes Canada citation terms; live Atom redistribution not explicitly granted (historical catalogues on … | yes | **ON** |
| 136 | ec.europa.eu | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 137 | Element84 Earth Search STAC (earth-search.aws.element84.com) | Structured data / API | no | AWS Open Data and dataset-specific collection licenses | unclear | **ON** |
| 138 | Ember electricity data (files.ember-energy.org) | Structured data / API | no | CC BY 4.0 (Ember dataset) | yes | **ON** |
| 139 | en.sge.com.cn | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 140 | en.sse.net.cn | Structured data / API | yes (WTO_API_KEY, FRED_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 141 | en.wikipedia.org | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 142 | energy.ec.europa.eu | Structured data / API | yes (EIA_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 143 | english.customs.gov.cn | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 144 | ENTSO-E Transparency Platform (web-api.tp.entsoe.eu) | Structured data / API | yes (ENTSO_E_TOKEN, EIA_API_KEY) | ENTSO-E Transparency Platform terms | unclear | **ON** |
| 145 | Environment and Climate Change Canada (ECCC) (api.weather.gc.ca) | Structured data / API | no | ECCC Data Server End-use Licence; Government of Canada open data | unclear | **ON** |
| 146 | eonet.gsfc.nasa.gov | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 147 | EPA RadNet (radnet.epa.gov) | Structured data / API | no | U.S. government public data; EPA terms apply | yes | **ON** |
| 148 | epads.gov.pk | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 149 | epms.ppra.gov.pk | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 150 | erp.powergrid.gov.bd | Structured data / API | no | Unconfirmed | unclear | **ON** |
| 151 | EUMETSAT EUMETView (view.eumetsat.int) | Structured data / API | no | EUMETSAT Data Policy: Meteosat advanced image products are Core data, free and unrestricted for any use | unclear | **ON** |
| 152 | export.arxiv.org | Feed + structured data | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 153 | ezamowienia.gov.pl | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 154 | factchecktools.googleapis.com | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 155 | FAOSTAT (api.data.apps.fao.org) | Structured data / API | yes (USDA_FAS_PSD_API_KEY, USDA_FAS_API_KEY) | FAOSTAT CC-BY; attribution to FAO required | yes | **ON** |
| 156 | FAOSTAT (data.apps.fao.org) | Structured data / API | yes (USDA_FAS_PSD_API_KEY, USDA_FAS_API_KEY) | FAOSTAT CC-BY; attribution to FAO required | yes | **ON** |
| 157 | fawazahmed0 currency-api (currency-api.pages.dev) | Structured data / API | no | CC0-1.0 per the project repository (github.com/fawazahmed0/exchange-api); aggregated daily exchange rates, up… | yes | **ON** |
| 158 | fdw.fews.net | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 159 | feodotracker.abuse.ch | Structured data / API | yes (URLHAUS_AUTH_KEY, OTX_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 160 | Financial Action Task Force (FATF) (www.fatf-gafi.org) | Structured data / API | no | FATF website and publication terms | unclear | **ON** |
| 161 | FINRA (feeds.finra.org) | Structured data / API | no | FINRA feed terms | unclear | **ON** |
| 162 | Firecrawl (api.firecrawl.dev) | Structured data / API | yes (EXA_API_KEY, FIRECRAWL_API_KEY) | Firecrawl API terms | unclear | **ON** |
| 163 | fred.stlouisfed.org | Structured data / API | yes (FRED_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 164 | freeipapi.com | Structured data / API | yes (URLHAUS_AUTH_KEY, OTX_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 165 | gain.nd.edu | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 166 | gamma-api.polymarket.com | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 167 | geospatial-usace.opendata.arcgis.com | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 168 | ghoapi.azureedge.net | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 169 | Global Affairs Canada (SEMA consolidated sanctions) (www.international.gc.ca) | Structured data / API | no | Government of Canada website terms; no explicit redistribution licence on the SEMA XML. Canada.ca terms restr… | yes | **ON** |
| 170 | Global Energy Monitor (globalenergymonitor.org) | Structured data / API | no | CC BY 4.0 for published datasets unless the dataset page states otherwise | yes | **ON** |
| 171 | gml.noaa.gov | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 172 | gpsjam.org | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 173 | hacker-news.firebaseio.com | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 174 | hapi.humdata.org | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 175 | health.aws.amazon.com | Service status | no | Provider terms for this service-status endpoint; verify before redistribution | unclear | **ON** |
| 176 | home.treasury.gov | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 177 | hts.usitc.gov | Structured data / API | yes (WTO_API_KEY, FRED_API_KEY) | Harmonized Tariff Schedule of the United States, published by the US International Trade Commission; a US fed… | yes | **ON** |
| 178 | hub.arcgis.com | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 179 | Hyperliquid (api.hyperliquid.xyz) | Structured data / API | no | Hyperliquid API terms | unclear | **ON** |
| 180 | id.usembassy.gov | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 181 | identity.dataspace.copernicus.eu | Structured data / API | yes (CDSE_CLIENT_ID, CDSE_CLIENT_SECRET) | Copernicus Sentinel data policy: free, full and open access, including commercial use and redistribution, wit… | yes | **ON** |
| 182 | ILOSTAT (sdmx.ilo.org) | Structured data / API | no | ILOSTAT datasets and metadata published from 3 May 2023 are licensed under CC BY 4.0. | yes | **ON** |
| 183 | in.usembassy.gov | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 184 | India Meteorological Department (rsmcnewdelhi.imd.gov.in) | Structured data / API | no | Official RSMC New Delhi visualization pages cited for attribution and source links, not scraped. | unclear | **ON** |
| 185 | International Forum of Sovereign Wealth Funds (www.ifswf.org) | Structured data / API | no | Provider terms; attribution and redistribution require review | unclear | **ON** |
| 186 | International Trade Administration (US Consolidated Screening List) (data.trade.gov) | Structured data / API | no | US government work. The ITA Data API terms of service (developer.trade.gov/terms-of-service) require the noti… | yes | **ON** |
| 187 | ipinfo.io | Structured data / API | yes (URLHAUS_AUTH_KEY, OTX_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 188 | iss.moex.com | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 189 | it.usembassy.gov | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 190 | jira-software.status.atlassian.com | Service status | no | Provider terms for this service-status endpoint; verify before redistribution | unclear | **ON** |
| 191 | Kalshi (api.elections.kalshi.com) | Structured data / API | no | Kalshi API terms; commercial-use and redistribution terms require review | unclear | **ON** |
| 192 | kalshi.com | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 193 | kh.usembassy.gov | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 194 | lindas.cz-aws.net | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 195 | linearstatus.com | Service status | no | Provider terms for this service-status endpoint; verify before redistribution | unclear | **ON** |
| 196 | lustat.statec.lu | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 197 | madr.gov.dz | Structured data / API | no | Site footer: "حقوق الطبع والنشر, وزارة الفلاحة و التنمية الريفية 2021" (copyright, Ministry of Agriculture an… | unclear | **ON** |
| 198 | makstat.stat.gov.mk | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 199 | Manitoba 511 (www.manitoba511.ca) | Structured data / API | no | Contains information from the Government of Manitoba, licensed under the OpenMB Information and Data Use Lice… | unclear | **ON** |
| 200 | mapservices.weather.noaa.gov | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 201 | massoutage.com | Structured data / API | no | MassOutage API and compilations CC BY 4.0. Upstream terms continue to apply. | yes | **ON** |
| 202 | mem.gob.gt | Structured data / API | no | Data licence unconfirmed; robots content-signal ai-train=no, use=reference | unclear | **ON** |
| 203 | mempool.space | Structured data / API | yes (EIA_API_KEY, FINNHUB_API_KEY) | mempool.space API terms; underlying Bitcoin data is public but endpoint terms apply | unclear | **ON** |
| 204 | mercadocentral.gob.ar | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 205 | Microsoft Planetary Computer (planetarycomputer.microsoft.com) | Structured data / API | no | Copernicus Sentinel data under the Copernicus open licence; Landsat data are USGS public domain; Planetary Co… | yes | **ON** |
| 206 | mm.usembassy.gov | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 207 | msi.nga.mil | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 208 | mx.usembassy.gov | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 209 | my.usembassy.gov | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 210 | myprocurement.treasury.gov.my | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 211 | NASA Earthdata CMR (cmr.earthdata.nasa.gov) | Structured data / API | no | U.S. government public metadata; NASA Earthdata terms apply | yes | **ON** |
| 212 | NASA FIRMS (firms.modaps.eosdis.nasa.gov) | Structured data / API | yes (NASA_FIRMS_API_KEY) | NASA FIRMS provider terms apply; redistribution terms require review | unclear | **ON** |
| 213 | NASA GIBS (gibs.earthdata.nasa.gov) | Structured data / API | no | NASA Earth science data are openly shared without restriction (CC0 unless marked); GIBS asks clients to ackno… | yes | **ON** |
| 214 | nasstatus.faa.gov | Structured data / API | yes (ICAO_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 215 | news.google.com | Feed + structured data | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 216 | news.usni.org | Feed + structured data | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 217 | nominatim.openstreetmap.org | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 218 | npa.gov.gh | Structured data / API | no | Unconfirmed | unclear | **ON** |
| 219 | NSIDC (noaadata.apps.nsidc.org) | Structured data / API | no | U.S. government/public dataset terms; collection-specific license applies | yes | **ON** |
| 220 | NSIDC (nsidc.org) | Structured data / API | no | U.S. government/public dataset terms; collection-specific license applies | yes | **ON** |
| 221 | NVD (NIST) (nvd.nist.gov) | Structured data / API | yes (NVD_API_KEY) | Public domain (US Federal Government work) | yes | **ON** |
| 222 | NVD (NIST) (services.nvd.nist.gov) | Structured data / API | yes (NVD_API_KEY) | Public domain (US Federal Government work) | yes | **ON** |
| 223 | oauth.reddit.com | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 224 | ocds-api.etenders.gov.za | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 225 | oilprice.com | Feed + structured data | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 226 | onemileatatime.com | Structured data / API | yes (ICAO_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 227 | Ontario 511 (511on.ca) | Structured data / API | no | Ontario 511 API terms; Government of Ontario data; attribution required | unclear | **ON** |
| 228 | open.dosm.gov.my | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 229 | open.iub.gov.lv | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 230 | OpenAQ (api.openaq.org) | Structured data / API | yes (OPENAQ_API_KEY, WAQI_API_KEY) | CC BY 4.0 (dataset/API terms may vary by measurement source) | yes | **ON** |
| 231 | otx.alienvault.com | Structured data / API | yes (URLHAUS_AUTH_KEY, OTX_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 232 | Our World in Data (ourworldindata.org) | Structured data / API | no | CC BY 4.0 for the dataset unless the dataset page states otherwise | yes | **ON** |
| 233 | Our World in Data (owid-public.owid.io) | Structured data / API | no | CC BY 4.0 for the dataset unless the dataset page states otherwise | yes | **ON** |
| 234 | overpass-api.de | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 235 | patents.google.com | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 236 | petrobangla.org.bd | Structured data / API | no | Unconfirmed | unclear | **ON** |
| 237 | ph.usembassy.gov | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 238 | phys.org | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 239 | pk.usembassy.gov | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 240 | pl.usembassy.gov | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 241 | pncp.gov.br | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 242 | polymarket.com | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 243 | portal.korem.kz | Structured data / API | no | Unconfirmed | unclear | **ON** |
| 244 | portwatch.imf.org | Structured data / API | yes (EIA_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 245 | precios.maga.gob.gt | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 246 | pro-api.coingecko.com | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 247 | production.dataviz.cnn.io | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 248 | public-api.prozorro.gov.ua | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 249 | public.govdelivery.com | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 250 | publicacionexterna.azurewebsites.net | Structured data / API | yes (EIA_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 251 | qevdnlpgjxpwusesmtpx.supabase.co | Structured data / API | yes (SUPABASE_ANON_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 252 | query.sse.com.cn | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 253 | radar.cloudflare.com | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 254 | railway.instatus.com | Service status | no | Provider terms for this service-status endpoint; verify before redistribution | unclear | **ON** |
| 255 | raw.githubusercontent.com | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 256 | ReliefWeb (UN OCHA) (api.reliefweb.int) | Structured data / API | no | UN OCHA/ReliefWeb terms | unclear | **ON** |
| 257 | reliefweb.int | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 258 | Reporters Without Borders (RSF) (rsf.org) | Structured data / API | no | RSF terms; attribution required | unclear | **ON** |
| 259 | Safecast (api.safecast.org) | Structured data / API | no | Safecast data/API terms; verify dataset license by endpoint | unclear | **ON** |
| 260 | sanctionslistservice.ofac.treas.gov | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 261 | SaskAlert (emergencyalert.saskatchewan.ca) | Structured data / API | no | Public SaskAlert mobile JSON at /sapublic/feed.json plus same-host CAP 1.2 JSON details. Government of Saskat… | unclear | **ON** |
| 262 | schema.org | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 263 | sealevel.nasa.gov | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 264 | search.worldbank.org | Structured data / API | yes (SAM_GOV_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 265 | SEC (www.sec.gov) | Feed + structured data | no | U.S. government public data; SEC terms apply | yes | **ON** |
| 266 | SEC EDGAR (data.sec.gov) | Structured data / API | no | U.S. government public data; SEC terms apply | yes | **ON** |
| 267 | SEC EDGAR Full-Text Search (efts.sec.gov) | Structured data / API | no | U.S. government public data; SEC terms apply | yes | **ON** |
| 268 | sedeaplicaciones.minetur.gob.es | Structured data / API | yes (EIA_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 269 | SerpAPI (serpapi.com) | Structured data / API | no | SerpAPI terms | unclear | **ON** |
| 270 | services7.arcgis.com | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 271 | services9.arcgis.com | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 272 | severeweather.wmo.int | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 273 | sg.usembassy.gov | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 274 | sh.dataspace.copernicus.eu | Structured data / API | yes (CDSE_CLIENT_ID, CDSE_CLIENT_SECRET) | Copernicus Sentinel data policy: free, full and open access, including commercial use and redistribution, wit… | yes | **ON** |
| 275 | Shanghai Financial Portal (jrj.sh.gov.cn) | Structured data / API | no | Shanghai Financial Portal copyright statement section 2 (https://jrj.sh.gov.cn/BQSM/index.html), reviewed 202… | unclear | **ON** |
| 276 | sidra.ibge.gov.br | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 277 | sidra.ibge.gov.br (apisidra.ibge.gov.br) | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 278 | simaniger.net | Structured data / API | no | SIMA Niger asks for the citation "SIMA Niger" and to be contacted before commercial use or mass extraction; p… | unclear | **ON** |
| 279 | simpleflying.com | Structured data / API | yes (ICAO_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 280 | slack-status.com | Service status | no | Provider terms for this service-status endpoint; verify before redistribution | unclear | **ON** |
| 281 | SlideRule Earth (sliderule.slideruleearth.io) | Structured data / API | no | Public NASA-funded processing service; output carries the source dataset terms (ICESat-2 ATL13 and ATL06, NSI… | unclear | **ON** |
| 282 | SlideRule Earth (slideruleearth.io) | Structured data / API | no | Public NASA-funded processing service; output carries the source dataset terms (ICESat-2 ATL13 and ATL06, NSI… | unclear | **ON** |
| 283 | stat.gov.kg | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 284 | stat.gov.kz | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 285 | stat.ripe.net | Structured data / API | no | RIPEstat Service Terms section 3.3: commercial reuse and redistribution require prior written RIPE NCC permis… | unclear | **ON** |
| 286 | stat.uz | Structured data / API | no | CC BY 4.0 (stat.uz site footer and ODI open-data certificate); a link to www.stat.uz is required | yes | **ON** |
| 287 | stat.uz (api.siat.stat.uz) | Structured data / API | no | CC BY 4.0 (stat.uz site footer and ODI open-data certificate); a link to www.stat.uz is required | yes | **ON** |
| 288 | Statistics Canada (www150.statcan.gc.ca) | Structured data / API | no | Statistics Canada Open Licence (Open Government Licence — Canada); use, reproduce, publish, freely distribute… | yes | **ON** |
| 289 | stats.bis.org | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 290 | status.circleci.com | Service status | no | Provider terms for this service-status endpoint; verify before redistribution | unclear | **ON** |
| 291 | status.claude.com | Service status | no | Provider terms for this service-status endpoint; verify before redistribution | unclear | **ON** |
| 292 | status.cloud.google.com | Service status | no | Provider terms for this service-status endpoint; verify before redistribution | unclear | **ON** |
| 293 | status.datadoghq.com | Service status | no | Provider terms for this service-status endpoint; verify before redistribution | unclear | **ON** |
| 294 | status.digitalocean.com | Service status | no | Provider terms for this service-status endpoint; verify before redistribution | unclear | **ON** |
| 295 | status.gitlab.com | Service status | no | Provider terms for this service-status endpoint; verify before redistribution | unclear | **ON** |
| 296 | status.npmjs.org | Service status | no | Provider terms for this service-status endpoint; verify before redistribution | unclear | **ON** |
| 297 | status.openai.com | Service status | no | Provider terms for this service-status endpoint; verify before redistribution | unclear | **ON** |
| 298 | status.render.com | Service status | no | Provider terms for this service-status endpoint; verify before redistribution | unclear | **ON** |
| 299 | status.sentry.io | Service status | no | Provider terms for this service-status endpoint; verify before redistribution | unclear | **ON** |
| 300 | status.stripe.com | Service status | no | Provider terms for this service-status endpoint; verify before redistribution | unclear | **ON** |
| 301 | status.supabase.com | Service status | no | Provider terms for this service-status endpoint; verify before redistribution | unclear | **ON** |
| 302 | status.twilio.com | Service status | no | Provider terms for this service-status endpoint; verify before redistribution | unclear | **ON** |
| 303 | storage.data.gov.my | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 304 | storage.dosm.gov.my | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 305 | storage.eop.bg | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 306 | SWF Institute (www.swfinstitute.org) | Structured data / API | no | Provider terms; attribution and redistribution require review | unclear | **ON** |
| 307 | tcb.gov.bd | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 308 | TeleGeography Submarine Cable Map (www.submarinecablemap.com) | Structured data / API | no | TeleGeography proprietary/provider terms | unclear | **ON** |
| 309 | tenders.go.ke | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 310 | tenders.procurement.gov.ge | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 311 | th.usembassy.gov | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 312 | thepointsguy.com | Structured data / API | yes (ICAO_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 313 | thinkglobalhealth.github.io | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 314 | tools.cdc.gov | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 315 | Toronto Police Service (services.arcgis.com) | Structured data / API | no | Open Government Licence – Ontario as published on the TPS Calls for Service Experience item a22f5295933e48a5b… | yes | **ON** |
| 316 | Toronto Police Service Open Data (data.tps.ca) | Structured data / API | no | Custom licence based on the Open Government Licence - Ontario. The Major Crime Indicators FeatureServer (serv… | yes | **ON** |
| 317 | Toronto Police Service Open Data (www.tps.ca) | Structured data / API | no | Custom licence based on the Open Government Licence - Ontario. The Major Crime Indicators FeatureServer (serv… | yes | **ON** |
| 318 | Toronto Transit Commission (TTC) GTFS-RT (gtfsrt.ttc.ca) | Structured data / API | no | CKAN package_show for ttc-gtfs-realtime-gtfs-rt: license_id=notspecified, isopen=false (https://ckan0.cf.open… | yes | **ON** |
| 319 | TradingView (scanner.tradingview.com) | Structured data / API | no | TradingView terms; the screener scan endpoint is undocumented and redistribution requires review | unclear | **ON** |
| 320 | travel.state.gov | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 321 | U.S. Bureau of Economic Analysis (BEA) (apps.bea.gov) | Structured data / API | yes (FRED_API_KEY) | U.S. government public-domain release schedule | yes | **ON** |
| 322 | ua.usembassy.gov | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 323 | ucdpapi.pcr.uu.se | Structured data / API | yes (UCDP_ACCESS_TOKEN) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 324 | ugandacoffee.go.ug | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 325 | uis.unesco.org | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 326 | UNDP Human Development Report (hdr.undp.org) | Structured data / API | no | UNDP data terms; dataset-specific license applies | unclear | **ON** |
| 327 | United Nations Population Division (population.un.org) | Structured data / API | no | UN World Population Prospects 2024 is licensed under CC BY 3.0 IGO. | yes | **ON** |
| 328 | unstats.un.org | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 329 | urlhaus-api.abuse.ch | Structured data / API | yes (URLHAUS_AUTH_KEY, OTX_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 330 | US Restricted Parties feed (Tensorust LLC) (release-assets.githubusercontent.com) | Structured data / API | no | CC BY 4.0 (Creative Commons Attribution 4.0 International) | yes | **ON** |
| 331 | USDA FAS PSD (api.fas.usda.gov) | Structured data / API | yes (USDA_FAS_PSD_API_KEY, USDA_FAS_API_KEY) | U.S. government public-domain PSD Open Data | yes | **ON** |
| 332 | USGS ScienceBase (Mineral Commodity Summaries) (www.sciencebase.gov) | Structured data / API | no | U.S. government public-domain mineral statistics (USGS MCS data release) | yes | **ON** |
| 333 | USPTO Open Data Portal (api.uspto.gov) | Structured data / API | no | U.S. government public data; USPTO terms apply | yes | **ON** |
| 334 | USPTO Open Data Portal (data.uspto.gov) | Structured data / API | no | U.S. government public data; USPTO terms apply | yes | **ON** |
| 335 | VIA Rail Tracker (unofficial) (tsimobile.viarail.ca) | Structured data / API | no | VIA Rail Site Terms prohibit commercial use of the Site (https://www.viarail.ca/en/terms-and-conditions). Dev… | yes | **ON** |
| 336 | viewfromthewing.com | Structured data / API | yes (ICAO_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 337 | Vision of Humanity / Global Peace Index (www.visionofhumanity.org) | Structured data / API | no | Vision of Humanity terms; attribution required | unclear | **ON** |
| 338 | vn.usembassy.gov | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 339 | wabi-europe-north-b-api.analysis.windows.net | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 340 | web.archive.org | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 341 | Wikidata (query.wikidata.org) | Structured data / API | no | Creative Commons CC0 1.0 Universal | yes | **ON** |
| 342 | wingbits.com (customer-api.wingbits.com) | Structured data / API | yes (OPENSKY_CLIENT_ID, OPENSKY_CLIENT_SECRET) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 343 | wingbits.com (ecs-api.wingbits.com) | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 344 | wits.worldbank.org | Structured data / API | no | UNCTAD TRAINS tariff data served through the World Bank WITS API; redistribution to paying API customers conf… | unclear | **ON** |
| 345 | World Air Quality Index (WAQI) (api.waqi.info) | Structured data / API | yes (OPENAQ_API_KEY, WAQI_API_KEY) | WAQI API terms; attribution required | unclear | **ON** |
| 346 | World Bank Open Data (api.worldbank.org) | Structured data / API | no | World Development Indicators are licensed under CC BY 4.0. UNESCO UIS indicators mirrored through WDI also re… | yes | **ON** |
| 347 | World Bank Open Data (datacatalogfiles.worldbank.org) | Structured data / API | no | Worldwide Governance Indicators: Creative Commons Attribution 4.0 (CC BY 4.0). | yes | **ON** |
| 348 | ws.cso.ie | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 349 | www.aaii.com | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 350 | www.afro.who.int | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 351 | www.anp.tl | Structured data / API | no | Unconfirmed | unclear | **ON** |
| 352 | www.app.gov.al | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 353 | www.armeps.am | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 354 | www.aviationpros.com | Structured data / API | yes (ICAO_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 355 | www.aviationweek.com | Structured data / API | yes (ICAO_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 356 | www.bankofengland.co.uk | Feed + structured data | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 357 | www.bi.go.id | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 358 | www.cac.gov.cn | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 359 | www.caiso.com | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 360 | www.carbonbrief.org | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 361 | www.cbp.gov | Structured data / API | no | US government public-domain work unless otherwise noted. Copyright notice reviewed 2026-10-19 for the Nationw… | yes | **ON** |
| 362 | www.cbr.ru | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 363 | www.cbsl.gov.lk | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 364 | www.chinamoney.com.cn | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 365 | www.cidrap.umn.edu | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 366 | www.climatecentral.org | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 367 | www.cloudflarestatus.com | Service status | no | Provider terms for this service-status endpoint; verify before redistribution | unclear | **ON** |
| 368 | www.coes.org.pe | Structured data / API | no | Unconfirmed | unclear | **ON** |
| 369 | www.comcom.govt.nz | Structured data / API | yes (EIA_API_KEY) | Creative Commons Attribution 4.0 International (https://www.comcom.govt.nz/using-our-website/copyright/) | yes | **ON** |
| 370 | www.contractsfinder.service.gov.uk | Structured data / API | yes (SAM_GOV_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 371 | www.da.gov.ph | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 372 | www.datos.gov.co | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 373 | www.dockerstatus.com | Service status | no | Provider terms for this service-status endpoint; verify before redistribution | unclear | **ON** |
| 374 | www.ecb.europa.eu | Feed + structured data | yes (FRED_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 375 | www.ecdc.europa.eu | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 376 | www.economia-sniim.gob.mx | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 377 | www.eia.gov | Feed + structured data | yes (EIA_API_KEY) | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 378 | www.epdk.gov.tr | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 379 | www.erb.org.zm | Structured data / API | no | Unconfirmed | unclear | **ON** |
| 380 | www.eskom.co.za | Structured data / API | no | Site terms apply; open data licence unconfirmed | unclear | **ON** |
| 381 | www.euronews.com | Feed + structured data | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 382 | www.fao.org | Feed + structured data | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 383 | www.federalreserve.gov | Feed + structured data | yes (FRED_API_KEY) | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 384 | www.flightglobal.com | Structured data / API | yes (ICAO_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 385 | www.gdacs.org | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 386 | www.geostat.ge | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 387 | www.gets.govt.nz | Structured data / API | yes (SAM_GOV_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 388 | www.githubstatus.com | Service status | no | Provider terms for this service-status endpoint; verify before redistribution | unclear | **ON** |
| 389 | www.google.com | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 390 | www.gov.br | Structured data / API | yes (EIA_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 391 | www.gov.uk | Feed + structured data | yes (EIA_API_KEY) | GOV.UK Open Government Licence v3.0 for Home Office small-boat arrival statistics; other publishers on this h… | yes | **ON** |
| 392 | www.gub.uy | Structured data / API | no | Unconfirmed | unclear | **ON** |
| 393 | www.handybulk.com | Structured data / API | yes (WTO_API_KEY, FRED_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 394 | www.iea.org | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 395 | www.jodidata.org | Structured data / API | yes (EIA_API_KEY) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 396 | www.jodidata.org (api.publisher.jodidata.org) | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 397 | www.miit.gov.cn | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 398 | www.mnd.gov.tw | Structured data / API | yes (X_BEARER_TOKEN) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 399 | www.mod.go.jp | Structured data / API | yes (X_BEARER_TOKEN) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 400 | www.mof.go.jp | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 401 | www.nabc.go.th | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 402 | www.ncei.noaa.gov | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 403 | www.netlifystatus.com | Service status | no | Provider terms for this service-status endpoint; verify before redistribution | unclear | **ON** |
| 404 | www.newyorkfed.org | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 405 | www.notion-status.com | Service status | no | Provider terms for this service-status endpoint; verify before redistribution | unclear | **ON** |
| 406 | www.ocpv-ci.com | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 407 | www.onagri.nat.tn | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 408 | www.opec.org | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 409 | www.oref.org.il | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 410 | www.osinergmin.gob.pe | Structured data / API | no | Unconfirmed (no licence stated on the SCOP daily price register CSV; checked 2026-11-30) | unclear | **ON** |
| 411 | www.pbc.gov.cn | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 412 | www.pbs.gov.pk | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 413 | www.pizzint.watch | Structured data / API | yes (ACLED_EMAIL, ACLED_PASSWORD) | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 414 | www.qatarenergy.qa | Structured data / API | no | Unconfirmed | unclear | **ON** |
| 415 | www.rba.gov.au | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 416 | www.reddit.com | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 417 | www.replicatestatus.com | Service status | no | Provider terms for this service-status endpoint; verify before redistribution | unclear | **ON** |
| 418 | www.safe.gov.cn | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 419 | www.samr.gov.cn | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 420 | www.smartraveller.gov.au | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 421 | www.sonabhy.bf | Structured data / API | no | Unconfirmed | unclear | **ON** |
| 422 | www.sonabhy.bf (king-prawn-app-6bsvl.ondigitalocean.app) | Structured data / API | no | Unconfirmed | unclear | **ON** |
| 423 | www.spdrgoldshares.com | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 424 | www.statcan.gc.ca | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 425 | www.stats.gov.cn | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 426 | www.stats.gov.sa | Structured data / API | no | GASTAT Use Policy section 1.2.2: open data may be reused with attribution to GASTAT as the official source, a… | unclear | **ON** |
| 427 | www.szse.cn | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 428 | www.techmeme.com | Feed + structured data | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 429 | www.theguardian.com | Feed + structured data | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 430 | www.unep.org | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 431 | www.unognewsroom.org | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 432 | www.vercel-status.com | Service status | no | Provider terms for this service-status endpoint; verify before redistribution | unclear | **ON** |
| 433 | www.viwanda.go.tz | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 434 | www.weather.gov.hk | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 435 | www.who.int | Feed + structured data | no | Provider terms for this feed publisher; verify before redistribution | unclear | **ON** |
| 436 | www.worldbank.org | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 437 | www.zera.co.zw | Structured data / API | no | Unconfirmed | unclear | **ON** |
| 438 | www.zoomstatus.com | Service status | no | Provider terms for this service-status endpoint; verify before redistribution | unclear | **ON** |
| 439 | www2.moeaea.gov.tw | Structured data / API | yes (EIA_API_KEY) | Taiwan government website open data declaration (www2.moeaea.gov.tw/oil111/opendataannouncement, read 2026-11… | unclear | **ON** |
| 440 | wwwmobile.caiso.com | Structured data / API | no | California ISO public website terms. Use factual emergency notice types and times. | unclear | **ON** |
| 441 | wwwnc.cdc.gov | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
| 442 | X API (api.x.com) | Structured data / API | no | X Developer Agreement and Policy; ingest and retain only allowed fields and honor deletion, protection, and w… | unclear | **ON** |
| 443 | your-app.convex.site | Structured data / API | no | Provider terms for this upstream API/dataset; verify before redistribution | unclear | **ON** |
