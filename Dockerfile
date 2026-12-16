# Frontend
FROM node:24-trixie-slim AS frontend-builder

WORKDIR /frontend

COPY frontend/package.json frontend/package-lock.json ./

RUN npm ci

COPY frontend/ ./

RUN npm run build

# Backend
FROM golang:1.27.4-trixie AS backend-builder

WORKDIR /app

COPY go.mod go.sum ./

RUN go mod download

COPY . .

COPY --from=frontend-builder /frontend/dist ./frontend/dist

RUN go build -o /out/application .

# Runtime
FROM debian:trixie-slim AS runtime

RUN useradd --create-home --uid 1000 --shell /usr/sbin/nologin appuser \
    && mkdir -p /app /data \
    && chown -R appuser:appuser /app /data

WORKDIR /app

COPY --from=backend-builder /out/application /app/application

ENV GIN_MODE=release

USER appuser

ENTRYPOINT ["/app/application"]
