# Project Continuation — Source Of Truth

> AI Tro Ly · Team 09 · Updated: 2026-06-09  
> Purpose: keep the next work clear, reduce context noise, and prevent accidental rewrites or framework drift.

## Current Truth

- The app is **Next.js 16.2.7 App Router**, not Vite.
- Runtime stack from `package.json`: React 19.2.4, TypeScript, Tailwind CSS v4, shadcn/ui, Recharts, Supabase SSR/client, OpenAI SDK.
- Deploy target is **Vercel** with Framework Preset **Next.js**.
- Tailwind v4 is configured through `app/globals.css`, `@tailwindcss/postcss`, and shadcn imports. There is no Tailwind v3-style `tailwind.config.js`.
- Supabase supports two modes:
  - **Demo mode:** when `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are missing, auth/app flows use demo cookies and localStorage.
  - **Real mode:** when Supabase env vars exist, auth/session behavior should use Supabase.
- Dependencies have been installed locally, but the machine's default Node is `18.20.8`.
- Next.js 16 requires Node `>=20.9.0`. Local verification should use Node 20+, for example:
  `npx -y -p node@20 node node_modules/next/dist/bin/next build`.

## Current UI Status

These UI surfaces already exist and should be stabilized before rebuilding anything:

- Public landing page with lead form.
- Login/register pages with demo-mode login behavior.
- Protected app layout with top navigation and demo banner.
- Onboarding flow with role selection and assessment.
- Learning path page with starter prompts, tools, module status, and modal details.
- AI tutor chat page using canned demo responses.
- Progress page with hours-saved log, quiz stats, and completion percent.
- Quiz page by role.
- Manager dashboard and employee list demo with mock data and charts.

Known scope caveat: `CLAUDE.md` says manager dashboard belongs to Phase 2, but the current code already contains manager demo UI. Treat it as prototype/demo only until the team explicitly promotes it to product scope.

## Next Priorities

1. **Deploy the existing UI to Vercel**
   - Keep Framework Preset as Next.js.
   - Use the personal mirror repo `Tuancoolboy/AI_Personalized_Staff` for Vercel Hobby deploys when the team org repo cannot be imported.
   - Keep the official team repo `AI20K-Build-Cohort-2/C2-App-009` as the source for team PRs.
   - Push demo updates with `git push vercel-demo feat/tuan:main`.

2. **Verify production demo flow**
   - Landing renders.
   - Lead form returns success even without Supabase persistence.
   - Demo login works for employee and manager.
   - Employee flow: login -> onboarding -> lộ trình -> trợ lý -> tiến bộ -> quiz.
   - Manager flow: login with manager-like email -> dashboard -> employee list.

3. **Configure Supabase only when persistence is needed**
   - Add Vercel env vars for Supabase.
   - Run migrations before expecting real persistence.
   - Keep demo mode working as fallback.

4. **Polish UI and replace demo behavior incrementally**
   - Preserve existing route structure and Vietnamese copy.
   - Use the local UI/UX skill before UI changes.
   - Replace canned chat with server-side OpenAI route only after env/security/rate-limit decisions are clear.

## Do Not Build Or Change Without Explicit Approval

- Do not migrate to Vite.
- Do not rewrite the app from scratch.
- Do not replace Next.js App Router patterns with another routing system.
- Do not expose `OPENAI_API_KEY` or Supabase service role keys to client code.
- Do not expand Phase 2 manager/HR features beyond the existing demo without a new spec.
- Do not treat older specs as authoritative when they conflict with the current code. In particular, `docs/specs/PHASE1-SPEC.md` mentions Next.js 14 and custom JWT, while the current app uses Next.js 16 and Supabase-oriented auth/demo mode.

## Required Workflow For Future Changes

- Read `AGENTS.md`, `CLAUDE.md`, and this file before coding.
- If changing UI/UX, read:
  - `.codex/skills/ui-ux-pro-max-skill-main/CLAUDE.md`
  - `.codex/skills/ui-ux-pro-max-skill-main/README.md`
  - `.codex/skills/ui-ux-pro-max-skill-main/skill.json`
- If changing Next.js APIs or conventions, read relevant docs under `node_modules/next/dist/docs/` when available. If missing, state that dependencies are not installed and inspect local patterns.
- If implementing a spec from `docs/specs/`, update `docs/specs/notes/[SPEC-ID]-implementation-notes.html` according to `.agents/rules/spec-implementation-notes.md`.
- If making an ad-hoc fix, add a change log entry below or create `docs/specs/notes/adhoc-[slug]-implementation-notes.html`.
- For code changes, run the build with Node 20+. On this machine, `npm run build` is blocked by Node 18, so use `npx -y -p node@20 node node_modules/next/dist/bin/next build` until Node 20 is installed as the default.

## Change Log

Use this table for ad-hoc changes that do not already have a dedicated implementation note.

| Date | Goal | Files Touched | Decision | Tests / Verification | Follow-up |
|---|---|---|---|---|---|
| 2026-06-09 | Create continuation source of truth and strengthen agent rules | `AGENTS.md`, `docs/specs/PROJECT-CONTINUATION.md` | Keep Next.js as the authoritative stack; require UI/UX skill reading before UI work; document current demo UI state | Docs-only diff review | Run `npm install` and `npm run build` before production deploy |
| 2026-06-09 | Prepare demo UI deployment and PR to `develop` | `AGENTS.md`, `docs/specs/PROJECT-CONTINUATION.md`, `.codex/skills/ui-ux-pro-max-skill-main/**` | Deploy demo mode first via GitHub/Vercel UI; keep branch `feat/tuan`; include local UI/UX skill so future agents can follow `AGENTS.md` | `npm install` completed; `npm run build` blocked by local Node 18, then `npx -y -p node@20 node node_modules/next/dist/bin/next build` passed | Push `feat/tuan`, open PR into `develop`, then smoke test Vercel Preview |
| 2026-06-09 | Correct outdated Markdown after Vercel mirror setup | `README.md`, `CLAUDE.md`, `docs/demo-plan.md`, `docs/tech-stack.md`, `docs/tuan-1-deploy-checklist.md`, `docs/specs/PROJECT-CONTINUATION.md` | Treat current UI demo and personal Vercel mirror as the active deploy path; keep Supabase setup optional for persistence | Docs-only review; no app code changed | Commit and push docs fix to `feat/tuan`; mirror to `vercel-demo` if needed |
