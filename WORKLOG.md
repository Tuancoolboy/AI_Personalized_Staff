# WORKLOG — Team 9

> Technical decisions, task assignments, brainstorming, important bugs.
> Update mỗi khi team đưa ra quyết định kỹ thuật hoặc thay đổi hướng đi.
> Nguyên tắc: ghi theo dòng thời gian, không sửa lịch sử như thể quyết định mới đã có từ đầu.

---

## Format mỗi entry

```md
## [YYYY-MM-DD] — Tiêu đề quyết định
**Context:** Vì sao phải quyết định lúc này
**Options:** Các phương án đã cân nhắc
**Decision:** Chốt phương án nào và lý do
**Owner:** Ai chịu trách nhiệm
**Status:** Active / Reversed / Superseded
```

---

## [2026-05-31] — Chọn nhóm lĩnh vực: AI Literacy (081-091)

**Context:** Cần chọn 1 nhóm lĩnh vực trong 10 nhóm để khoanh vùng đề tài. 250 đề rải khắp các lĩnh vực, không thể đọc kỹ tất cả trong Sprint 0.

**Options:**
- Y tế (071-080): volume buyer lớn, social impact rõ, nhưng team thiếu domain knowledge y khoa và có rủi ro compliance.
- Bảo mật (091-100): chủ đề hot, nhưng cần background đặc thù.
- AI Literacy (081-091): đào tạo nhân sự dùng AI, match với kinh nghiệm team về tư vấn AI automation và đào tạo SME.
- Các nhóm còn lại: chưa có competitive advantage rõ ràng.

**Decision:** Chọn **AI Literacy** làm nhóm chính để phân tích sâu.

**Owner:** Cả team

**Status:** Active

---

## [2026-05-31] — Shortlist hướng ban đầu trong AI Literacy

**Context:** Sau khi chọn nhóm AI Literacy, team cần shortlist một số hướng có khả năng phát triển thành web app trong thời gian build phase.

**Tiêu chí filter ban đầu:**
1. Có tạo ra giá trị thực tế cho doanh nghiệp không?
2. Demo cuối kỳ có thuyết phục không?
3. Team có nội dung thật và kinh nghiệm liên quan không?
4. MVP có khả thi trong vài sprint không?

**Shortlist ban đầu:**
- AI20K-084 — Competency Assessment
- AI20K-086 — Use Case Discovery
- AI20K-089 — AI Automation Learning

**Decision:** Trong Sprint 0, team tạm ưu tiên phân tích AI20K-089 vì demo automation workflow có vẻ trực quan. Các hướng khác vẫn được giữ để cân nhắc.

**Owner:** Cả team

**Status:** Superseded bởi quyết định chốt AI20K-083 ngày 04/06/2026

---

## [2026-05-31] — Ưu tiên tạm thời AI20K-089, giữ 084/086 làm backup

**Context:** Sau shortlist ban đầu, team cần một hướng để đào sâu trong Sprint 0/Sprint 1. AI20K-089 có vẻ mạnh vì team có kinh nghiệm automation và có thể demo workflow chạy thật.

**Options:**
- AI20K-084: hợp với đào tạo năng lực AI, nhưng demo dễ thành bảng điểm và cần scoring tốt.
- AI20K-086: dễ build hơn, nhưng rủi ro bị xem như prompt/use-case generator.
- AI20K-089: demo trực quan nhất, nhưng có rủi ro sandbox automation và hạ tầng workflow.

**Decision:** Tạm ưu tiên **AI20K-089** để phân tích sâu, giữ AI20K-084 và AI20K-086 làm backup.

**Owner:** Cả team

**Status:** Superseded bởi quyết định chốt AI20K-083 ngày 04/06/2026

---

## [2026-05-31] — Setup hạ tầng: GitHub repo + AI logging hook

**Context:** Chương trình AI20K Cohort 2 yêu cầu mỗi team có repo official với pre-configured AI logging hooks. Hooks tự động log prompt từ AI tools để phục vụ đánh giá AI literacy.

**Options:**
- Setup ngay từ Sprint 0 để log cả phần research và planning.
- Chờ đến Sprint 2 khi bắt đầu code mới setup.

**Decision:** Setup ngay từ Sprint 0 để log đầy đủ cả strategic thinking, research, planning và build.

**Setup đã làm:**
1. Clone `AI20K-Build-Cohort-2/C2-App-009` về máy.
2. Chạy script setup hooks.
3. Tạo `.env` từ `.env.example`.
4. Verify pre-push hook tồn tại.

