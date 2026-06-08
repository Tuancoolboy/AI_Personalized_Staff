# Phase 1 — Spec & Task Breakdown
> AI Trợ Lý · Team 09 · AI20K Build Cohort 2  
> Mục tiêu: MVP ~70% hoàn thiện, các function chính phải chạy được  
> Timeline: 5 tuần

---

> [!IMPORTANT]
> **Bắt buộc khi implement bất kỳ task nào trong spec này:**  
> Tạo hoặc cập nhật file `docs/specs/notes/[SPEC-ID]-implementation-notes.html` (ưu tiên HTML, hoặc `.md` nếu cần) trước khi kết thúc task.  
> Ghi lại: (1) quyết định AI tự ra, (2) chỗ thay đổi so với spec, (3) tradeoff, (4) mọi thứ khác cần biết.  
> Xem rule: `.agents/rules/spec-implementation-notes.md` · Template: `docs/specs/notes/_TEMPLATE-implementation-notes.html`

---

## Tổng quan kiến trúc Phase 1

```
Frontend (Next.js / React)
  ├── Landing Page (pre-launch)
  ├── Auth (Đăng ký / Đăng nhập)
  ├── Onboarding (chọn vai trò)
  ├── Home / Lộ trình (timeline modules)
  ├── Lesson View (nội dung bài học)
  ├── AI Tutor Chat
  ├── Quiz / Kiểm tra tình huống
  └── Progress / Tiến độ cá nhân

Backend (Node.js / FastAPI hoặc Next.js API Routes)
  ├── Auth API (JWT / session)
  ├── User & Role API
  ├── Learning Path API (rule-based)
  ├── Lesson & Module API
  ├── AI Tutor API (LLM wrapper + rate-limit)
  ├── Quiz API (submit + scoring)
  └── Progress & Journal API
```

---

## Flow chính — User Journey (Phase 1)

```
Landing Page → Đăng ký → Onboarding (chọn vai trò)
  → Home/Lộ trình → Mở Module → Học bài
  → Hỏi AI Tutor → Làm Quiz → Xem tiến độ
```

---

## Phase 1 — Task List

### 🔴 SPRINT 1 (Tuần 1–2): Foundation + Auth + Onboarding

---

#### [BE-01] Auth — Đăng ký / Đăng nhập

**Mô tả:** API xác thực cơ bản, lưu user vào DB, trả về JWT/session token.

**Tasks:**
- [ ] `POST /api/auth/register` — nhận email, password, name
- [ ] `POST /api/auth/login` — trả về access token
- [ ] `POST /api/auth/logout`
- [ ] Middleware auth guard cho protected routes
- [ ] Schema DB: `users` (id, email, password_hash, name, role, created_at)

**Acceptance Criteria:**
- [ ] Đăng ký thành công → user được lưu DB, nhận token
- [ ] Email trùng → trả lỗi 409 rõ ràng
- [ ] Login sai password → trả lỗi 401
- [ ] Protected route không có token → 401
- [ ] Password hash (bcrypt), không lưu plain text

---

#### [BE-02] User Profile & Role

**Mô tả:** Lưu và cập nhật vai trò người dùng sau onboarding.

**Tasks:**
- [ ] `GET /api/user/me` — trả về profile + role hiện tại
- [ ] `PUT /api/user/me/role` — cập nhật role sau onboarding
- [ ] Schema DB: thêm field `role` (enum: `sales`, `accounting`, `marketing`, `operations`, `other`), `onboarded_at`

**Acceptance Criteria:**
- [ ] Sau onboarding, role được lưu đúng
- [ ] `/me` trả đúng role của user đang login
- [ ] Chưa chọn role → `onboarded_at` null

---

#### [BE-03] Learning Path API (Rule-based)

**Mô tả:** Trả về lộ trình học dựa trên role của user. Không dùng AI, dùng config tĩnh.

**Tasks:**
- [ ] `GET /api/learning-path` — trả learning path theo role của user đang đăng nhập
- [ ] Config/seed data: 4–5 role, mỗi role ≥3 module
- [ ] Schema DB: `learning_paths`, `modules` (id, role, title, duration_min, order, content_md, starter_kit_json)
- [ ] Seed data script chạy được

