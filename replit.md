# Hetvi Bhansali Portfolio

A personal portfolio for software engineer Hetvi Bhansali, highlighting distributed systems experience, measurable engineering impact, technical skills, and selected projects.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/web/src/App.tsx` — portfolio content, sections, interactions, and theme toggle
- `artifacts/web/src/index.css` — responsive visual system, light/dark themes, motion, and typography

## Architecture decisions

- The portfolio is a frontend-only presentation site because its content is supplied by the resume and does not require server persistence.
- Resume claims are kept as the source of truth; unsupported personal details are intentionally not invented.
- Theme preference is persisted locally so visitors can choose light or dark mode without an account.

## Product

The site presents Hetvi's software engineering profile through an impact-led hero, measurable Citi experience, grouped technical skills, an AI-powered GitHub PR review project, education and research background, and direct professional contact links.

## User preferences

- Prefers a bold and memorable portfolio with minimal, tasteful animations, hover states, scroll interactions, moderate contrast, and both light and dark themes.
- Prefers direct, understated portfolio copy that describes the work without sounding salesy or self-promotional.
- Prefers concise, work-type-focused copy over resume-style paragraphs; use measurable outcomes selectively and avoid framing the profile around one employer.

## Gotchas

_Populate as you build — sharp edges, "always run X before Y" rules._

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
