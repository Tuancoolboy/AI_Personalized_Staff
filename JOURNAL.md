# JOURNAL — Team 9

> Weekly learning journal. Update bắt buộc trước mỗi PR.
> Format mỗi entry: features đã ship, AI tool đã dùng, vấn đề khó nhất tuần, plan tuần tới.

---

## Sprint 0 — Tuần khởi động (24/05/2026 - 31/05/2026)

### Mục tiêu tuần

Khởi động dự án: chọn nhóm đề tài, shortlist hướng sản phẩm, nghiên cứu ban đầu và setup hạ tầng GitHub.

### Đã hoàn thành

1. Rà soát ngân hàng đề và chọn nhóm **AI Literacy (081-091)**.
2. Shortlist các hướng ban đầu trong nhóm AI Literacy:
   - AI20K-084 — Competency Assessment
   - AI20K-086 — Use Case Discovery
   - AI20K-089 — AI Automation Learning
3. Setup repo official `C2-App-009`.
4. Cài AI logging hook và khởi tạo bộ tài liệu `README.md`, `JOURNAL.md`, `WORKLOG.md`.

### Ghi chú quan trọng

Tại Sprint 0, AI20K-089 từng là candidate ưu tiên ban đầu vì demo automation workflow có vẻ thuyết phục. Tuy nhiên đây chưa phải quyết định cuối. Quyết định chính thức được chốt sau đó vào ngày 04/06/2026.

### AI tools đã dùng

| Tool | Mục đích | Ghi chú |
|---|---|---|
| Claude Code | Phân tích đề, soạn tài liệu, tổ chức decision log | Hiệu quả khi có context và tiêu chí rõ |
| ChatGPT | Đối chiếu nhanh ý tưởng và market framing | Cần kiểm tra lại số liệu/claim quan trọng |

### Bài học tuần

- Không nên xem shortlist ban đầu là quyết định cuối.
- Với dự án build ngắn, scope kỹ thuật phải được cân nhắc ngang với độ hấp dẫn khi demo.
- Decision log nên giữ lại lịch sử thay đổi hướng thay vì rewrite toàn bộ.

---

## Sprint 1 — Chốt đề và lập kế hoạch (01/06/2026 - 08/06/2026)

### 04/06/2026 — Chốt đề tài

Team chốt đề tài chính thức:

> **AI20K-083 — AI Trợ Lý Phổ Cập Kiến Thức AI Nền Tảng Cho Nhân Viên**

### Cơ sở quyết định

Tài liệu "Dự án 1 - AI Trợ Lý Phổ Cập Kiến Thức AI Nền Tảng Cho Nhân Viên" xác định rõ:

| Thành phần | Nội dung |
|---|---|
| Khách hàng | Nhân viên tại doanh nghiệp 10-200 người, nhiều phòng ban, không cần nền tảng kỹ thuật |
| Vấn đề | Muốn dùng AI nhưng không biết bắt đầu, không biết dùng đúng và tránh rủi ro |
| Kết quả | Hiểu AI hỗ trợ công việc ở đâu, áp dụng được trong tuần đầu |
| Cách tiếp cận | Web app có lộ trình học cá nhân hóa theo vai trò, AI tutor, bài kiểm tra tình huống |
| Giá dự kiến | 300.000 VNĐ/user/tháng hoặc 2.000.000 VNĐ/tháng cho 10 users |

### Top 3 tính năng phải có

1. Lộ trình học cá nhân hóa theo vai trò.
2. Trợ lý AI trong web app giải thích bằng ví dụ đúng công việc.
3. Bài kiểm tra tình huống thực tế và dashboard tiến bộ toàn đội.

### 05/06/2026 — Chốt kế hoạch làm việc

Team thống nhất kế hoạch triển khai:

| Task | Owner tạm thời | Deadline | Artifact |
|---|---|---|---|
| Persona + user journey | Lucas | 07/06 | `docs/user-journey.md` |
| Lesson/content outline | Tuancoolboy | 07/06 | `docs/content-outline.md` |
| Wireframe notes | Tuancoolboy | 07/06 | `docs/wireframe-notes.md` |
| Data model + AI flow | minhhai203 | 07/06 | `docs/data-and-ai-flow.md` |
| Tech stack decision | minhhai203 | 07/06 | `docs/tech-stack.md` |
| Demo plan | Cả team | 08/06 | `docs/demo-plan.md` |

### 06/06/2026 — Cập nhật documentation

Mục tiêu trong ngày:

- Cập nhật `README.md` theo đề tài AI20K-083.
- Cập nhật `WORKLOG.md` để ghi rõ quyết định ngày 04/06 và kế hoạch ngày 05/06.
- Cập nhật `JOURNAL.md` theo flow từng ngày.
- Thêm tài liệu tóm tắt trong `docs/` để team mới đọc nhanh.

### Đã hoàn thành trong Sprint 1

1. Chốt đề tài chính thức AI20K-083 ngày 04/06/2026.
2. Chốt feature/MVP scope và track làm việc ngày 05/06/2026.
3. Cập nhật docs ngày 06/06/2026 để phản ánh đúng flow quyết định, không rewrite lịch sử Sprint 0.

### AI tools đã dùng

| Tool | Mục đích | Ghi chú |
|---|---|---|
| Codex | Đọc tài liệu `.docx`, cập nhật README/JOURNAL/WORKLOG/docs theo timeline | Hữu ích cho việc giữ consistency giữa nhiều file |
| Subagents | Review chéo từ góc giám khảo và dev teammate | Bắt được thiếu audit trail, action plan và DoD |

### Vấn đề khó nhất

Khó nhất là cập nhật từ AI20K-089 sang AI20K-083 mà không làm docs giống như team đã chọn 083 ngay từ đầu. Cách xử lý là giữ lại mốc Sprint 0, đánh dấu quyết định cũ là `Superseded`, rồi thêm mốc 04/06 giải thích vì sao 083 thắng shortlist cũ.

### Plan tiếp theo

| Ngày | Mục tiêu |
|---|---|
| 07/06 | Hoàn thiện user journey, wireframe và data model |
| 07/06 | Chốt tech stack trước khi scaffold |
| 08/06 | Scaffold code MVP |
| Sprint 2 | Build core flow: login, onboarding, learning path, lesson, tutor, quiz, dashboard |

---

<!-- Sprint tiếp theo sẽ thêm entry mới ở đây, theo cùng format trên -->
