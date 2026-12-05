# C-LAB Geo Desk

Geopolitical and market-moving events on one map, part of [CLABDESK.COM](https://clabdesk.com).
Live at **https://geo.clabdesk.com**.

> **Built on the open-source [World Monitor](https://github.com/koala73/worldmonitor) project by Elie Habib · AGPL-3.0.**
> This repository is a modified version. See [NOTICE.md](NOTICE.md) for what changed and
> [UPSTREAM_README.md](UPSTREAM_README.md) for the original project documentation.

> המידע לצורכי מידע בלבד ואינו מהווה ייעוץ השקעות או המלצה
> Information only. Not investment advice or a recommendation.

## Run it

```bash
cp .env.example .env          # set the 4 required secrets (openssl rand -hex 32)
docker compose up -d --build  # http://localhost:3000
```

Optional AI: set `AI_BASE_URL`, `AI_API_KEY`, `AI_MODEL` (any OpenAI-compatible API),
or run the bundled Ollama with `docker compose --profile ollama up -d`.

Production on a VPS with HTTPS: [DEPLOY.md](DEPLOY.md).

## Where things live

| What | File |
|---|---|
| Product name, URLs, repo links | `brand.config.json` |
| Colours, fonts, radii, logo paths | `src/theme/theme.json` (logos in `public/brand/`) |
| Panels and data sources on/off | `feature-flags.json` |
| Source licensing review | `DATA_SOURCES_COMPLIANCE.md` |
| Translations still in English | `TODO_TRANSLATIONS.md` |

## Licence

Upstream copyright notice, kept as published:

> Copyright (C) 2026 Elie Habib. All rights reserved.


AGPL-3.0-only, same as upstream ([LICENSE](LICENSE)). If you run a modified copy as a
network service, you must offer its source to users, as this site does in its footer.
