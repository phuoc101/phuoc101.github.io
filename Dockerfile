# syntax=docker/dockerfile:1

# ---------- Build stage ----------
FROM node:22-alpine AS build
WORKDIR /app

# Install dependencies first so this layer is cached across content edits.
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

# Copy configuration, source code, and assets
COPY index.html vite.config.js ./
COPY src ./src
COPY content ./content
COPY public ./public

# Build the production assets into dist/
RUN npm run build

# ---------- Runtime stage ----------
FROM nginx:1.27-alpine AS serve

LABEL org.opencontainers.image.title="phuoc101-portfolio" \
      org.opencontainers.image.description="React academic portfolio served by nginx"

ENV NODE_ENV=production

# SPA fallback and optimized caching
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q --spider http://127.0.0.1/ || exit 1

CMD ["nginx", "-g", "daemon off;"]