**Owner:** Lucas

**Status:** Active

---

## [2026-05-31] — Khởi tạo bộ document: README + JOURNAL + WORKLOG

**Context:** Repo cần bộ tài liệu cốt lõi để team mới đọc vào nắm được tiến độ, quyết định và learning log.

**Decision:** Tạo 3 file chính:
- `README.md`: project overview, scope, kế hoạch.
- `JOURNAL.md`: learning journal theo sprint/tuần.
- `WORKLOG.md`: decision log theo ngày.

**Quy ước update:**
- README cập nhật khi có major change về đề tài, MVP scope hoặc kế hoạch.
- JOURNAL cập nhật trước mỗi PR hoặc khi kết thúc sprint.
- WORKLOG cập nhật mỗi khi có quyết định mới.

**Owner:** Lucas khởi tạo, cả team duy trì

**Status:** Active

---

## [2026-06-04] — Chốt đề tài AI20K-083

**Context:** Sau Sprint 0, team cần chuyển từ shortlist sang đề tài chính thức để bắt đầu thiết kế MVP. Hướng AI20K-089 có điểm mạnh về demo automation nhưng kéo theo rủi ro sandbox, hạ tầng workflow và scope kỹ thuật lớn. Ngày 04/06, team review lại tài liệu đề bài và đưa AI20K-083 vào bàn cân vì đề này vẫn thuộc nhóm AI Literacy nhưng scope web app rõ và ít rủi ro hạ tầng hơn. Team muốn một đề tài vừa fit yêu cầu web app, vừa đủ rõ buyer, vừa khả thi hơn trong thời gian ngắn.

**Nguồn quyết định:** Tài liệu "Dự án 1 - AI Trợ Lý Phổ Cập Kiến Thức AI Nền Tảng Cho Nhân Viên".

**Options đã cân nhắc:**

| Tiêu chí | AI20K-083 | AI20K-084 | AI20K-086 | AI20K-089 |
|---|---|---|---|---|
| MVP feasibility | Cao: learning path + tutor + quiz + dashboard | Trung bình: cần rubric/scoring năng lực tốt | Cao: LLM/RAG gợi ý use case | Trung bình-thấp: cần sandbox/automation runtime |
| Buyer clarity | Doanh nghiệp 10-200 nhân viên | HR/L&D | Cá nhân/team muốn tìm use case | SME/freelancer automation |
| Demo strength | Flow học end-to-end + dashboard | Bảng năng lực | List use case | Workflow chạy thật |
| Technical risk | Thấp-trung bình | Trung bình | Thấp nhưng dễ mỏng | Cao nhất |
| Fit web app requirement | Rõ: auth, user, learning, admin dashboard | Rõ | Rõ nhưng cần tránh prompt wrapper | Rõ nhưng nặng infra |

**Decision:** Chốt **AI20K-083 — AI Trợ Lý Phổ Cập Kiến Thức AI Nền Tảng Cho Nhân Viên**. AI20K-089 bị thay thế vì rủi ro sandbox/automation vượt quá mức cần thiết cho MVP; có thể giữ làm hướng mở rộng sau khi core learning app chạy ổn.

**Lý do:**
- Nhắm đúng pain point doanh nghiệp 10-200 người: nhân viên muốn dùng AI nhưng không biết bắt đầu từ đâu.
- Giải pháp có thể demo tốt bằng learning path cá nhân hóa, AI tutor, bài kiểm tra tình huống và dashboard tiến bộ.
- Không yêu cầu sandbox automation phức tạp ở MVP.
- Có mô hình giá rõ: 300.000 VNĐ/user/tháng hoặc 2.000.000 VNĐ/tháng cho 10 users.

**Owner:** Cả team

**Status:** Active

---

## [2026-06-05] — Chốt kế hoạch làm việc sau khi chọn AI20K-083

**Context:** Sau khi chốt đề ngày 04/06, team cần thống nhất cách làm để bắt đầu build đúng scope, tránh vừa làm vừa đổi hướng.

**Decision:** Chia kế hoạch làm việc theo action table để có thể bước vào scaffold MVP.