**Acceptance Criteria:**
- [ ] Role `sales` → learning path khác role `accounting`
- [ ] Mỗi role có ≥3 module với tiêu đề và thời lượng
- [ ] Response bao gồm `starter_kit` (prompt mẫu + danh sách công cụ)
- [ ] Response time < 1s (static data)

---

#### [BE-04] Module Progress

**Mô tả:** Đánh dấu module hoàn thành, tính % tổng.

**Tasks:**
- [ ] `POST /api/progress/module/:moduleId/complete` — đánh dấu hoàn thành
- [ ] `GET /api/progress` — trả % hoàn thành + danh sách module + trạng thái
- [ ] Schema DB: `user_progress` (user_id, module_id, status, completed_at)

**Acceptance Criteria:**
- [ ] Đánh dấu xong → `status = completed`, `completed_at` cập nhật
- [ ] % tổng tính đúng theo số module đã complete / tổng module
- [ ] Không thể complete cùng module 2 lần (idempotent)

---

#### [FE-01] Landing Page

**Mô tả:** Trang giới thiệu sản phẩm + thu email/SĐT pre-launch.

**Tasks:**
- [ ] Hero section: headline + sub + CTA "Dùng thử miễn phí"
- [ ] Feature section: 3 tính năng chính (lộ trình, AI tutor, dashboard)
- [ ] Form thu email: input email + submit → gọi `POST /api/leads`
- [ ] Responsive mobile/desktop
- [ ] SEO: title tag, meta description, OG tags

**Acceptance Criteria:**
- [ ] Form submit → email được lưu DB
- [ ] Hiển thị đúng trên mobile (375px) và desktop (1280px)
- [ ] Load < 3s (Lighthouse)

---

#### [FE-02] Auth UI — Đăng ký / Đăng nhập

**Mô tả:** Form đăng ký và đăng nhập, lưu token vào cookie/localStorage.

**Tasks:**
- [ ] Trang `/register`: form (name, email, password, confirm password)
- [ ] Trang `/login`: form (email, password)
- [ ] Error states: email trùng, sai password, field bỏ trống
- [ ] Redirect sau login → `/onboarding` nếu chưa onboard, `/home` nếu đã onboard
- [ ] "Quên mật khẩu" link (placeholder, Phase 2)

**Acceptance Criteria:**
- [ ] Đăng ký thành công → redirect `/onboarding`
- [ ] Đăng nhập thành công → redirect `/home`
- [ ] Error message hiển thị rõ dưới field
- [ ] Loading state khi gọi API

---

#### [FE-03] Onboarding — Chọn vai trò

**Mô tả:** Màn hình chọn vai trò sau đăng ký lần đầu.

**Tasks:**
- [ ] Step 1: Chọn vai trò (card hoặc radio button: Kinh doanh, Kế toán, Marketing, Vận hành, Khác)
- [ ] Step 2 (optional): câu hỏi trình độ AI hiện tại (Mới bắt đầu / Đã biết cơ bản / Đã dùng thường xuyên)
- [ ] Submit → gọi `PUT /api/user/me/role` → redirect `/home`
- [ ] Không thể skip (required để vào app)

**Acceptance Criteria:**
- [ ] Chọn vai trò → lưu đúng vào DB
- [ ] Sau onboarding không quay lại màn này nữa (redirect thẳng `/home`)
- [ ] Responsive

---

### 🟡 SPRINT 2 (Tuần 2–3): Learning Path + Lesson View

---

#### [BE-05] Lesson Content API

**Mô tả:** API trả nội dung từng bài học (module).

**Tasks:**
- [ ] `GET /api/modules/:moduleId` — trả nội dung module (markdown hoặc JSON)
- [ ] Nội dung gồm: tiêu đề, body (text + ví dụ theo role), starter kit, thời lượng
- [ ] Seed content: ít nhất 2 role × 3 module = 6 bài học có nội dung thật

**Acceptance Criteria:**
- [ ] Trả đúng module content theo id
- [ ] Content có ví dụ sát vai trò (không chung chung)
- [ ] Module không thuộc role của user → vẫn trả nhưng FE có thể lock

---

#### [FE-04] Home — Lộ trình học

**Mô tả:** Màn hình chính, hiển thị lộ trình cá nhân hóa dạng timeline.

