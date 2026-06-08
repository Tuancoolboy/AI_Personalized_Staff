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

## User Story → Task Traceability

| User Story | Mô tả | Tasks |
|-----------|-------|-------|
| US-01 | Lộ trình học AI theo vai trò | BE-03, BE-05, FE-04, FE-05 |
| US-02 | Hỏi trợ lý AI theo ngữ cảnh | BE-06, FE-06 |
| US-03 | Kiểm tra tình huống thực tế | BE-07, FE-07 |
| US-04 | Nhật ký "tiết kiệm giờ" | BE-08, FE-05 (1-tap), FE-08 |
| US-05 | Đăng ký/đăng nhập | BE-01, FE-02 |
| US-06 (P1 scope) | Gợi ý công cụ AI → **Starter Kit trong lộ trình** | BE-03 (starter_kit_json), FE-05 |
| US-07 | Dashboard quản lý | ❌ Phase 2 |
| US-08 | Quản lý tài khoản nhân viên | ❌ Phase 2 |

> **Ghi chú US-06:** Phạm vi Phase 1 của US-06 = Starter Kit (bộ prompt mẫu + danh sách công cụ AI) được hiển thị trong mỗi module của lộ trình. Không có màn gợi ý riêng. Nâng cao (AI-driven recommendation) → Phase 2.

---

## Tech Stack — ĐÃ CHỐT

> [!IMPORTANT]
> Tech stack đã chốt. Không dùng "hoặc" — team thống nhất 1 stack duy nhất.

| Layer | Stack | Lý do |
|-------|-------|-------|
| Frontend | **Next.js 14 (App Router)** + TailwindCSS | App Router là default mới, SSR/SSG tốt |
| Backend | **Next.js API Routes** (monorepo) | Không cần tách service, đơn giản cho team nhỏ |
| Database | **PostgreSQL** (Supabase) | Hosted, free tier đủ MVP, có auth tích hợp nếu cần |
| Auth | **Custom JWT** (jose + bcrypt) | Nhẹ hơn NextAuth cho MVP, kiểm soát hoàn toàn |
| AI | **OpenAI GPT-4o-mini** | Rẻ nhất, chất lượng đủ cho Q&A cơ bản |
| Deploy | **Vercel** (full-stack) | Zero config cho Next.js |
| Rate-limit | **DB table** (user_tutor_usage) | Không cần Redis cho Phase 1, đủ perf |

---

## Standard Error Format

> Tất cả API endpoints phải trả error theo format này:

```json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "Mô tả lỗi cho user (tiếng Việt)",
    "details": {}
  }
}
```

**Error codes chuẩn:**
| Code | HTTP Status | Khi nào |
|------|:-----------:|--------|
| `VALIDATION_ERROR` | 400 | Field thiếu hoặc sai format |
| `UNAUTHORIZED` | 401 | Chưa login hoặc token hết hạn |
| `FORBIDDEN` | 403 | Không có quyền |
| `NOT_FOUND` | 404 | Resource không tồn tại |
| `CONFLICT` | 409 | Duplicate (email đã tồn tại...) |
| `RATE_LIMIT_EXCEEDED` | 429 | Vượt giới hạn |
| `INTERNAL_ERROR` | 500 | Lỗi server không xác định |

---

## Database ER Diagram

```mermaid
erDiagram
    users {
        uuid id PK
        varchar email UK
        varchar password_hash
        varchar name
        varchar role "sales | accounting | marketing | operations | other"
        varchar ai_level "beginner | basic | frequent"
        timestamp onboarded_at
        timestamp created_at
    }
    
    learning_paths {
        uuid id PK
        varchar role
        varchar title
        text description
    }
    
    modules {
        uuid id PK
        uuid learning_path_id FK
        varchar title
        int duration_min
        int order_index
        text content_md
        jsonb starter_kit_json
    }
    
    user_progress {
        uuid id PK
        uuid user_id FK
        uuid module_id FK
        varchar status "not_started | in_progress | completed"
        timestamp completed_at
    }
    
    quiz_questions {
        uuid id PK
        uuid module_id FK
        text question
        jsonb options_json
        varchar correct_answer
        text explanation
    }
    
    quiz_results {
        uuid id PK
        uuid user_id FK
        uuid module_id FK
        int score
        jsonb answers_json
        timestamp submitted_at
    }
    
    journals {
        uuid id PK
        uuid user_id FK
        float hours_saved
        int usefulness_score "1-10"
        text note
        timestamp logged_at
    }
    
    user_tutor_usage {
        uuid id PK
        uuid user_id FK
        date usage_date
        int count
    }
    
    leads {
        uuid id PK
        varchar email
        timestamp created_at
    }
    
    users ||--o{ user_progress : has
    users ||--o{ quiz_results : takes
    users ||--o{ journals : logs
    users ||--o{ user_tutor_usage : uses
    learning_paths ||--|{ modules : contains
    modules ||--o{ user_progress : tracked_by
    modules ||--o{ quiz_questions : has
    modules ||--o{ quiz_results : scored_in
```

