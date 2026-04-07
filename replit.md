# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

### Math Animation Studio (`artifacts/math-studio`)
- **Type**: React + Vite (frontend only, no backend)
- **Preview path**: `/`
- **Description**: Dark-themed mathematical animation studio UI shell
- **Key sections**: Prompt input, Monaco code editor, template sidebar, asset library, video output panel, settings dropdown
- **Dependencies**: `@monaco-editor/react`, `monaco-editor`, shadcn/ui, lucide-react, framer-motion
- **Theme**: Dark mode by default, deep blue-black palette with cyan/violet accents

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally
- `pnpm --filter @workspace/math-studio run dev` — run math studio frontend

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