**Tasks:**
- [ ] Header: tên user + role + % hoàn thành tổng
- [ ] Timeline: danh sách module với badge trạng thái (Chưa học / Đang học / Hoàn thành)
- [ ] Module card: icon, tiêu đề, thời lượng, trạng thái
- [ ] Click module → navigate `/lessons/:moduleId`
- [ ] Sidebar hoặc tab: lối tắt đến AI Tutor, Quiz, Tiến độ
- [ ] Empty state nếu chưa có lộ trình
- [ ] Loading skeleton

**Acceptance Criteria:**
- [ ] Hiển thị đúng lộ trình theo role
- [ ] % hoàn thành đồng bộ với backend
- [ ] Module đã complete → badge "Hoàn thành" màu khác

---

#### [FE-05] Lesson View

**Mô tả:** Màn đọc nội dung bài học.

**Tasks:**
- [ ] Render markdown content
- [ ] Breadcrumb: Lộ trình > Tên module
- [ ] Nút "Đánh dấu hoàn thành" → gọi `POST /api/progress/module/:id/complete`
- [ ] Hiển thị "Starter Kit" (prompt mẫu + danh sách tool) dạng collapsible hoặc sidebar
- [ ] Nút "Hỏi AI Tutor" về bài này (context bài học truyền sang chat)
- [ ] Loading/error state

**Acceptance Criteria:**
- [ ] Nội dung render đúng, không bị vỡ layout
- [ ] Click "Hoàn thành" → module cập nhật trạng thái trong home
- [ ] Starter kit hiển thị được, có thể copy prompt

---

### 🟢 SPRINT 3 (Tuần 3–4): AI Tutor + Quiz

---

#### [BE-06] AI Tutor API

**Mô tả:** Wrapper gọi LLM (OpenAI/Gemini), inject system prompt theo role + ngữ cảnh bài học, rate-limit theo user/ngày.

**Tasks:**
- [ ] `POST /api/tutor/chat` — nhận `{ message, context_module_id? }`, trả `{ reply, usage }`
- [ ] System prompt template: inject role + tên bài học (nếu có) + guardrails
- [ ] Rate-limit: max N requests/user/day (config qua env)
- [ ] Cache câu hỏi phổ biến (optional nhưng khuyến khích): Redis hoặc in-memory
- [ ] Lưu conversation history (session-level, không cần persist qua session)
- [ ] Guardrails: từ chối câu hỏi ngoài phạm vi AI/công việc

**System Prompt Template:**
```
Bạn là trợ lý AI giúp [ROLE] hiểu và áp dụng AI vào công việc hằng ngày.
Hiện tại người dùng đang học module: [MODULE_TITLE].
Trả lời bằng tiếng Việt, ngôn ngữ đời thường, dùng ví dụ từ công việc [ROLE].
Chỉ trả lời câu hỏi liên quan đến AI và ứng dụng AI trong công việc.
Nếu câu hỏi ngoài phạm vi, lịch sự từ chối và gợi ý hỏi đúng chủ đề.
Nhắc người dùng không đưa dữ liệu cá nhân/mật lên công cụ AI công cộng khi phù hợp.
```

**Acceptance Criteria:**
- [ ] Role `sales`, hỏi "AI là gì?" → trả lời có ví dụ từ bán hàng
- [ ] Câu hỏi ngoài phạm vi → từ chối lịch sự, không bịa
- [ ] Vượt rate-limit → 429 với message rõ ràng
- [ ] Phản hồi bắt đầu < 5 giây (streaming khuyến khích)
- [ ] API key ở server-side, không expose ra client

---

#### [BE-07] Quiz API

**Mô tả:** API lấy câu hỏi quiz theo role/module và submit kết quả.

**Tasks:**
- [ ] `GET /api/quiz/:moduleId` — trả danh sách câu hỏi (3–5 câu, dạng MCQ hoặc scenario)
- [ ] `POST /api/quiz/:moduleId/submit` — nhận answers, tính điểm, lưu result
- [ ] Schema DB: `quiz_questions` (id, module_id, question, options_json, correct_answer, explanation)
- [ ] Schema DB: `quiz_results` (user_id, module_id, score, answers_json, submitted_at)
- [ ] Seed: ít nhất 2 role × 3 module × 3 câu hỏi

**Acceptance Criteria:**
- [ ] Câu hỏi đúng theo module/role
- [ ] Submit → trả điểm + giải thích từng câu
- [ ] Score ≥70% → module được tính "passed"
- [ ] Điểm được lưu vào DB, phản ánh vào tiến độ