> **Ghi chú schema:**  
> - Phase 1 dùng 1 bảng `users` cho cả auth + profile. Phase 2 nên tách `user_profiles` khi thêm field manager/HR.  
> - `quiz_results`: mỗi lần submit quiz tạo 1 record mới (append). `GET /api/progress` lấy **điểm cao nhất** (max) để tính tiến độ. FE hiển thị best score.

---

## Tổng quan kiến trúc Phase 1

```
Frontend (Next.js 14 — App Router)
  app/
  ├── (public)/
  │   ├── page.tsx            ← Landing Page
  │   ├── login/page.tsx
  │   └── register/page.tsx
  ├── (protected)/
  │   ├── onboarding/page.tsx
  │   ├── home/page.tsx       ← Lộ trình
  │   ├── lessons/[id]/page.tsx
  │   ├── tutor/page.tsx      ← AI Tutor Chat
  │   ├── quiz/[id]/page.tsx
  │   └── progress/page.tsx
  └── api/
      ├── auth/
      ├── user/
      ├── learning-path/
      ├── modules/
      ├── tutor/
      ├── quiz/
      ├── progress/
      ├── journal/
      ├── leads/
      └── events/              ← Event tracking
```

---

## Flow chính — User Journey (Phase 1)

```
Landing Page → Đăng ký → Onboarding (chọn vai trò + trình độ AI)
  → Home/Lộ trình → Mở Module → Học bài → [Ghi nhật ký 1-tap]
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

**Mô tả:** Lưu và cập nhật vai trò + trình độ AI của người dùng sau onboarding.

**Tasks:**
- [ ] `GET /api/user/me` — trả về profile + role + ai_level hiện tại
- [ ] `PUT /api/user/me/role` — cập nhật role + ai_level sau onboarding
- [ ] Schema DB: field `role` (enum: `sales`, `accounting`, `marketing`, `operations`, `other`), `ai_level` (enum: `beginner`, `basic`, `frequent`), `onboarded_at`

**API Contract:**
```json
// PUT /api/user/me/role
{ "role": "sales", "ai_level": "beginner" }

