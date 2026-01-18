# Claude Development Guide

## Project Structure

This is a polyglot monorepo containing:

- `apps/web` - React frontend (TypeScript)
- `apps/api` - Go HTTP API server
- `services/worker` - Go background worker
- `packages/shared-types` - TypeScript type definitions
- `packages/utils` - TypeScript utilities
- `tests/e2e` - Playwright E2E tests

## Languages & Frameworks

- **TypeScript**: React (frontend), Playwright (tests)
- **Go**: gorilla/mux (API), background worker

## Development

```bash
# Install JS dependencies
pnpm install

# Start Go API
cd apps/api && go run main.go

# Start React frontend
pnpm --filter @polyglot/web dev

# Run E2E tests
pnpm --filter @polyglot/e2e test
```
