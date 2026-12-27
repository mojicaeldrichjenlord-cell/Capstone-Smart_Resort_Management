# Build from the backend directory. Keep dependencies and native OCR pinned to
# the same Debian family in both stages (Node 22 matches final-defense CI).
FROM node:22-bookworm-slim AS dependencies
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --no-audit --no-fund && npm cache clean --force

FROM node:22-bookworm-slim AS runtime
RUN apt-get update \
    && apt-get install -y --no-install-recommends ca-certificates tesseract-ocr tesseract-ocr-eng \
    && rm -rf /var/lib/apt/lists/* \
    && tesseract --list-langs | grep -Fx eng

ENV NODE_ENV=production \
    PORT=10000 \
    ID_OCR_BINARY=/usr/bin/tesseract \
    OMP_THREAD_LIMIT=1

WORKDIR /app
COPY --from=dependencies --chown=node:node /app/node_modules ./node_modules
COPY --chown=node:node package.json package-lock.json server.js ./
COPY --chown=node:node config ./config
COPY --chown=node:node controllers ./controllers
COPY --chown=node:node middleware ./middleware
COPY --chown=node:node routes ./routes
COPY --chown=node:node services ./services
COPY --chown=node:node utils ./utils
# Legacy upload paths remain writable on the ephemeral service filesystem.
# No existing uploads, .env files, database dumps or migrations are copied.
RUN mkdir -p /app/uploads/payment-proofs && chown -R node:node /app/uploads
USER node
EXPOSE 10000
# Retain the existing Render production entry point; npm start is local QA.
CMD ["node", "server.js"]
