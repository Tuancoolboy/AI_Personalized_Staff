# Team 9 — AI20K Build Cohort 2

> **Chương trình:** Gen AI Engineer — VinUni x Vingroup (AI20K Cohort 2)
> **Team:** 9
> **Đề tài đã chốt:** AI20K-083 — AI Trợ Lý Phổ Cập Kiến Thức AI Nền Tảng Cho Nhân Viên
> **Ngày chốt đề:** 04/06/2026
> **Ngày chốt kế hoạch làm việc:** 05/06/2026
> **Lĩnh vực:** AI Literacy — AI nền tảng cho nhân viên doanh nghiệp
> **Tech Stack định hướng:** Web app + LLM tutor + role-based learning + assessment dashboard

---

## Trạng Thái Hiện Tại

> Cập nhật 09/06/2026: repo đã có UI demo end-to-end bằng **Next.js 16.2.7**, không dùng Vite. Nguồn đúng mới nhất cho việc tiếp tục code là `docs/specs/PROJECT-CONTINUATION.md`.

| Hạng mục | Trạng thái |
|---|---|
| UI demo | Đã có landing, auth, onboarding, lộ trình, trợ lý demo, tiến bộ, quiz, dashboard quản lý demo |
| Deploy demo | Dùng Vercel preset **Next.js**, env để trống để chạy demo mode |
| Repo team | `AI20K-Build-Cohort-2/C2-App-009`, branch làm việc `feat/tuan`, PR target `develop` |
| Repo mirror Vercel | `Tuancoolboy/AI_Personalized_Staff`, branch deploy `main` |
| Build local | Next.js 16 cần Node `>=20.9.0`; máy hiện tại Node 18 nên dùng lệnh Node 20 trong checklist |
| Supabase/OpenAI thật | Chưa bắt buộc cho demo deploy; chỉ cấu hình khi cần persistence/AI thật |

Các phần lịch sử bên dưới giữ lại để biết quá trình chọn đề và kế hoạch ban đầu. Khi có mâu thuẫn với trạng thái hiện tại, ưu tiên `AGENTS.md`, `CLAUDE.md`, `docs/specs/PROJECT-CONTINUATION.md`, và `package.json`.

---

## Mục Lục

