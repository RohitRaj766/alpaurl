FROM node:20-alpine AS base
WORKDIR /app

FROM base AS builder
COPY package.json turbo.json tsconfig.json ./
COPY packages ./packages
COPY apps/url-service ./apps/url-service
RUN npm install
RUN npm run build --filter=@alpaurl/url-service

FROM base AS runner
ENV NODE_ENV=production
COPY --from=builder /app/package.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/apps/url-service/dist ./dist
COPY --from=builder /app/apps/url-service/package.json ./package.json

EXPOSE 3002
CMD ["node", "dist/server.js"]
