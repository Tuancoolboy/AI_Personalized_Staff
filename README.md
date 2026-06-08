# AI Trợ Lý

> Web app giúp nhân viên SME Việt Nam tự dùng AI vào đúng công việc của mình ngay trong tuần đầu — Giai đoạn 1.

**Tech stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind v4 · shadcn/ui · Supabase · OpenAI · Vercel.

**Đọc trước khi code:** [CLAUDE.md](./CLAUDE.md) — phạm vi GĐ1, persona, schema, system prompt, KPI.

---

## Local setup

### 1. Cài dependencies
```bash
npm install
```

### 2. Tạo `.env.local`
Copy template:
```bash
cp .env.example .env.local
```

Điền:
- `NEXT_PUBLIC_SUPABASE_URL` + `NEXT_PUBLIC_SUPABASE_ANON_KEY` + `SUPABASE_SERVICE_ROLE_KEY` — xem [docs/supabase-setup.md](./docs/supabase-setup.md).
- `OPENAI_API_KEY` — dùng từ tuần 4 (chat). Có thể để trống tuần 1–3.

### 3. Setup Supabase database
Theo [docs/supabase-setup.md](./docs/supabase-setup.md): tạo project + chạy `supabase/migrations/0001_init.sql` + `0002_profiles_trigger.sql`.

### 4. Run dev
```bash
npm run dev
```
Mở http://localhost:3000

---

## Deploy lên Vercel

### Lần đầu
1. Push repo lên GitHub (xem mục dưới).
2. Truy cập [vercel.com/new](https://vercel.com/new) → **Import** GitHub repo.
3. Framework Preset: auto-detect Next.js. Build command + Output: giữ default.
4. **Environment Variables** — paste 4 keys cho cả Production + Preview:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `OPENAI_API_KEY` (có thể để trống lúc đầu)
5. **Deploy** → đợi 2-3 phút → mở URL → submit form email thật → check bảng `leads` Supabase có row mới.

### Sau đó
Mỗi push lên `main` Vercel tự deploy production. Mỗi PR auto sinh preview URL.

---

## Push lên GitHub (lần đầu)
```bash
git init
git add .
git commit -m "feat: tuần 1 — landing + auth + Supabase schema"
git branch -M main
gh repo create ai-tro-ly --private --source=. --push
# hoặc tạo repo trên github.com rồi:
# git remote add origin <repo-url>
# git push -u origin main
```

---

## Cấu trúc dự án

```
app/
  (auth)/                  # login, register
  (app)/                   # onboarding, lo-trinh, tro-ly, kiem-tra, tien-bo (cần auth)
  api/leads/route.ts       # POST /api/leads
  page.tsx                 # landing page
components/                # React components + shadcn ui/
lib/
  supabase/                # browser + server client
  rate-limit-memory.ts     # IP rate-limit cho /api/leads
proxy.ts                   # Next 16 proxy (cũ tên middleware) — bảo vệ (app), refresh session
supabase/migrations/       # SQL migrations
docs/                      # supabase-setup, codebase docs
plans/                     # Plan từng tuần
scripts/                   # validate-sql-migration, helper scripts
```

## Scripts
- `npm run dev` — dev server
- `npm run build` — production build
- `npm run lint` — ESLint check
- `node scripts/validate-sql-migration.cjs <file>` — validate SQL syntax bằng Postgres parser

## Roadmap
- ✅ **Tuần 1** — landing + auth + Supabase schema (plan này)
- ⏳ **Tuần 2** — onboarding chọn vai trò + 5 template
- ⏳ **Tuần 3** — `/lo-trinh` + đánh dấu hoàn thành
- ⏳ **Tuần 4** — `/tro-ly` chat AI + rate-limit
- ⏳ **Tuần 5** — `/kiem-tra` + `/tien-bo` + polish + deploy production