---

#### [FE-06] AI Tutor Chat UI

**Mô tả:** Giao diện chat với AI Tutor.

**Tasks:**
- [ ] Màn `/tutor`: chat bubble UI (user + assistant)
- [ ] Input field + nút Send (Enter để gửi)
- [ ] Suggested questions theo role (hiển thị lúc chưa có tin nào)
- [ ] Loading indicator khi chờ reply
- [ ] Streaming text (nếu BE hỗ trợ)
- [ ] Context từ bài học (badge "Đang hỏi về: [Tên module]")
- [ ] Rate-limit reached → message thân thiện + ngày reset
- [ ] Scroll to bottom tự động

**Acceptance Criteria:**
- [ ] Gửi được tin nhắn, nhận reply
- [ ] Suggested questions click → auto-fill input
- [ ] Loading state rõ ràng
- [ ] Rate-limit error hiển thị đẹp, không crash

---

#### [FE-07] Quiz UI

**Mô tả:** Màn làm bài kiểm tra tình huống.

**Tasks:**
- [ ] Màn `/quiz/:moduleId`: hiển thị từng câu hỏi dạng MCQ
- [ ] Progress bar (câu x/n)
- [ ] Chọn đáp án → highlight
- [ ] Submit → màn kết quả: điểm, đúng/sai từng câu + giải thích
- [ ] "Làm lại" và "Về lộ trình" button
- [ ] Passed (≥70%) → confetti hoặc badge nhỏ

**Acceptance Criteria:**
- [ ] Hiển thị đúng câu hỏi theo module
- [ ] Kết quả sau submit hiển thị đúng điểm + giải thích
- [ ] Passed state và Failed state khác nhau rõ
- [ ] Loading state khi submit

---

### 🔵 SPRINT 4 (Tuần 4–5): Progress + Polish

---

#### [BE-08] Progress & Journal API

**Mô tả:** API tổng hợp tiến độ cá nhân + nhật ký "tiết kiệm giờ".

**Tasks:**
- [ ] `GET /api/progress/summary` — trả tổng % hoàn thành, điểm quiz, tổng giờ tiết kiệm
- [ ] `POST /api/journal` — ghi nhật ký (hours_saved, usefulness_score, note?)
- [ ] `GET /api/journal` — lịch sử nhật ký
- [ ] Schema DB: `journals` (user_id, hours_saved, usefulness_score, note, logged_at)

**Acceptance Criteria:**
- [ ] Ghi nhật ký → tổng giờ tiết kiệm cập nhật ngay
- [ ] Summary trả đúng số liệu
- [ ] Không thể ghi nhật ký âm giờ

---

#### [FE-08] Progress Dashboard (Personal)

**Mô tả:** Màn tiến độ cá nhân — tổng hợp % học, điểm quiz, giờ tiết kiệm.

**Tasks:**
- [ ] Stats card: % hoàn thành, tổng điểm quiz, tổng giờ tiết kiệm
- [ ] Module list với trạng thái từng module
- [ ] Journal widget: nút "Ghi hôm nay" (1-tap) → modal chọn giờ + mức hữu ích
- [ ] Lịch sử nhật ký (dạng list)
- [ ] Empty state khi chưa có data

**Acceptance Criteria:**
- [ ] Số liệu đồng bộ real-time với BE
- [ ] Ghi nhật ký từ modal → cập nhật tổng ngay
- [ ] Responsive

---

#### [FE-09] Navigation & Layout

**Mô tả:** Shell chung cho app: navigation bar, routing.

**Tasks:**
- [ ] Bottom nav (mobile) hoặc sidebar (desktop): Lộ trình, AI Tutor, Quiz, Tiến độ
- [ ] Header: logo + tên user + logout
- [ ] Route guards: chưa login → redirect `/login`, chưa onboard → redirect `/onboarding`
- [ ] 404 page
- [ ] Loading state toàn app (global spinner)

---

#### [BE-09] Leads API (Landing Page)

**Mô tả:** Lưu email pre-launch từ landing page.

**Tasks:**
- [ ] `POST /api/leads` — nhận email, lưu DB
- [ ] Schema DB: `leads` (id, email, created_at)
- [ ] Validate email format

---