// GET /api/user/me → Response
{ "id": "...", "email": "...", "name": "...", "role": "sales", "ai_level": "beginner", "onboarded_at": "..." }
```

**Acceptance Criteria:**
- [ ] Sau onboarding, role + ai_level được lưu đúng
- [ ] `/me` trả đúng role + ai_level của user đang login
- [ ] Chưa chọn role → `onboarded_at` null, `ai_level` null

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

**Mô tả:** Trang giới thiệu sản phẩm + thu email pre-launch. Chạy song song lúc phát triển (PRD mục 4).

**Tasks:**
- [ ] Hero section: headline "Giúp nhân viên áp dụng AI ngay trong tuần đầu" + sub + CTA "Dùng thử miễn phí" → link `/register`
- [ ] Value proposition: 3 tính năng chính (Lộ trình cá nhân hóa, AI Tutor sát công việc, Đo lường tiến bộ)
- [ ] Social proof section: placeholder cho testimonial / số liệu ("500+ nhân viên đã tham gia" — placeholder)
- [ ] Form thu email: input email + submit → gọi `POST /api/leads` → toast "Đã đăng ký!"
- [ ] CTA cuối trang: "Bắt đầu ngay" → `/register`
- [ ] Responsive mobile (375px) / tablet (768px) / desktop (1280px)
- [ ] SEO: title tag, meta description, OG image, structured data
- [ ] Event tracking: `landing_page_view`, `lead_form_submit`, `cta_click`

**Acceptance Criteria:**
- [ ] Form submit → email được lưu DB + toast confirmation
- [ ] Hiển thị đúng trên mobile (375px) và desktop (1280px)
- [ ] Load < 3s (Lighthouse)
- [ ] CTA button dẫn đúng sang `/register`
- [ ] Duplicate email submit → không lỗi, thông báo "Bạn đã đăng ký rồi"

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

**Quiz Retry Policy:**
> Mỗi lần submit tạo 1 record mới (append, không overwrite). `GET /api/progress` lấy **điểm cao nhất** (best score) để tính tiến độ. FE hiển thị best score + số lần thử.

**Acceptance Criteria:**
- [ ] Câu hỏi đúng theo module/role
- [ ] Submit → trả điểm + giải thích từng câu
- [ ] Score ≥70% → module được tính "passed" (dựa trên best score)
- [ ] Điểm được lưu vào DB (append), phản ánh vào tiến độ
- [ ] Làm lại quiz → record mới, best score cập nhật nếu cao hơn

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

### 🔵 SPRINT 4 (Tuần 4–5): Progress + Polish + Event Tracking

---

#### [BE-08] Progress & Journal API

**Mô tả:** API tổng hợp tiến độ cá nhân + nhật ký "tiết kiệm giờ".

> [!IMPORTANT]
> Journal (US-04) là tính năng P1 theo PRD — "bằng chứng tiến bộ" dùng để pitch doanh nghiệp. Nếu bị delay, mất KPI "≥3 giờ/người/tuần tiết kiệm".
> **Mitigation:** Journal 1-tap được tích hợp vào FE-05 (Lesson View) ngay Sprint 2, BE-08 API chuẩn bị từ Sprint 3.

**Tasks:**
- [ ] `GET /api/progress/summary` — trả tổng % hoàn thành, best quiz scores, tổng giờ tiết kiệm
- [ ] `POST /api/journal` — ghi nhật ký (hours_saved, usefulness_score, note?)
- [ ] `GET /api/journal` — lịch sử nhật ký
- [ ] Schema DB: `journals` (user_id, hours_saved, usefulness_score, note, logged_at)

**Acceptance Criteria:**
- [ ] Ghi nhật ký → tổng giờ tiết kiệm cập nhật ngay
- [ ] Summary trả đúng số liệu (dùng best quiz score, không phải latest)
- [ ] Không thể ghi nhật ký âm giờ
- [ ] `hours_saved` validate: >= 0, <= 24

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

#### [BE-11] Event Tracking API

**Mô tả:** Ghi nhận sự kiện người dùng để đo KPI theo PRD mục 2.

**Tasks:**
- [ ] `POST /api/events` — nhận `{ event_name, properties? }`, lưu DB
- [ ] Schema DB: `events` (id, user_id, event_name, properties_json, created_at)
- [ ] Index trên (user_id, event_name, created_at) cho query nhanh

**Events cần track (PRD KPIs):**
| Event | Khi nào | KPI liên quan |
|-------|---------|---------------|
| `onboarding_complete` | Sau onboarding xong | Activation ≥80% |
| `lesson_view` | Mở bài học | Activation |
| `lesson_complete` | Đánh dấu hoàn thành | Completion rate |
| `tutor_message_sent` | Gửi tin cho AI Tutor | Activation (dùng Tutor trong tuần 1) |
| `quiz_submitted` | Submit quiz | Chứng minh hiệu quả |
| `quiz_passed` | Quiz ≥70% | Chứng minh hiệu quả |
| `journal_logged` | Ghi nhật ký giờ | ≥3 giờ/người/tuần |
| `user_return` | Login sau 7+ ngày | Retention ≥40% tuần 2 |

**Acceptance Criteria:**
- [ ] Events được lưu DB với timestamp
- [ ] Có thể query: "bao nhiêu user complete onboarding trong 7 ngày?"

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

### Naming Convention
- Branch: `feat/[name]/[task-id]` — ví dụ: `feat/haidm/be-01-auth`
- Commit: `[BE-01] Add auth register endpoint`
- File path convention: **App Router** → `app/` directory (không dùng `pages/`)
- Components: `components/[feature]/ComponentName.tsx` (PascalCase)

### Password Validation (BE-01)
- Min length: 8 chars
- Max length: 128 chars
- Phase 1: không yêu cầu complexity (uppercase/lowercase/special char)
- Phase 2: có thể thêm zxcvbn strength meter

---

*Spec này được tạo dựa trên PRD v1.0 và UI Flow diagram của Team 09*  
*Reviewed bởi PM Agent + Senior Engineer Agent*  
*Cập nhật lần cuối: 08/06/2026 (v1.1 — post-review)*
