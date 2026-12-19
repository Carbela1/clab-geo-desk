# Deploy C-LAB Geo Desk to geo.clabdesk.com

One VPS, Docker Compose, Caddy for automatic HTTPS. No login. About 30 minutes.

## 1. What you need

| Item | Choice | Monthly cost (excl. VAT) |
|---|---|---|
| VPS | Hetzner Cloud **CX43** (8 vCPU, 16 GB RAM, 160 GB NVMe, 20 TB traffic), Ubuntu 24.04, location FSN/NBG/HEL | **€16.49** incl. IPv4 (prices after Hetzner's 15 June 2026 adjustment) |
| Backups | Hetzner automatic backups (20% of server price) | €3.30 |
| Domain | `clabdesk.com` already owned; one DNS record | €0 |
| TLS | Let's Encrypt via Caddy | €0 |
| AI (optional) | Pay-per-use OpenAI-compatible API, or Ollama on the box | €0 to ~€10 at low traffic |
| **Total** | | **≈ €20 / month** + optional AI |

Smaller box: **CX33** (4 vCPU / 8 GB, €8.99) runs the stack, but the 300+ seeders
and Redis are tight in 8 GB. If you want Ollama on the same box, take **CX53**
(16 vCPU / 32 GB, €29.99) and a small model (`llama3.1:8b`); CPU inference is slow,
so a hosted API is the better default. Hetzner listed some CX sizes as temporarily
unavailable in some locations; any 8 vCPU / 16 GB x86 VPS works the same way.

## 2. DNS

At your DNS provider for `clabdesk.com`, add:

| Type | Name | Value | TTL |
|---|---|---|---|
| A | `geo` | `<VPS IPv4>` | 300 |
| AAAA | `geo` | `<VPS IPv6>` (optional) | 300 |

If the zone is on Cloudflare, set the record to **DNS only** (grey cloud) for the
first certificate issue; you can turn the proxy on afterwards with SSL mode "Full (strict)".

Check: `dig +short geo.clabdesk.com` returns the VPS IP.

## 3. Server setup (run as root on the VPS)

```bash
# Updates, firewall, Docker
apt-get update && apt-get -y upgrade
apt-get install -y ca-certificates curl git ufw
curl -fsSL https://get.docker.com | sh
ufw allow OpenSSH && ufw allow 80/tcp && ufw allow 443/tcp && ufw allow 443/udp && ufw --force enable

# Node 24 for the host-side seeders
curl -fsSL https://deb.nodesource.com/setup_24.x | bash - && apt-get install -y nodejs

# Code
mkdir -p /opt && cd /opt
git clone https://github.com/Carbela1/clab-geo-desk.git
cd clab-geo-desk
git checkout main
```

## 4. Environment

```bash
cp .env.example .env
for k in REDIS_PASSWORD REDIS_TOKEN RELAY_SHARED_SECRET WM_SESSION_SECRET; do
  sed -i "s#^$k=.*#$k=$(openssl rand -hex 32)#" .env
done
chmod 600 .env
nano .env   # optional: AI_BASE_URL / AI_API_KEY / AI_MODEL, data keys (FRED, EIA, NASA FIRMS ...)
```

| Variable | Required | Notes |
|---|---|---|
| `REDIS_PASSWORD`, `REDIS_TOKEN`, `RELAY_SHARED_SECRET`, `WM_SESSION_SECRET` | yes | random, generated above |
| `AI_BASE_URL`, `AI_API_KEY`, `AI_MODEL` | no | OpenAI-compatible; powers country briefs, AI insights, summaries |
| `OLLAMA_API_URL`, `OLLAMA_MODEL` | no | fallback; `http://ollama:11434` with `--profile ollama` |
| `WM_TRUSTED_PROXY_CIDRS` | yes behind Caddy | set to `172.16.0.0/12` so client IPs from Caddy are trusted |
| `WORLDMONITOR_PUBLIC_HTTPS` | yes behind Caddy | `1` (marks cookies Secure) |
| `WM_PORT` | no | keep `3000`; bound to localhost by the override below |
| data keys (`FRED_API_KEY`, `EIA_API_KEY`, `NASA_FIRMS_API_KEY`, `AISSTREAM_API_KEY`, ...) | no | each fills more panels; check `DATA_SOURCES_COMPLIANCE.md` before adding a commercial-tier key |

```bash
cat >> .env <<'EOF'
WM_TRUSTED_PROXY_CIDRS=172.16.0.0/12
WORLDMONITOR_PUBLIC_HTTPS=1
EOF
```

## 5. Caddy (HTTPS) + bind the app to localhost

Create `docker-compose.override.yml` (gitignored) next to `docker-compose.yml`:

```yaml
services:
  worldmonitor:
    ports: !override
      - "127.0.0.1:3000:8080"
  caddy:
    image: caddy:2
    container_name: clab-caddy
    restart: unless-stopped
    ports:
      - "80:80"
      - "443:443"
      - "443:443/udp"
    volumes:
      - ./Caddyfile:/etc/caddy/Caddyfile:ro
      - caddy-data:/data
      - caddy-config:/config
    depends_on:
      - worldmonitor
volumes:
  caddy-data:
  caddy-config:
```

Create `Caddyfile`:

```
geo.clabdesk.com {
    encode zstd gzip
    reverse_proxy worldmonitor:8080
    header {
        Strict-Transport-Security "max-age=31536000; includeSubDomains"
        -Server
    }
    log {
        output stdout
        format console
    }
}
```

## 6. Start

```bash
docker compose up -d --build          # first build takes ~5-10 min
docker compose ps                     # 5 containers: worldmonitor, ais-relay, redis, redis-rest, caddy
curl -sI https://geo.clabdesk.com | head -1        # HTTP/2 200
curl -s 'http://127.0.0.1:3000/api/health?compact=1' | head -c 300
```

Optional local LLM: `docker compose --profile ollama up -d && docker exec clab-ollama ollama pull llama3.1:8b`,
then set `OLLAMA_API_URL=http://ollama:11434` in `.env` and `docker compose up -d`.

## 7. Seed data (cron)

The panels stay empty until the seeders run. They run on the host and write to Redis
through the REST proxy on `127.0.0.1:8079`. Each one goes through the source guard
(`scripts/clab/source-guard.mjs`), so switched-off sources are never called.

```bash
cd /opt/clab-geo-desk && ./scripts/run-seeders.sh        # first run, ~10-20 min
crontab -e
# add:
PATH=/usr/local/bin:/usr/bin:/bin
*/30 * * * * cd /opt/clab-geo-desk && ./scripts/run-seeders.sh >> /var/log/clab-seeders.log 2>&1
```

## 8. Updates

```bash
cd /opt/clab-geo-desk && git pull && docker compose up -d --build && docker image prune -f
```

The footer's **Source code** link must point at the exact code you run (AGPL §13).
If you deploy uncommitted changes, push them to the public repo first.

## 9. Verify after deploy

- `https://geo.clabdesk.com` loads in Hebrew, right-to-left; `EN` in the header switches to English.
- Footer shows the AGPL line with a working **Source code** link and the HE + EN disclaimer.
- Browser devtools → Network: no request to any `*.worldmonitor.app` host.
- `https://geo.clabdesk.com/404-test` shows the branded 404 page with the same footer.
- `docker compose logs worldmonitor | grep clab-source-guard` lists only blocked switched-off sources.

## 10. Rollback

```bash
cd /opt/clab-geo-desk && git log --oneline -5
git checkout <previous-commit> && docker compose up -d --build
```

Redis data lives in the `redis-data` volume and survives rebuilds.
