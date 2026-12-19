# =============================================================================
# World Monitor — Docker Image
# =============================================================================
# Multi-stage build:
#   builder       — installs deps, compiles TS handlers, builds Vite frontend
#   runtime-deps  — installs only packages needed by unbundled raw JS handlers
#   final         — nginx (static) + node (API) under supervisord
# =============================================================================

# ── Stage 1: Builder ─────────────────────────────────────────────────────────
# Runs on the build host's own architecture: everything it hands to later stages
# (dist/, api/, data/, the sidecar) is plain JS and HTML, and npm ci, tsc and
# vite crash or crawl under QEMU when a multi-platform build targets arm64.
FROM --platform=$BUILDPLATFORM node:24-alpine@sha256:116b800c3754b440ee0aa3ed2f20f5bf3d99a554bfd9adeea09ea8017f6e85f5 AS builder

WORKDIR /app
ENV npm_config_install_links=true

# Install root dependencies (layer-cached until package.json changes)
COPY package.json package-lock.json ./
COPY vendor/braces/ ./vendor/braces/
COPY scripts/vendor/deepmerge/ ./scripts/vendor/deepmerge/
COPY vendor/stream-json/ ./vendor/stream-json/
COPY vendor/vercel-og/ ./vendor/vercel-og/
RUN npm ci --ignore-scripts

COPY vendor/ ./vendor/

# Copy full source
COPY . .

# C-LAB Geo Desk: upstream marketing/SEO pages (crawlable corpus, sitemap, /pro)
# are not built.

# Generated inventory modules are intentionally untracked. Recreate them in
# the clean image context before handlers import or bundle them.
RUN node scripts/generate-inventory-facts.mjs

# Compile TypeScript API handlers → self-contained ESM bundles
# Output is api/**/*.js alongside the source .ts files
RUN node docker/build-handlers.mjs

# Build-time switches, read by Vite as VITE_* env during the build.
ARG VITE_LIVE_MEDIA_PANELS_ENABLED=true
ARG VITE_COUNTRY_OVERRIDES_URL=/data/country-boundary-overrides.geojson
ARG VITE_PMTILES_URL
ENV VITE_ANALYTICS_ENABLED=false

# Build the Vite frontend (outputs to dist/)
# Skip blog build — blog-site has its own deps not installed here
RUN NODE_OPTIONS=--max-old-space-size=5120 npx tsc && NODE_OPTIONS=--max-old-space-size=5120 npx vite build \
    && rm -rf dist/.well-known  # C-LAB: upstream agent/MCP/API metadata is not served
# C-LAB Geo Desk standalone widgets (/widget): own build, own chunk graph.
RUN NODE_OPTIONS=--max-old-space-size=5120 npx vite build --config vite.widget.config.ts && test -s dist/widget/widget.html
# docker/nginx.conf's error_page points 5xx at /500.html; if the copy ever
# breaks, nginx silently falls back to its stock error page.
RUN test -s dist/500.html

# ── Stage 2: Runtime dependencies ───────────────────────────────────────────
FROM node:24-alpine@sha256:116b800c3754b440ee0aa3ed2f20f5bf3d99a554bfd9adeea09ea8017f6e85f5 AS runtime-deps

WORKDIR /app

# Keep the runtime dependency set deliberately smaller than the app's full
# production graph. The raw api/*.js handlers are not bundled by
# docker/build-handlers.mjs, so they still need these package imports at
# runtime, but the frontend/server-only production deps do not belong in the
# final image.
COPY docker/runtime-package.json ./package.json
COPY docker/runtime-package-lock.json ./package-lock.json
RUN npm ci --omit=dev --omit=optional --ignore-scripts

# ── Stage 3: Runtime ─────────────────────────────────────────────────────────
FROM node:24-alpine@sha256:116b800c3754b440ee0aa3ed2f20f5bf3d99a554bfd9adeea09ea8017f6e85f5 AS final