| Task | Owner tạm thời | Deadline | Artifact | Acceptance criteria | Status |
|---|---|---|---|---|---|
| Persona + user journey | Lucas | 07/06 | `docs/user-journey.md` | Có learner persona, manager persona, end-to-end journey | Planned |
| Lesson/content outline | Tuancoolboy | 07/06 | `docs/content-outline.md` | Có outline AI nền tảng cho ít nhất 2 role mẫu | Planned |
| Wireframe notes | Tuancoolboy | 07/06 | `docs/wireframe-notes.md` | Có màn onboarding, lesson, tutor, assessment, dashboard | Planned |
| Data model + AI flow | minhhai203 | 07/06 | `docs/data-and-ai-flow.md` | Có entity user/role/lesson/quiz/progress và tutor context contract | Planned |
| Tech stack decision | minhhai203 | 07/06 | `docs/tech-stack.md` | Chốt frontend, backend, storage, LLM provider, deploy target | Planned |
| Demo plan | Cả team | 08/06 | `docs/demo-plan.md` | Có seed data, demo account, demo script, public URL plan | Planned |

**MVP nguyên tắc:**
- Làm tốt luồng học AI nền tảng cho 1-2 vai trò trước.
- Tập trung vào trải nghiệm học, hỏi AI, làm bài tình huống và xem tiến bộ.
- Chỉ mở rộng role/content sau khi core flow chạy ổn.
- Ngày 05/06 chốt feature/MVP scope; tech stack là action item riêng cần chốt trước scaffold code.

**Owner:** Cả team

**Status:** Active

---

<!-- Decision tiếp theo thêm ở đây, mới nhất ở dưới cùng -->

---

## [2026-06-08] — Đồng bộ hóa cấu trúc dự án theo template ai20k-agent-template

**Context:** Dự án bước vào Sprint 1, cần thiết lập một cấu trúc thư mục chuẩn hóa và đầy đủ thành phần theo yêu cầu của BTC AI20K Build Phase (bao gồm FastAPI backend, LangGraph agent, Docker, CI/CD workflow, tài liệu hướng dẫn và bộ unit test).

**Options:**
- Tự dựng cấu trúc và các cấu hình Docker/CI/CD thủ công: Mất nhiều thời gian và có nguy cơ bỏ sót các deliverables bắt buộc của BTC.
- Sao chép cấu trúc và mã nguồn mẫu hữu ích từ template chính thức `ai20k-agent-template`: Nhanh chóng, chuẩn hóa, đầy đủ công cụ kiểm thử và tài liệu của chương trình.

**Decision:** Thực hiện clone và sao chép cấu trúc từ template chính thức.
- **Source & Tests:** Sao chép `src/` (FastAPI + LangGraph skeleton) và `tests/` (unit tests mẫu), sửa lỗi tương thích async fixture bằng cách cấu hình `pytest.ini`.
- **DevOps:** Sao chép `Dockerfile`, `docker-compose.yml`, `Makefile`, `.dockerignore`, `ruff.toml` và `.github/workflows/ci.yml`.
- **Tài liệu & Đánh giá:** Sao chép `ARCHITECTURE.md`, `README_boilerplate.md`, `eval/`, `presentation/` và `docs/guide/`.
- **Sáp nhập cấu hình:** Thực hiện merge nội dung `.env`, `.env.example`, và `.gitignore` từ template vào dự án hiện tại để đảm bảo giữ nguyên mã khóa AI logging được BTC cấu hình riêng trước đó.

**Owner:** Antigravity & minhhai203

**Status:** Active

---

## [2026-06-08] — Chốt tech stack: Next.js 16 + Tailwind v4 + Supabase + OpenAI

**Context:** Sprint 1 chốt MVP feature scope nhưng tech stack chưa thành artifact riêng. Bắt đầu Sprint 2 phải có stack rõ ràng trước khi scaffold.

**Options:**
- Next.js 14/15 (App Router): training data ổn, ít breaking changes.
- **Next.js 16 (App Router):** mới release, có breaking changes (`middleware` rename `proxy`, Turbopack default) nhưng đi cùng template `create-next-app` mới nhất, deploy Vercel tối ưu.
- React + Vite SPA: nhanh nhưng không có SSR cho landing SEO + không có Route Handler tiện cho /api/chat.
- Astro: nice cho landing nhưng phức tạp cho /quan-ly dashboard.

**Decision:** **Next.js 16.2.7** vì đi cùng latest Vercel template, hỗ trợ Tailwind v4 sẵn, và ta có thể đọc docs offline trong `node_modules/next/dist/docs/` để verify từng API mới.

**Owner:** Lucas (đã scaffold)

**Status:** Active

---

