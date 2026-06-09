# AI Tro Ly — Agent Operating Guide

Read this file before making any change in this repository.

## Source Of Truth

Before coding, read these files in order:

1. `AGENTS.md`
2. `CLAUDE.md`
3. `docs/specs/PROJECT-CONTINUATION.md`

If the task touches a specific spec in `docs/specs/`, read that spec too. When older specs conflict with the current codebase, prefer `docs/specs/PROJECT-CONTINUATION.md`, `CLAUDE.md`, and `package.json`.

## Stack Rules

- This project is **Next.js 16.2.7 App Router**, React 19, TypeScript, Tailwind CSS v4, shadcn/ui, Supabase, and Vercel.
- Do **not** convert this project to Vite unless the user explicitly asks for a full framework migration plan and approves it.
- Do **not** rewrite routing, auth, API routes, or proxy behavior just to simplify deployment.
- Vercel Framework Preset must be **Next.js**.

<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code that changes Next.js APIs, routing, metadata, proxy/middleware, server actions, route handlers, config, or build behavior. Heed deprecation notices.

If `node_modules/next/dist/docs/` is missing, state that the docs are unavailable because dependencies are not installed, then inspect existing local patterns before making a conservative change.
<!-- END:nextjs-agent-rules -->

## UI/UX Work

Before coding UI/UX changes, read the local design skill:

1. `.codex/skills/ui-ux-pro-max-skill-main/CLAUDE.md`
2. `.codex/skills/ui-ux-pro-max-skill-main/README.md`
3. `.codex/skills/ui-ux-pro-max-skill-main/skill.json`

Use the skill's guidance for product type, style, typography, color, landing-page structure, charts, and UX anti-patterns. Keep the existing AI Tro Ly visual direction unless the user asks for a redesign.

## Scope Rules

- Current priority is to stabilize and deploy the existing UI, not rebuild it.
- Landing, auth, onboarding, learning path, chat demo, progress, quiz, and manager demo UI already exist.
- Manager dashboard and employee management are currently demo/prototype surfaces. Do not expand them into full Phase 2 product scope unless the user explicitly asks.
- Keep UI copy in Vietnamese.
- Keep role IDs, route paths, and module IDs in kebab-case without Vietnamese accents.

## Spec And Change Notes

- For any work driven by a spec in `docs/specs/`, create or update implementation notes according to `.agents/rules/spec-implementation-notes.md`.
- For ad-hoc code changes, update the change log in `docs/specs/PROJECT-CONTINUATION.md` or create an appropriate note in `docs/specs/notes/`.
- Each change log entry should include date, goal, files touched, decision made, tests run, and follow-up.

## Verification

- For docs-only changes, review the diff.
- For code changes, run `npm run build` when dependencies are installed.
- If `node_modules` is missing, do not pretend the build passed. Say that `npm install` is required first.
- Do not commit `.env*` secrets.
