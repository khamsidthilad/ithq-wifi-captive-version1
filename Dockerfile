# syntax=docker.io/docker/dockerfile:1

FROM node:20-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci --legacy-peer-deps || npm install --legacy-peer-deps

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
ARG APP_ENV=production
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN test -f ".env.${APP_ENV}" || (echo "Missing .env.${APP_ENV}" && exit 1)

# Fail the image build if ESLint reports errors (keeps image in sync with lint)
RUN npm run lint

RUN set -a && . ".env.${APP_ENV}" && set +a; npm run build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ARG APP_ENV=production
ENV NODE_ENV=production

RUN addgroup -g 1001 -S nodejs && adduser -S nextjs -u 1001 -G nodejs

# Automatically leverage output traces to reduce image size
# https://nextjs.org/docs/app/api-reference/config/next-config-js/output
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/public ./public

USER nextjs

EXPOSE 3000
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

# server.js is created by next build from the standalone output
CMD ["node", "server.js"]