#### [BE-10] Seed Data & Demo Accounts

**Mô tả:** Data mẫu và tài khoản demo để demo sản phẩm.

**Tasks:**
- [ ] Script seed: 4 role, mỗi role 3 module + content + quiz + starter kit
- [ ] Demo account learner: `demo-sales@ai-tro-ly.com` / `demo123`
- [ ] Demo account learner (role khác): `demo-accounting@ai-tro-ly.com` / `demo123`
- [ ] Demo data: progress 60%, đã có quiz result, đã có journal entries

**Acceptance Criteria:**
- [ ] Chạy `npm run seed` → DB có đủ data
- [ ] Login demo account → thấy ngay lộ trình + tiến độ

---

## Checklist MVP Done — Phase 1

> Đây là definition of done cho Phase 1. Tất cả items dưới đây phải pass trước khi demo.

### ✅ Core Flow
- [ ] Đăng ký tài khoản mới → onboarding → vào home thành công
- [ ] Chọn role → lộ trình đúng vai trò hiển thị
- [ ] Mở module → đọc nội dung → đánh dấu hoàn thành → % cập nhật
- [ ] Hỏi AI Tutor → nhận trả lời có ví dụ sát vai trò
- [ ] Làm quiz → xem điểm + giải thích → điểm lưu vào DB
- [ ] Ghi nhật ký giờ tiết kiệm → tổng cập nhật
- [ ] Xem màn tiến độ cá nhân: % + điểm + giờ

### ✅ Auth & Security
- [ ] Đăng nhập / đăng xuất hoạt động
- [ ] Route guard: trang protected không thể vào khi chưa login
- [ ] API key AI không expose ra client
- [ ] Password được hash

### ✅ Content & Data
- [ ] ≥4 role có lộ trình
- [ ] Mỗi role ≥3 module có content thật (không lorem ipsum)
- [ ] Mỗi module có ≥3 câu quiz + giải thích
- [ ] Mỗi role có starter kit (prompt mẫu + công cụ)

### ✅ UX / UI
- [ ] Responsive: chạy tốt trên mobile (375px) và desktop (1280px)
- [ ] Loading state cho các action async (login, submit, AI reply)
- [ ] Error state hiển thị rõ ràng (không crash trắng)
- [ ] Empty state cho màn chưa có data

### ✅ Non-functional
- [ ] Trang chính load < 3 giây
- [ ] AI Tutor phản hồi bắt đầu < 5 giây
- [ ] Rate-limit AI Tutor hoạt động (không để burn API budget)
- [ ] Deploy lên public URL (Vercel / Railway / Render)

### ✅ Demo Ready
- [ ] Demo account có sẵn với data mẫu
- [ ] Script seed chạy được trên fresh DB
- [ ] Landing page live với form thu lead

---

## Phase 2 — Backlog (Sau Phase 1)

| ID | Tính năng | User Story |
|----|-----------|------------|
| GD2-01 | Dashboard quản lý (Manager view) | US-07 |
| GD2-02 | Quản lý nhân viên (HR add/manage accounts) | US-08 |
| GD2-03 | Công cụ AI gợi ý theo vai trò (nâng cao) | US-06 |
| GD2-04 | Thanh toán / subscription | — |
| GD2-05 | AI Agent tự thiết kế lộ trình | — |

---

## Ghi chú kỹ thuật

### Tech Stack gợi ý (Phase 1)
| Layer | Stack |
|-------|-------|
| Frontend | Next.js 14 (App Router) + TailwindCSS |
| Backend | Next.js API Routes hoặc FastAPI |
| Database | PostgreSQL (Supabase) hoặc SQLite (dev) |
| Auth | NextAuth.js hoặc custom JWT |
| AI | OpenAI GPT-4o-mini hoặc Gemini Flash |
| Deploy | Vercel (FE) + Railway/Render (BE nếu tách) |
| Cache | Redis (Upstash) — optional cho rate-limit |

### Naming Convention
- Branch: `feat/[name]/[task-id]` — ví dụ: `feat/haidm/be-01-auth`
- Commit: `[BE-01] Add auth register endpoint`
- File: snake_case cho backend, kebab-case cho frontend components

---

*Spec này được tạo dựa trên PRD v1.0 và UI Flow diagram của Team 09*  
*Cập nhật lần cuối: 08/06/2026*
