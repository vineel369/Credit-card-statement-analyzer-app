# Multi-stage Dockerfile for CardPulse AI

# Stage 1: Build stage
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm ci

# Copy full repository source
COPY . .

# Build frontend assets and bundle Express backend
RUN npm run build

# Stage 2: Production runner stage
FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

# Install Python 3, pip, and PyMuPDF sidecar dependencies in Alpine
RUN apk add --no-cache python3 py3-pip && \
    pip install --no-cache-dir pymupdf --break-system-packages

# Copy package files and install only production dependencies
COPY package*.json ./
RUN npm ci --only=production

# Copy compiled dist build and sidecar scripts from builder
COPY --from=builder /app/dist ./dist
COPY scripts/ ./scripts/

# Expose server port
EXPOSE 3000

# Start server
CMD ["node", "dist/server.cjs"]
