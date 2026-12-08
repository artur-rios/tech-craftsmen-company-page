# The company page: built in a pinned Node image and run by `node server.js` (Next's standalone output, the same
# server `next start` runs) as the image's non-root `node` user, on port 8080. A server rather than a static export
# because the contact form's route (src/app/api/contact) hands messages to Hermes. As personal-page's Dockerfile.
#
# The build arguments are the stack file's (yggdrasil's stacks/tech-craftsmen-company-page.yml), which
# scripts/deploy.sh feeds:
#   GIT_COMMIT, YGG_ENVIRONMENT   the commit and the environment this image is built for, as image labels. Public
#                    values: never pass a secret as a build argument.
# PUBLIC_HOST and PUBLIC_PATH (the stack passes them too) are not used: the site is served at its host's root, and an
# unused build argument is not an error.
#
# The contact form's settings (README.md, "Contact form") are read when the container runs, from the stack's env file.
FROM node:26.13.1-alpine3.24@sha256:6bd9ab43c0ec0190ca7b2d193906cb8b7edf6e7f4afa43ddeccd6452710bffb5 AS build

WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN mkdir -p public && npm run build

FROM node:26.13.1-alpine3.24@sha256:6bd9ab43c0ec0190ca7b2d193906cb8b7edf6e7f4afa43ddeccd6452710bffb5

ARG GIT_COMMIT=
ARG YGG_ENVIRONMENT=
# HOSTNAME: Docker sets it to the container's id, which Next would then listen on; 0.0.0.0 is every interface.
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=8080 \
    HOSTNAME=0.0.0.0

WORKDIR /app
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public

LABEL org.opencontainers.image.revision="${GIT_COMMIT}" \
      yggdrasil.built-for="${YGG_ENVIRONMENT}"

USER node
EXPOSE 8080
# wget is busybox's, in the image; --spider asks without downloading. start-period gives Next time to boot.
HEALTHCHECK --interval=30s --timeout=3s --start-period=15s --retries=3 \
  CMD wget -q --spider http://127.0.0.1:8080/healthz || exit 1
CMD ["node", "server.js"]
