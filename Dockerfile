# syntax=docker/dockerfile:1
#
# The whole project in containers. Targets (docker build --target <name>, or docker compose):
#   dev    the full toolchain: checks, builds, live previews (Node.js, git, zip)
#   build  dev, with the whole site built into /app/site
#   pdf    dev, with Chromium, for exporting PDFs (npm run pdf)
#   site   only the built site, served by nginx as a non-root user on port 8080 (the default)
#   site-prebuilt  the same, from a site already built outside Docker:
#          docker build --target site-prebuilt --build-context prebuilt=site .
#          (CI uses it with the site its build job made, so it doesn't build every deck twice)
# See "Running in Docker" in README.md.

ARG NODE_VERSION=22

# --- dev: everything needed to check, build and preview -------------------------------------------
FROM node:${NODE_VERSION}-bookworm-slim AS dev
# A timeout and retries: a connection the mirror drops otherwise leaves apt waiting forever.
RUN apt-get -o Acquire::http::Timeout=30 -o Acquire::Retries=3 update \
 && apt-get -o Acquire::http::Timeout=30 -o Acquire::Retries=3 install -y --no-install-recommends ca-certificates git zip \
 && rm -rf /var/lib/apt/lists/*
WORKDIR /app
# A folder mounted from the host belongs to another user; let git read it (the PDF export and
# fork:status use git's file list).
RUN git config --system --add safe.directory /app
# Inside a container, live previews and the local site server listen on every interface, so the
# published ports reach them (scripts/module.mjs and scripts/serve-site.mjs read these).
ENV SRE_EDUCATION_IN_CONTAINER=1 HOST=0.0.0.0
COPY . .
# Exactly what package-lock.json says, with Linux's own optional packages. Without the Chromium
# that playwright-chromium downloads on install: only the pdf target uses it, and installs it there.
RUN PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm ci --no-audit --no-fund
EXPOSE 3030 8770
# nosemgrep: dockerfile.security.missing-user.missing-user (a development toolchain for people's own machines, not a service; the site targets below run as non-root)
CMD ["npm", "run", "check"]

# --- build: the whole site -------------------------------------------------------------------------
FROM dev AS build
# The release number shown at the foot of the index page, if CI passes one in.
ARG SRE_EDUCATION_VERSION=""
ENV SRE_EDUCATION_VERSION=${SRE_EDUCATION_VERSION}
RUN npm run build:site

# --- pdf: Chromium, for npm run pdf -----------------------------------------------------------------
FROM dev AS pdf
RUN npx playwright install --with-deps chromium
# nosemgrep: dockerfile.security.missing-user.missing-user (the same development toolchain: it installs Chromium with its system packages)
CMD ["npm", "run", "pdf", "--", "--all"]

# --- serve: nginx and its configuration, for the two site targets ------------------------------------
FROM nginxinc/nginx-unprivileged:1.31-alpine AS serve
# apk upgrade: pick up Alpine security fixes the upstream base image has not been rebuilt with
# yet (2026-12: brotli-libs 1.2.0-r1 -> 1.2.1-r0, Critical). The base runs as uid 101; switch back.
USER root
RUN apk upgrade --no-cache
USER 101
# A template, filled in from the environment when the container starts (see the file).
# SRE_CORS_ORIGIN: who may read the API, llms.txt and the Markdown copies from another origin.
# "*" suits the public, illustrative version; a fork with a real directory sets "" or its own origin.
ENV SRE_CORS_ORIGIN="*"
COPY docker/nginx.conf.template /etc/nginx/templates/default.conf.template
EXPOSE 8080

# --- site-prebuilt: a site built outside Docker, passed in as the `prebuilt` build context -----------
FROM serve AS site-prebuilt
COPY --from=prebuilt . /usr/share/nginx/html

# --- site: only the built site, the default target (last, so a plain `docker build` makes it) -------
FROM serve AS site
COPY --from=build /app/site /usr/share/nginx/html