- [Trạng Thái Hiện Tại](#trạng-thái-hiện-tại)
- [Thông Tin Team](#thông-tin-team)
- [Tiến Trình Chọn Đề Theo Ngày](#tiến-trình-chọn-đề-theo-ngày)
- [Đề Tài Đã Chốt](#đề-tài-đã-chốt)
- [Khách Hàng & Bài Toán](#khách-hàng--bài-toán)
- [Định Hướng Sản Phẩm](#định-hướng-sản-phẩm)
- [Kế Hoạch Làm Việc](#kế-hoạch-làm-việc)
- [Cấu Trúc Repo](#cấu-trúc-repo)
- [Repo Setup](#repo-setup)

---

## Thông Tin Team

| | |
|---|---|
| **Team** | 9 |
| **Thành viên** | minhhai203, Tuancoolboy, lucasaivn |
| **Chương trình** | AI20K Build Phase — Cohort 2 |
| **Repo official** | `AI20K-Build-Cohort-2/C2-App-009` |
| **Đề tài hiện tại** | AI20K-083 *(đã chốt ngày 04/06/2026)* |

---

## Tiến Trình Chọn Đề Theo Ngày

### 31/05/2026 — Sprint 0: Khởi động và shortlist ban đầu

Team rà soát ngân hàng đề AI20K, chọn nhóm **AI Literacy (081-091)** vì phù hợp với kinh nghiệm của team về tư vấn, đào tạo và triển khai AI cho doanh nghiệp.

Tại thời điểm Sprint 0, team shortlist các hướng có thể phát triển thành sản phẩm:

| Mã đề | Hướng đề tài | Trạng thái tại Sprint 0 |
|---|---|---|
| AI20K-084 | Đánh giá và phát triển năng lực AI nhân viên | Backup |
| AI20K-086 | Khám phá use case AI theo đặc thù công việc | Backup |
| AI20K-089 | Học tích hợp và tự động hóa AI no-code | Candidate ưu tiên ban đầu |

Lưu ý: Đây là trạng thái phân tích ban đầu, chưa phải quyết định cuối cùng.

Trong cùng ngày, team từng tạm ưu tiên **AI20K-089** vì demo automation workflow có vẻ trực quan. Mốc này được giữ lại trong `WORKLOG.md` như một quyết định đã bị thay thế, để lịch sử dự án không bị rewrite.

### 04/06/2026 — Chốt đề tài chính thức

Sau khi team review lại tài liệu đề bài và phạm vi build, **AI20K-083** được đưa vào bàn cân vì giải quyết cùng nhóm AI Literacy nhưng ít rủi ro kỹ thuật hơn so với sandbox automation. Team thảo luận lại về phạm vi, buyer, khả năng demo và mức độ phù hợp với yêu cầu web app, sau đó **chốt AI20K-083**:

> **AI Trợ Lý Phổ Cập Kiến Thức AI Nền Tảng Cho Nhân Viên**

Lý do chốt hướng này:

- Phạm vi phù hợp hơn cho MVP web app trong thời gian ngắn.
- Buyer rõ ràng: doanh nghiệp 10-200 nhân viên cần đào tạo AI nền tảng cho nhiều phòng ban.
- Không cần giải quyết sandbox automation phức tạp ngay từ MVP.
- Dễ thể hiện giá trị qua lộ trình học cá nhân hóa, AI tutor, bài kiểm tra tình huống và dashboard tiến bộ.
- Có thể mở rộng về sau sang use case discovery hoặc automation learning nếu còn thời gian.

| Tiêu chí | AI20K-083 | AI20K-084 | AI20K-086 | AI20K-089 |
|---|---|---|---|---|
| MVP feasibility | Cao | Trung bình | Cao | Trung bình-thấp |
| Buyer clarity | Doanh nghiệp 10-200 nhân viên | HR/L&D | Cá nhân/team muốn tìm use case | SME/freelancer automation |
| Demo strength | Learning flow + tutor + dashboard | Bảng năng lực | Danh sách use case | Workflow chạy thật |
| Technical risk | Thấp-trung bình | Cần scoring/assessment tốt | Dễ thành prompt wrapper | Sandbox automation phức tạp |
| Fit web app requirement | Rõ | Rõ | Rõ nhưng dễ mỏng | Rõ nhưng nặng infra |

Kết luận: **AI20K-083 thắng vì đủ rõ buyer, đủ demo được, và phù hợp hơn với timeline MVP**. AI20K-089 được giữ như hướng mở rộng sau này, không còn là đề chính.

### 05/06/2026 — Chốt kế hoạch làm việc

Team thống nhất chuyển từ phase chọn đề sang phase triển khai sản phẩm:

| Track | Owner tạm thời | Deadline | Artifact | Acceptance criteria | Status |
|---|---|---|---|---|---|
| Product scope | Lucas | 07/06 | `docs/user-journey.md` | Persona, user journey, MVP feature list rõ cho user và manager | Planned |
| Content | Tuancoolboy | 07/06 | `docs/content-outline.md` | Có outline bài học cho ít nhất 2 vai trò mẫu | Planned |
| UX/UI | Tuancoolboy | 07/06 | `docs/wireframe-notes.md` | Có flow onboarding, lesson, tutor, assessment, dashboard | Planned |
| Backend/AI | minhhai203 | 07/06 | `docs/data-and-ai-flow.md` | Có data model, tutor context contract, quiz/progress logic | Planned |
| Tech stack | minhhai203 | 07/06 | `docs/tech-stack.md` | Chốt frontend, backend, storage, LLM provider, deploy target trước scaffold | Planned |
| Demo/QA | Cả team | 08/06 | `docs/demo-plan.md` | Có demo script, demo account, seed data, public URL plan | Planned |

Ghi chú: ngày 05/06 team đã chốt **feature/MVP scope**. Tech stack vẫn cần chốt thành artifact riêng trước khi scaffold code.

---

## Đề Tài Đã Chốt

**AI20K-083 — AI Trợ Lý Phổ Cập Kiến Thức AI Nền Tảng Cho Nhân Viên**

### Pitch ngắn

Nhân viên tại các doanh nghiệp 10-200 người đang muốn dùng AI vào công việc nhưng không biết bắt đầu từ đâu, đào tạo tập trung thì tốn kém và nội dung không sát từng vai trò. Team 9 xây dựng web app giúp họ hiểu và áp dụng AI vào đúng công việc trong tuần đầu bằng lộ trình học cá nhân hóa theo vai trò, trợ lý AI giải thích bằng ví dụ đời thường, bài kiểm tra tình huống và dashboard theo dõi năng lực toàn đội.

### Mô hình giá dự kiến

| Gói | Giá dự kiến | Ghi chú |
|---|---:|---|
| Cá nhân | 300.000 VNĐ/tháng | Dành cho user tự học |
| Doanh nghiệp nhỏ | 2.000.000 VNĐ/tháng / 10 users | Tương đương 200.000 VNĐ/user/tháng |

Benchmark chi phí hiện tại: đào tạo tập trung thường tốn khoảng **2.000.000-5.000.000 VNĐ/người/lần**, nội dung khó cá nhân hóa và kết quả học khó đo lường.

---

## Khách Hàng & Bài Toán

### Khách hàng mục tiêu

Nhân viên ở các phòng ban như kế toán, sales, marketing, vận hành tại doanh nghiệp 10-200 người. Họ không nhất thiết có nền tảng kỹ thuật nhưng cần hiểu AI đủ tốt để dùng vào công việc hằng ngày.

### Vấn đề chính

- Không biết AI làm được gì trong đúng công việc của mình.
- Không biết dùng AI sao cho đúng, an toàn và tránh rủi ro.
- Đào tạo tập trung tốn kém, nội dung chung chung, không sát từng vị trí.
- Học xong khó đo được tiến bộ và khó áp dụng ngay.
- Nhân viên mới vào lại phải đào tạo lại từ đầu.

### Kết quả mong muốn

- Người học hiểu AI có thể hỗ trợ công việc của mình ở đâu.
- Biết cách dùng AI đúng cách và có ví dụ gần với vai trò của mình.
- Bắt đầu áp dụng được trong tuần đầu.
- Quản lý theo dõi được tiến bộ và năng lực AI của đội ngũ.

---

## Định Hướng Sản Phẩm

### Top 3 tính năng phải có

| # | Tính năng | Mô tả |
|---|---|---|
| 1 | Lộ trình học cá nhân hóa theo vai trò | Sales học khác kế toán, marketing học khác vận hành; tránh học lý thuyết chung chung |
| 2 | Trợ lý AI trong web app | Đóng vai gia sư, giải thích khái niệm AI bằng ví dụ từ đúng công việc của người học |
| 3 | Bài kiểm tra tình huống + dashboard | Đo tiến bộ bằng tình huống thực tế; quản lý xem được năng lực toàn đội |

### MVP scope

| Module | MVP cần có |
|---|---|
| Auth & user | Đăng nhập, phân biệt user thường và admin/manager |
| Onboarding | Chọn vai trò, phòng ban, trình độ AI hiện tại |
| Learning path | Danh sách bài học nền tảng được cá nhân hóa theo vai trò |
| Lesson view | Nội dung ngắn, ví dụ thực tế, câu hỏi gợi mở |
| AI tutor | Chat theo ngữ cảnh bài học và vai trò người học |
| Assessment | Quiz/tình huống thực tế sau mỗi cụm bài |
| Dashboard | Tiến độ học, điểm đánh giá, trạng thái từng user/team |

### Tech stack định hướng

- **Frontend:** Next.js 16.2.7 App Router + React 19 + TypeScript.
- **UI:** Tailwind CSS v4 + shadcn/ui + Recharts cho dashboard demo.
- **Backend/Data:** Supabase schema sẵn sàng, demo mode dùng cookie/localStorage khi chưa có env.
- **AI:** Chat demo bằng canned responses; OpenAI thật bật sau khi có key và rate-limit.
- **Deployment:** Vercel preset Next.js, demo deploy qua repo mirror cá nhân trước.

---

## Kế Hoạch Làm Việc

### Sprint 0 — 31/05/2026

| Hạng mục | Trạng thái | Ghi chú |
|---|---|---|
| Rà soát ngân hàng đề | Hoàn thành | Chọn nhóm AI Literacy |
| Shortlist hướng sản phẩm | Hoàn thành | 084 / 086 / 089 là shortlist ban đầu |
| Setup repo official + AI hooks | Hoàn thành | Đã có README / JOURNAL / WORKLOG |

### Sprint 1 — 04/06/2026 đến 08/06/2026

| Ngày | Hạng mục | Trạng thái |
|---|---|---|
| 04/06 | Chốt đề tài AI20K-083 | Hoàn thành |
| 05/06 | Chốt feature/MVP scope và kế hoạch track | Hoàn thành |
| 06/06 | Cập nhật documentation theo đề đã chốt | Đang làm |
| 07/06 | Hoàn thiện user journey, wireframe, data model, tech stack | Kế hoạch |
| 08/06 | Sẵn sàng scaffold code MVP | Kế hoạch |

### Sprint 2 — Build MVP

| Hạng mục | Trạng thái |
|---|---|
| Frontend app | Đã có UI demo end-to-end |
| Backend/API | Đã có `/api/leads` demo fallback; Supabase schema sẵn sàng |
| AI tutor flow | Đã có chat demo bằng canned responses; OpenAI thật để sau |
| Assessment + dashboard | Đã có quiz, tiến bộ cá nhân, dashboard quản lý demo |

### Sprint 3 — Test & Deploy

| Hạng mục | Trạng thái |
|---|---|
| QA user flow | Cần smoke test sau Vercel deploy |
| Demo data | Đã có mock/demo data trong app |
| Deployment public URL | Đang deploy qua mirror `Tuancoolboy/AI_Personalized_Staff` trên Vercel |

---

## Cấu Trúc Repo

```
/
├── README.md
├── JOURNAL.md
├── WORKLOG.md
├── .env.example
├── AGENTS.md
├── CLAUDE.md
├── app/
├── components/
├── lib/
├── supabase/
├── scripts/
├── docs/
│   ├── AI20K-083-decision-and-plan.md
│   ├── specs/
│   └── Tóm tắt thông tin về bài tập để team nắm được.html
└── public/
```

---

## Repo Setup

### 1. Clone repo

```bash
git clone https://github.com/AI20K-Build-Cohort-2/C2-App-009.git
cd C2-App-009
```

### 2. Cài pre-push hook

Windows PowerShell:

```powershell
powershell -ExecutionPolicy Bypass -File scripts\setup_hooks.ps1
```

Linux / macOS / Git Bash:

```bash
bash scripts/setup_hooks.sh
```

### 3. Cấu hình env

```bash
cp .env.example .env
```

Env chỉ bắt buộc khi bật Supabase/OpenAI thật. Demo mode có thể chạy không cần file env.

### 4. Quy ước cập nhật tài liệu

- `README.md`: cập nhật khi có thay đổi lớn về đề tài, scope, kế hoạch hoặc trạng thái.
- `JOURNAL.md`: ghi theo sprint/tuần và theo ngày khi có mốc quan trọng.
- `WORKLOG.md`: ghi decision log; không xóa lịch sử, chỉ đánh dấu `Superseded` khi quyết định cũ bị thay thế.
- `docs/`: lưu tài liệu tóm tắt, kế hoạch, user research, wireframe notes và handoff cho team.

---

## MVP Code — Sprint 2 (07/06/2026 – 09/06/2026)

Code MVP web app được scaffold tại root repo này. Xem `package.json`, `app/`, `components/`, `lib/`.

**Tech stack đã chốt:**

- **Framework:** Next.js 16.2.7 (App Router) · React 19 · TypeScript
- **UI:** Tailwind CSS v4 · shadcn/ui · Bricolage Grotesque + Be Vietnam Pro
- **Charts:** recharts (dashboard quản lý)
- **Backend:** Supabase (Postgres + Auth + RLS) — schema sẵn sàng trong `supabase/migrations/`
- **LLM tutor:** OpenAI `gpt-4o-mini` (sẽ wire-up khi có key — hiện dùng canned responses cho demo)
- **Deploy target:** Vercel

**Tính năng đã ship:**

| Trang | Mô tả | Vai trò |
|---|---|---|
| `/` | Landing page thu lead (pre-launch) | Public |
| `/login` · `/register` | Auth Supabase (có demo mode bypass) | Public |
| `/onboarding` | Flow 4 bước: chọn vai trò → giải thích test → 6 câu assessment → kết quả với ring score | Nhân viên |
| `/lo-trinh` | Hero ring progress + 3 starter prompts (Copy button) + 4 công cụ AI + 6 module timeline với modal | Nhân viên |
| `/tro-ly` | Chat AI với canned responses theo role + safety check + suggestion chips | Nhân viên |
| `/kiem-tra/[roleId]` | Quiz 3 câu tình huống + feedback xanh/đỏ + ring score | Nhân viên |
| `/tien-bo` | Tổng giờ tiết kiệm + 3 stat cards + ghi nhật ký 1-chạm + log history | Nhân viên |
| `/quan-ly` | Dashboard team: 4 stat cards + bar/donut/line charts + leaderboard top 6 | Quản lý |
| `/quan-ly/nhan-vien` | Bảng full 12 nhân viên + filter theo phòng ban + thêm/import | Quản lý |

**Demo mode:** Khi `.env.local` chưa có Supabase keys → app chạy full bằng localStorage. Login email `nhanvien@congty.vn` → nhân viên · `quanly@congty.vn` → quản lý. Banner cam nhắc đang ở demo.

**Tài liệu MVP:**

- `CLAUDE.md` — định hướng GĐ1, persona, schema, system prompt, KPI
- `docs/tech-stack.md` — quyết định tech stack
- `docs/user-journey.md` — persona + user journey + MVP features
- `docs/demo-plan.md` — kịch bản demo + demo accounts
- `docs/supabase-setup.md` — hướng dẫn tạo Supabase project + chạy migration
- `docs/tuan-1-deploy-checklist.md` — checklist deploy Vercel demo mode

**Setup nhanh:**

```bash
npm install
npm run dev                  # http://localhost:3000
```

Hoặc bỏ qua bước `.env.local` → app chạy demo mode bằng localStorage.

**Deploy demo nhanh:**

```bash
git push vercel-demo feat/tuan:main
```

Trên Vercel import `Tuancoolboy/AI_Personalized_Staff`, chọn preset **Next.js**, root `./`, để trống Environment Variables cho demo deploy đầu tiên.
