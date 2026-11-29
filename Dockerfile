# syntax=docker/dockerfile:1
#
# The whole project in containers. Targets (docker build --target <name>, or docker compose):
#   dev    the full toolchain: checks, builds, live previews (Node.js, git, zip)
#   build  dev, with the whole site built into /app/site
#   pdf    dev, with Chromium, for exporting PDFs (npm run pdf)
#   site   only the built site, served by nginx as a non-root user on port 8080 (the default)
# See "Running in Docker" in README.md.

ARG NODE_VERSION=22

# --- dev: everything needed to check, build and preview -------------------------------------------
FROM node:${NODE_VERSION}-bookworm-slim AS dev
RUN apt-get update \
 && apt-get install -y --no-install-recommends ca-certificates git zip \
 && rm -rf /var/lib/apt/lists/*
WORKDIR /app
# A folder mounted from the host belongs to another user; let git read it (the PDF export and
# fork:status use git's file list).
RUN git config --system --add safe.directory /app
# Inside a container, live previews and the local site server listen on every interface, so the
# published ports reach them (scripts/module.mjs and scripts/serve-site.mjs read these).
ENV SRE_EDUCATION_IN_CONTAINER=1 HOST=0.0.0.0
COPY . .
# Exactly what package-lock.json says, with Linux's own optional packages.
RUN npm ci --no-audit --no-fund
EXPOSE 3030 8770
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
CMD ["npm", "run", "pdf", "--", "--all"]

# --- site: only the built site, the default target --------------------------------------------------
FROM nginxinc/nginx-unprivileged:1.27-alpine AS site
# A template, filled in from the environment when the container starts (see the file).
# SRE_CORS_ORIGIN: who may read the API, llms.txt and the Markdown copies from another origin.
# "*" suits the public, illustrative version; a fork with a real directory sets "" or its own origin.
ENV SRE_CORS_ORIGIN="*"
COPY docker/nginx.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/site /usr/share/nginx/html
EXPOSE 8080
