FROM node:22-slim AS builder
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --include=dev

COPY . .
RUN npm run build

FROM node:22-slim AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=3000
ENV COOKIE_SECURE=true

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/data/seed-questions.json ./data/seed-questions.json
COPY --from=builder /app/data/seed-geography-questions.json ./data/seed-geography-questions.json
COPY --from=builder /app/data/seed-knowledge.json ./data/seed-knowledge.json

EXPOSE 3000
CMD ["node", "--no-warnings", "dist/server/server/index.js"]