## [2026-06-08] — Storage: Supabase + RLS · LLM: OpenAI gpt-4o-mini

**Context:** Cần storage cho user data (profiles, progress, time logs, quiz results, chat usage) + LLM cho /tro-ly tutor.

**Options:**
- Storage: Supabase / Firebase / PlanetScale + tự code auth.
- LLM: OpenAI / Anthropic Claude / Google Gemini / self-host Llama.

**Decision:**
- **Supabase** vì có Postgres + Auth + RLS built-in, free tier đủ cho MVP, schema viết SQL chuẩn dễ migrate sau. Schema 6 bảng trong `supabase/migrations/0001_init.sql`, RLS strict (`auth.uid() = user_id`).
- **OpenAI gpt-4o-mini** vì giá ~22.000đ/người/tháng đáp ứng biên gộp ghế nền 100k/user. (CLAUDE.md §11 chốt rate-limit 30 lượt/ngày/user.)

**Owner:** Lucas (đã wire schema)

**Status:** Active

---

## [2026-06-09] — Demo mode (localStorage fallback) cho lúc chưa có Supabase + OpenAI

**Context:** Khi demo thầy hoặc test local, không phải lúc nào cũng có Supabase project setup sẵn. App phải dùng được luôn.

**Options:**
- Bắt thầy/teammate tự setup Supabase project trước khi xem demo (~15 phút).
- Mock toàn bộ backend bằng JSON file (nặng, mất ý nghĩa demo).
- **Detect env thiếu → tự fall back sang localStorage** (cho user-scoped data) + canned responses (cho /tro-ly).

**Decision:** Option 3. Logic:
- `lib/supabase/is-configured.ts` check `NEXT_PUBLIC_SUPABASE_URL` + `_ANON_KEY` có không.
- Thiếu → set cookie `ai_troly_demo_session` + dùng `lib/demo-storage.ts` (localStorage wrapper).
- `/tro-ly` thiếu OpenAI key → dùng `lib/tro-ly-canned-responses.ts` (canned answer theo regex match câu hỏi + role).
- Banner cam ở đầu `(app)/layout` báo user biết đang ở demo mode.

Khi env có sẵn → code tự nhận biết và dùng real backend, không cần thay code.

**Owner:** Lucas

**Status:** Active

**Risk note:** Tech debt khi launch real — phải đảm bảo demo paths không bị users tìm thấy ở production. Phương án: assert env trong CI/CD pipeline trước deploy production.

---

## [2026-06-09] — Charts dùng recharts (cho dashboard manager)

**Context:** `/quan-ly` dashboard cần 3 biểu đồ (bar theo phòng ban, donut trạng thái, line trend 6 tuần).

**Options:**
- **recharts:** React-friendly, ~92KB gzip, declarative JSX.
- chart.js + react-chartjs-2: như prototype HTML, ~67KB gzip nhưng imperative API.
- nivo / visx: feature-rich nhưng nặng (>200KB).
- Custom SVG: 0 dep nhưng code phức tạp + maintain khó.

**Decision:** **recharts** vì idiomatic React, dễ maintain, performance OK với 12 nhân viên data.

**Owner:** Lucas

**Status:** Active

---

## [2026-06-09] — Role detection cho demo: email pattern matching

**Context:** Demo mode không có database để query `user_type`. Phải biết user là nhân viên hay quản lý ngay khi login.

**Options:**
- Hỏi user "Bạn là ai?" sau khi login (thêm 1 màn hình).
- Set `userType` cố định trong cookie test, dev tự đổi.
- **Detect qua email pattern** (`quanly@`, `manager@`, `hr@`, `admin@`, `truongphong`).

**Decision:** Option 3 — UX gọn nhất cho demo. Khi có Supabase thật → query `profiles.user_type` (TODO marker đã ghi trong `(app)/layout.tsx`).

**Owner:** Lucas

**Status:** Active

---

## [2026-06-09] — File middleware.ts rename sang proxy.ts (Next 16)

**Context:** Khi chạy `npm run dev` thấy warning:
> The "middleware" file convention is deprecated. Please use "proxy" instead.

**Decision:** Rename file + đổi function name. Đã đọc `node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/proxy.md` xác nhận API signature giống hệt. Chỉ đổi tên file + tên function.

**Owner:** Lucas

**Status:** Active

**Bài học:** Tin docs offline trong `node_modules/next/dist/docs/` thay vì training data Claude khi gặp Next 16 API. AGENTS.md đầu repo đã nhắc.
