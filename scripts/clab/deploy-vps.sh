#!/usr/bin/env bash
# C-LAB Geo Desk: one-shot install/update on a fresh Ubuntu VPS (run as root).
#
#   curl -fsSL https://raw.githubusercontent.com/Carbela1/clab-geo-desk/clab/rebrand/scripts/clab/deploy-vps.sh | bash
#
# Optional env: DOMAIN (default geo.clabdesk.com), BRANCH (default clab/rebrand),
# APP_DIR (default /opt/clab-geo-desk). Re-running it updates the install.
# Secrets are generated on the server into .env (chmod 600) and never leave it.
set -euo pipefail

DOMAIN="${DOMAIN:-geo.clabdesk.com}"
BRANCH="${BRANCH:-clab/rebrand}"
APP_DIR="${APP_DIR:-/opt/clab-geo-desk}"
REPO="${REPO:-https://github.com/Carbela1/clab-geo-desk.git}"

log() { printf '\n\033[1;36m== %s\033[0m\n' "$*"; }
die() { printf '\n\033[1;31mERROR: %s\033[0m\n' "$*" >&2; exit 1; }

[ "$(id -u)" -eq 0 ] || die "run as root"

log "Ports 80/443 must be free (or already ours)"
if ss -ltnp | grep -E ':(80|443)\s' | grep -vq 'docker-proxy'; then
  ss -ltnp | grep -E ':(80|443)\s' || true
  die "another program is using port 80 or 443; stop it first"
fi

log "System packages, firewall, Docker"
export DEBIAN_FRONTEND=noninteractive
apt-get update -q
apt-get install -yq ca-certificates curl git ufw openssl dnsutils
command -v docker >/dev/null || curl -fsSL https://get.docker.com | sh
ufw allow OpenSSH >/dev/null; ufw allow 80/tcp >/dev/null; ufw allow 443/tcp >/dev/null; ufw allow 443/udp >/dev/null
ufw --force enable >/dev/null

if ! command -v node >/dev/null || [ "$(node -p 'process.versions.node.split(".")[0]')" -lt 24 ]; then
  log "Node 24 for the host-side seeders"
  curl -fsSL https://deb.nodesource.com/setup_24.x | bash - >/dev/null
  apt-get install -yq nodejs
fi

log "Code ($BRANCH)"
if [ -d "$APP_DIR/.git" ]; then
  git -C "$APP_DIR" fetch -q origin "$BRANCH"
  git -C "$APP_DIR" checkout -q "$BRANCH"
  git -C "$APP_DIR" reset -q --hard "origin/$BRANCH"
else
  git clone -q --branch "$BRANCH" "$REPO" "$APP_DIR"
fi
cd "$APP_DIR"

log "Environment (.env stays on this server)"
if [ ! -f .env ]; then
  cp .env.example .env
  for k in REDIS_PASSWORD REDIS_TOKEN RELAY_SHARED_SECRET WM_SESSION_SECRET; do
    v="$(openssl rand -hex 32)"
    if grep -q "^$k=" .env; then sed -i "s#^$k=.*#$k=$v#" .env; else echo "$k=$v" >> .env; fi
  done
  printf 'WM_TRUSTED_PROXY_CIDRS=172.16.0.0/12\nWORLDMONITOR_PUBLIC_HTTPS=1\n' >> .env
fi
chmod 600 .env

log "Caddy (HTTPS for $DOMAIN)"
cat > Caddyfile <<EOF
$DOMAIN {
    encode zstd gzip
    reverse_proxy worldmonitor:8080
    header {
        Strict-Transport-Security "max-age=31536000; includeSubDomains"
        -Server
    }
}
EOF
cat > docker-compose.override.yml <<'EOF'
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
EOF

log "DNS check"
PUBLIC_IP="$(curl -fsS4 https://api.ipify.org || true)"
DNS_IP="$(dig +short A "$DOMAIN" | tail -1 || true)"
echo "server IPv4: ${PUBLIC_IP:-unknown}   $DOMAIN -> ${DNS_IP:-<no A record>}"
[ -n "$DNS_IP" ] && [ "$DNS_IP" = "$PUBLIC_IP" ] || echo "WARNING: DNS does not point here yet; HTTPS will start once it does."

log "Build and start (first build ~5-10 min)"
docker compose up -d --build
docker image prune -f >/dev/null

log "Seeder dependencies (host-side Node)"
npm ci --no-audit --no-fund --loglevel=error

log "Seeders: cron every 30 min (first run in background)"
CRON_LINE="*/30 * * * * cd $APP_DIR && ./scripts/run-seeders.sh >> /var/log/clab-seeders.log 2>&1"
# Fresh server: root has no crontab, so `crontab -l` and grep both exit 1; with pipefail that
# aborted the installer here. Tolerate the empty case.
( { crontab -l 2>/dev/null || true; } | { grep -v 'run-seeders.sh' || true; }; echo "PATH=/usr/local/bin:/usr/bin:/bin"; echo "$CRON_LINE" ) | awk '!seen[$0]++' | crontab -
nohup ./scripts/run-seeders.sh >> /var/log/clab-seeders.log 2>&1 &

log "Health"
for i in $(seq 1 30); do
  if curl -fsS 'http://127.0.0.1:3000/api/health?compact=1' >/dev/null 2>&1; then break; fi
  sleep 5
done
docker compose ps
curl -s 'http://127.0.0.1:3000/api/health?compact=1' | head -c 300; echo
echo
echo "Done. Open https://$DOMAIN (certificate is issued on first request once DNS points here)."
