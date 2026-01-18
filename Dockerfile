FROM golang:1.21-alpine AS api-builder
WORKDIR /app
COPY apps/api ./apps/api
WORKDIR /app/apps/api
RUN go build -o api-server main.go

FROM node:18-alpine AS web-builder
WORKDIR /app
COPY package.json pnpm-workspace.yaml ./
COPY apps/web ./apps/web
# Assume pnpm install & build logic here (simplified for test repo)

FROM alpine:latest
COPY --from=api-builder /app/apps/api/api-server /api-server
CMD ["/api-server"]
