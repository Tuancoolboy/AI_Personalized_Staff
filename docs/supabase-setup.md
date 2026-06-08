# Hướng dẫn setup Supabase cho AI Trợ Lý

> Áp dụng 1 lần khi khởi tạo dự án. Sau đó dev/prod đều dùng cùng cấu trúc bảng.

## 1. Tạo Supabase project (free tier)

1. Truy cập [supabase.com](https://supabase.com) → đăng nhập GitHub.
2. **New project**:
   - Name: `ai-tro-ly` (hoặc `ai-tro-ly-dev` nếu muốn tách dev/prod).
   - Database Password: chọn mạnh, lưu vào password manager.
   - Region: **Southeast Asia (Singapore)** — gần Vietnam nhất.
   - Plan: Free.
3. Chờ ~1 phút project khởi tạo.

## 2. Lấy keys + URL

Sau khi project ready, vào **Settings → API**:

| Tên | Dùng ở đâu | Mức nhạy cảm |
|---|---|---|
| `Project URL` | `NEXT_PUBLIC_SUPABASE_URL` | Public OK |
| `anon` public key | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public OK |
| `service_role` secret | `SUPABASE_SERVICE_ROLE_KEY` | **BÍ MẬT** — chỉ server, không lộ client |

Copy 3 giá trị này vào `.env.local` (không commit) + Vercel dashboard (Production + Preview).

## 3. Chạy migration

Mở **SQL Editor** → New query → paste toàn bộ nội dung `supabase/migrations/0001_init.sql` → **Run**.

Migration idempotent — chạy lại không vỡ.

## 4. Verify

### 4.1 Bảng đã tạo
Vào **Table Editor** → đảm bảo có 6 bảng:
- `profiles`
- `module_progress`
- `quiz_results`
- `time_logs`
- `chat_usage`
- `leads`

Mỗi bảng phải có icon **khóa** bên cạnh (RLS đã bật).

### 4.2 Insert ẩn danh vào `leads` chạy được
**SQL Editor** → New query:
```sql
-- Giả lập anon role
set local role anon;
insert into leads (email, name, source) values ('test@example.com', 'Tên thử', 'sql-test');
-- Kết quả: 1 row inserted ✓
```

### 4.3 Anon KHÔNG đọc được leads
```sql
set local role anon;
select * from leads;
-- Kết quả: 0 rows (đúng — không có policy SELECT cho anon) ✓
```

### 4.4 User chỉ đọc được data của chính mình
Sau khi có user thật (Phase 5), test trong SQL Editor:
```sql
-- Thay <user-uuid> bằng id của user vừa tạo
set local role authenticated;
set local request.jwt.claims to '{"sub":"<user-uuid>","role":"authenticated"}';
select * from module_progress; -- Chỉ thấy rows của user này
```

## 5. Tắt email confirmation (chỉ trong dev)

Mặc định Supabase bắt user verify email mới được login. Trong dev tắt để test nhanh:

**Authentication → Providers → Email** → bỏ tick **"Confirm email"** → Save.

⚠ **Bật lại trước production** (Phase 6).

## 6. Troubleshooting

| Lỗi | Nguyên nhân | Cách sửa |
|---|---|---|
| `relation "auth.users" does not exist` | Project chưa init xong | Đợi 1-2 phút, refresh dashboard, chạy lại |
| `permission denied for table leads` khi insert anon | RLS bật nhưng policy chưa tạo | Chạy lại migration `0001_init.sql` |
| `column "passed" is generated` warning | OK — đây là computed column từ `score >= 70` | Bỏ qua |

## 7. Migrations sau

Mỗi thay đổi schema → tạo file mới `0002_xxx.sql`, `0003_xxx.sql`...

Tuần 1 không cần Supabase CLI; tuần 5+ cân nhắc dùng `supabase db push` để tự động.