# nginx + supervisord, the non-root user, and the writable dirs it needs.
# /app is created here, owned by appuser, and every COPY into it below sets
# the owner with --chown. A trailing `chown -R /app` would instead rewrite the
# whole tree (node_modules included) into a new layer on every build.
RUN apk add --no-cache nginx supervisor gettext && \
    addgroup -S appgroup && adduser -S appuser -G appgroup && \
    mkdir -p /app /tmp/nginx-client-body /tmp/nginx-proxy /tmp/nginx-fastcgi \
             /tmp/nginx-uwsgi /tmp/nginx-scgi /var/log/supervisor && \
    chown -R appuser:appgroup /app /tmp/nginx-client-body /tmp/nginx-proxy \
             /tmp/nginx-fastcgi /tmp/nginx-uwsgi /tmp/nginx-scgi /var/log/supervisor \
             /var/lib/nginx /var/log/nginx

WORKDIR /app
ENV LOCAL_API_RESOURCE_DIR=/app

# The COPYs below run from least to most often changed, so a source edit
# rebuilds only the last few layers.

# Minimal runtime node_modules — required by raw .js handlers that aren't
# bundled by build-handlers.mjs. Without this the Node sidecar dispatches
# those routes, fails to resolve package imports like @upstash/ratelimit,
# and returns 502 "missing dependency".
COPY --from=runtime-deps --chown=appuser:appgroup /app/node_modules ./node_modules

# Nginx + supervisord configs
COPY docker/nginx.conf /etc/nginx/nginx.conf.template
COPY docker/supervisord.conf /etc/supervisor/conf.d/worldmonitor.conf
COPY --chown=appuser:appgroup --chmod=755 docker/entrypoint.sh /app/entrypoint.sh
COPY --chown=appuser:appgroup docker/render-nginx-realip.mjs /app/render-nginx-realip.mjs
COPY --chown=appuser:appgroup docker/validate-session-secret.mjs /app/validate-session-secret.mjs

# API server
COPY --from=builder --chown=appuser:appgroup /app/src-tauri/sidecar/local-api-server.mjs ./local-api-server.mjs
COPY --from=builder --chown=appuser:appgroup /app/src-tauri/sidecar/package.json ./package.json
COPY --from=builder --chown=appuser:appgroup /app/shared/llm-health-providers.js ./shared/llm-health-providers.js
COPY --from=builder --chown=appuser:appgroup /app/shared/desktop-key-access.js ./shared/desktop-key-access.js
COPY --from=builder --chown=appuser:appgroup /app/shared/selfhost-relay-paths.js ./shared/selfhost-relay-paths.js
COPY --from=builder --chown=appuser:appgroup /app/shared/ema-issuer.js ./shared/ema-issuer.js

# Static data files used by handlers at runtime
COPY --from=builder --chown=appuser:appgroup /app/data ./data

# API handler modules (JS originals + compiled TS bundles)
COPY --from=builder --chown=appuser:appgroup /app/api ./api

# C-LAB Geo Desk: outbound source guard + feature flags, preloaded into every
# Node process in this container (blocks worldmonitor.app and switched-off sources).
COPY --chown=appuser:appgroup scripts/clab/source-guard.mjs /app/clab/source-guard.mjs
COPY --chown=appuser:appgroup feature-flags.json /app/clab/feature-flags.json
COPY --chown=appuser:appgroup brand.config.json /app/brand.config.json
ENV NODE_OPTIONS="--import /app/clab/source-guard.mjs"

# Built frontend static files
COPY --from=builder /app/dist /usr/share/nginx/html

USER appuser

EXPOSE 8080

# Healthcheck via nginx. Use 127.0.0.1 (not localhost - that resolves to ::1
# first, where nginx does not listen). Probe /api/sidecar-health, a dedicated
# auth-exempt liveness route in the sidecar (local-api-server.mjs): reaching it
# through nginx's /api/ proxy verifies BOTH nginx and the node sidecar are up,
# unlike a static "/" probe which only proves nginx is serving. Keep this off
# /api/health so the public compact data-health contract still reaches api/health.js.
HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD wget -qO- http://127.0.0.1:8080/api/sidecar-health >/dev/null 2>&1 || exit 1

CMD ["/app/entrypoint.sh"]
