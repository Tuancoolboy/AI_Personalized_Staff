# Demo Deploy & Verify Checklist

> AI Trợ Lý · Team 09
> Trạng thái cập nhật: UI demo end-to-end đã có. Deploy trước bằng demo mode, chưa cần Supabase.

## Đã xong trong code

- [x] Next.js 16.2.7 + React 19 + Tailwind v4 + shadcn/ui.
- [x] Landing page `/` + form lead.
- [x] API `/api/leads` có fallback demo: nếu thiếu Supabase env thì trả success với `persisted: false`.
- [x] Auth `/login` + `/register` có demo mode.
- [x] Protected app routes: `/onboarding`, `/lo-trinh`, `/tro-ly`, `/tien-bo`, `/kiem-tra/[roleId]`.
- [x] Manager demo routes: `/quan-ly`, `/quan-ly/nhan-vien`.
- [x] Supabase migrations đã có trong `supabase/migrations/`, nhưng chưa bắt buộc cho demo deploy.
- [x] Repo mirror cá nhân để Vercel Hobby import: `Tuancoolboy/AI_Personalized_Staff`.

## Deploy Vercel demo mode

1. Vào Vercel → **Add New...** → **Project**.
2. Import repo:
   ```text
   Tuancoolboy/AI_Personalized_Staff
   ```
3. Chọn cấu hình:
   - Framework Preset: **Next.js**
   - Root Directory: `./`
   - Build Command: default (`npm run build` hoặc `next build`)
   - Install Command: default (`npm install`)
   - Output Directory: default / để trống
4. Environment Variables: **để trống** cho demo mode.
5. Bấm **Deploy**.

## Nếu cần update lại repo mirror

Từ folder project hiện tại:

```bash
git push vercel-demo feat/tuan:main
```

Repo team chính vẫn là:

```text
AI20K-Build-Cohort-2/C2-App-009
```

Repo cá nhân chỉ là mirror để deploy demo trên Vercel Hobby.

## Local build verification

Next.js 16 yêu cầu Node `>=20.9.0`. Máy local hiện đang Node `18.20.8`, nên `npm run build` trực tiếp sẽ fail vì engine.

Đã verify build bằng Node 20 tạm:

```bash
npx -y -p node@20 node node_modules/next/dist/bin/next build
```

Nếu làm code change mới, chạy lại lệnh trên trước khi push.

## Smoke test sau deploy

- [ ] Mở Vercel URL → landing `/` hiển thị.
- [ ] Submit lead form → hiện success. Trong demo mode dữ liệu không persist vào Supabase.
- [ ] Login nhân viên:
  ```text
  nhanvien@congty.vn
  ```
  Mật khẩu bất kỳ → vào onboarding/app flow.
- [ ] Login quản lý:
  ```text
  quanly@congty.vn
  ```
  Mật khẩu bất kỳ → vào dashboard quản lý.
- [ ] Employee flow: `/onboarding` → `/lo-trinh` → `/tro-ly` → `/tien-bo` → `/kiem-tra/[roleId]`.
- [ ] Manager flow: `/quan-ly` → `/quan-ly/nhan-vien`.

## Bật Supabase thật sau demo

Chỉ làm bước này khi cần persistence thật:

1. Tạo Supabase project.
2. Chạy `supabase/migrations/0001_init.sql`.
3. Chạy `supabase/migrations/0002_profiles_trigger.sql`.
4. Trên Vercel, thêm env:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
5. Redeploy và test lại auth/leads.

## Lỗi thường gặp

| Triệu chứng | Nguyên nhân thường gặp | Cách xử lý |
|---|---|---|
| Vercel không import được repo team | Repo private thuộc GitHub organization / GitHub App chưa có quyền | Dùng repo mirror cá nhân `Tuancoolboy/AI_Personalized_Staff` hoặc nhờ org admin approve Vercel App |
| Build báo Node version | Next.js 16 cần Node `>=20.9.0` | Chọn Node 20+ trong Vercel settings nếu có; local dùng `npx -y -p node@20 ...` |
| Lead form success nhưng không thấy row Supabase | Đang chạy demo mode không có env | Đây là đúng kỳ vọng demo; thêm Supabase env nếu muốn persist |
| Login demo không vào app | Cookie cũ hoặc route bị cache | Clear browser cookies rồi thử lại |
