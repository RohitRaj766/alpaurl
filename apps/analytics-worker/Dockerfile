FROM node:20-alpine AS base
WORKDIR /app

FROM base AS builder
COPY package.json turbo.json tsconfig.json ./
COPY packages ./packages
COPY apps/analytics-worker ./apps/analytics-worker
RUN npm install
RUN npm run build --filter=@alpaurl/analytics-worker

FROM base AS runner
ENV NODE_ENV=production
COPY --from=builder /app/package.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/apps/analytics-worker/dist ./dist
COPY --from=builder /app/apps/analytics-worker/package.json ./package.json

EXPOSE 3004
CMD ["node", "dist/server.js"]
