// Template vai trò — TRÁI TIM CỦA SẢN PHẨM (CLAUDE.md §7).
// Rule-based, KHÔNG dùng AI Agent. Mỗi vai trò có modules + starter kit + quiz.
// Dữ liệu lấy từ prototype + được tinh chỉnh cho GĐ1.

export type ModuleStatus = "chua-hoc" | "dang-hoc" | "hoan-thanh";

export type RoleModule = {
  id: string;
  title: string;
  durationMin: number;
  content: string;
  learnings: string[];
  // Cấp độ module: 1 = nhập môn, 2 = trung cấp, 3 = nâng cao.
  // Người >5 điểm AI sẽ skip cấp độ 1.
  level: 1 | 2 | 3;
};

export type RoleStarterPrompt = {
  title: string;
  prompt: string;
};

export type RoleTool = {
  name: string;
  color: string;
  desc: string;
  useFor: string;
};

export type QuizQuestion = {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export type Role = {
  id: string;
  label: string;
  shortLabel: string;
  icon: string;
  color: string;
  modules: RoleModule[];
  starterKit: {
    prompts: RoleStarterPrompt[];
    tools: RoleTool[];
  };
  quiz: QuizQuestion[];
};

export const ROLES: Record<string, Role> = {
  "kinh-doanh": {
    id: "kinh-doanh",
    label: "Nhân viên Kinh doanh",
    shortLabel: "Kinh doanh / Bán hàng",
    icon: "🤝",
    color: "#DB6E4C",
    modules: [
      {
        id: "kinh-doanh-m1",
        title: "AI là gì? Nó giúp được gì cho người bán hàng",
        durationMin: 15,
        level: 1,
        content:
          "AI (Artificial Intelligence) là công cụ giúp bạn xử lý nhanh những việc lặp lại: soạn email, viết kịch bản, gợi ý ý tưởng. Với nhân viên bán hàng, AI giống như một trợ lý ngồi cạnh — bạn ra lệnh, nó làm nháp, bạn duyệt và gửi đi.",
        learnings: [
          "Hiểu AI bằng ngôn ngữ đời thường",
          "3 việc AI làm tốt nhất cho sales",
          "Điều AI KHÔNG thay được con người",
        ],
      },
      {
        id: "kinh-doanh-m2",
        title: "Dùng ChatGPT viết email & tin nhắn chào hàng",
        durationMin: 20,
        level: 1,
        content:
          "Một prompt tốt = vai trò + bối cảnh + yêu cầu cụ thể. VD: 'Bạn là nhân viên bán đệm cao cấp. Viết email chào khách công ty 50 nhân viên vừa chuyển văn phòng, giọng thân thiện, tối đa 120 từ, kết bằng lời mời đặt lịch xem hàng.'",
        learnings: [
          "Cấu trúc prompt tốt",
          "Viết email chào khách trong 2 phút",
          "Cá nhân hóa theo từng khách",
        ],
      },
      {
        id: "kinh-doanh-m3",
        title: "Kịch bản tư vấn & xử lý từ chối bằng AI",
        durationMin: 25,
        level: 2,
        content:
          "AI giúp bạn luyện trả lời các câu từ chối khó nhằn: 'đắt quá', 'để em suy nghĩ', 'chỗ khác rẻ hơn'. Nhờ AI đóng vai khách khó tính, bạn phản xạ trước khi gặp khách thật.",
        learnings: [
          "Sinh nhiều phương án trả lời",
          "Xử lý 'đắt quá', 'để em suy nghĩ'",
          "Luyện phản xạ với AI đóng vai khách",
        ],
      },
      {
        id: "kinh-doanh-m4",
        title: "Phân tích nhu cầu khách từ lịch sử chat",
        durationMin: 20,
        level: 2,
        content:
          "Copy lịch sử chat với khách, nhờ AI tóm tắt + chỉ ra tín hiệu mua hàng + gợi ý bước tiếp theo. Tiết kiệm 30 phút/khách.",
        learnings: [
          "Tóm tắt hội thoại dài",
          "Nhận ra tín hiệu mua hàng",
          "Gợi ý bước tiếp theo",
        ],
      },
      {
        id: "kinh-doanh-m5",
        title: "Soạn báo giá & đề xuất nhanh với AI",
        durationMin: 20,
        level: 3,
        content:
          "AI tạo bảng so sánh gói, viết đề xuất thuyết phục. Nhưng SỐ LIỆU PHẢI tự kiểm tra — AI hay 'bịa' giá tiền.",
        learnings: [
          "Tạo bảng so sánh gói",
          "Viết đề xuất thuyết phục",
          "Kiểm tra số liệu trước khi gửi",
        ],
      },
      {
        id: "kinh-doanh-m6",
        title: "Đạo đức & rủi ro: điều KHÔNG nên đưa cho AI",
        durationMin: 15,
        level: 3,
        content:
          "KHÔNG dán số điện thoại, mã số thuế, hợp đồng mật vào ChatGPT công cộng. AI có thể bịa cam kết bạn không thể giữ. Luôn đọc lại trước khi gửi.",
        learnings: [
          "Dữ liệu cá nhân khách hàng",
          "Tránh AI 'bịa' cam kết",
          "Luôn đọc lại trước khi gửi",
        ],
      },
    ],
    starterKit: {
      prompts: [
        {
          title: "Email chào khách lần đầu",
          prompt:
            "Bạn là nhân viên bán hàng [SẢN PHẨM]. Viết email chào khách [LOẠI KHÁCH], giọng thân thiện, ≤120 từ, kết bằng lời mời đặt lịch xem/gọi.",
        },
        {
          title: "Xử lý 'đắt quá'",
          prompt:
            "Khách hàng nói 'bên em đắt quá so với chỗ khác'. Gợi ý 3 cách trả lời tập trung vào giá trị thay vì giảm giá. Mỗi cách 2-3 câu.",
        },
        {
          title: "Tóm tắt cuộc gọi tư vấn",
          prompt:
            "Tóm tắt cuộc gọi sau thành: (1) nhu cầu khách, (2) phản đối chính, (3) bước tiếp theo nên làm. [DÁN NỘI DUNG GỌI]",
        },
      ],
      tools: [
        {
          name: "ChatGPT",
          color: "#10A37F",
          desc: "Trợ lý đa năng: soạn email, kịch bản, trả lời nhanh.",
          useFor: "Soạn email chào hàng & luyện xử lý từ chối",
        },
        {
          name: "Claude",
          color: "#D97757",
          desc: "Viết dài mạch lạc, đọc tài liệu dài.",
          useFor: "Đọc & tóm tắt hồ sơ khách, soạn đề xuất",
        },
        {
          name: "Gamma",
          color: "#7C5CFC",
          desc: "Tạo slide/đề xuất đẹp trong vài phút.",
          useFor: "Làm bài giới thiệu sản phẩm cho khách",
        },
        {
          name: "Fireflies",
          color: "#4A6CF7",
          desc: "Tự động ghi & tóm tắt cuộc gọi.",
          useFor: "Ghi lại nội dung cuộc gọi tư vấn",
        },
      ],
    },
    quiz: [
      {
        question:
          "Khách nhắn: «Bên em đắt quá so với chỗ khác». Bạn muốn dùng AI soạn câu trả lời. Cách làm ĐÚNG nhất?",
        options: [
          "Dán nguyên thông tin khách (tên, SĐT, công ty) vào ChatGPT rồi bảo nó trả lời",
          "Mô tả tình huống chung (không kèm dữ liệu cá nhân) và nhờ AI gợi ý 3 hướng trả lời tập trung vào giá trị",
          "Bảo AI tự bịa một mức giảm giá để chốt đơn",
          "Gửi luôn câu trả lời AI viết mà không đọc lại",
        ],
        correctIndex: 1,
        explanation:
          "Không đưa dữ liệu cá nhân của khách vào công cụ AI công cộng. Hãy mô tả tình huống chung, lấy gợi ý rồi tự điều chỉnh và kiểm tra trước khi gửi.",
      },
      {
        question: "AI giúp người bán hàng việc nào TỐT nhất?",
        options: [
          "Tự động hiểu cảm xúc thật của khách qua điện thoại",
          "Gợi ý ý tưởng & soạn nháp email/kịch bản để bạn chỉnh sửa",
          "Thay bạn ra quyết định giảm giá",
          "Đảm bảo chốt được 100% đơn",
        ],
        correctIndex: 1,
        explanation:
          "AI mạnh ở việc tạo nháp, gợi ý ý tưởng, tiết kiệm thời gian — còn quyết định cuối cùng vẫn là con người.",
      },
      {
        question:
          "Prompt nào sẽ cho kết quả TỐT hơn khi nhờ AI viết email chào hàng?",
        options: [
          "«Viết email bán hàng»",
          "«Viết email chào ghế văn phòng cao cấp, gửi công ty 50 nhân viên vừa chuyển văn phòng, giọng thân thiện, ≤120 từ, có lời mời đặt lịch xem hàng»",
          "«Email»",
          "«Bán đi»",
        ],
        correctIndex: 1,
        explanation:
          "Prompt càng cụ thể (đối tượng, bối cảnh, giọng văn, độ dài, mục tiêu) thì AI trả kết quả càng sát thực tế.",
      },
    ],
  },

  "ke-toan": {
    id: "ke-toan",
    label: "Nhân viên Kế toán",
    shortLabel: "Kế toán",
    icon: "🧾",
    color: "#2E6B4F",
    modules: [
      {
        id: "ke-toan-m1",
        title: "AI là gì? Nó giúp được gì cho kế toán",
        durationMin: 15,
        level: 1,
        content:
          "AI giúp kế toán tóm tắt báo cáo dài, phân loại hóa đơn, hỏi công thức Excel. Nhưng SỐ LIỆU phải luôn tự đối chiếu — AI có thể 'bịa số'.",
        learnings: [
          "AI bằng ngôn ngữ đời thường",
          "Việc lặp lại AI làm thay được",
          "Giới hạn & trách nhiệm của con người",
        ],
      },
      {
        id: "ke-toan-m2",
        title: "Dùng AI kiểm tra, phân loại & đối chiếu hóa đơn",
        durationMin: 25,
        level: 2,
        content:
          "Copy danh sách hóa đơn (đã ẩn danh) vào AI → nhờ phân loại theo nhóm chi phí, phát hiện hóa đơn trùng/lệch.",
        learnings: [
          "Phân loại hóa đơn theo nhóm",
          "Phát hiện trùng/lệch",
          "Quy trình an toàn với dữ liệu",
        ],
      },
      {
        id: "ke-toan-m3",
        title: "Tóm tắt báo cáo tài chính dài thành vài dòng",
        durationMin: 20,
        level: 2,
        content:
          "Báo cáo 20 trang → 5 ý chính cho sếp đọc trong 30 giây. AI tóm tắt được nhưng các CHỈ SỐ cụ thể bạn phải tự verify.",
        learnings: [
          "Tóm tắt 20 trang còn 5 ý",
          "Trích chỉ số quan trọng",
          "Diễn giải cho sếp dễ hiểu",
        ],
      },
      {
        id: "ke-toan-m4",
        title: "Trích xuất số liệu từ chứng từ & PDF bằng AI",
        durationMin: 25,
        level: 2,
        content:
          "ChatPDF + Claude đọc PDF chứng từ → trích thành bảng Excel. Luôn so lại với gốc trước khi nhập sổ.",
        learnings: [
          "Đọc PDF/ảnh chứng từ",
          "Chuyển thành bảng",
          "Kiểm tra lại với gốc",
        ],
      },
      {
        id: "ke-toan-m5",
        title: "Phát hiện số liệu bất thường với AI",
        durationMin: 20,
        level: 3,
        content:
          "Nhờ AI so sánh kỳ này với kỳ trước, chỉ ra điểm lạ (chi phí tăng đột biến, doanh thu lệch nguyên tắc). KHÔNG tin số AI đưa ra mà chưa đối chiếu sổ gốc.",
        learnings: [
          "So sánh kỳ/kỳ",
          "Cảnh báo điểm lạ",
          "Không tin số AI mà chưa đối chiếu",
        ],
      },
      {
        id: "ke-toan-m6",
        title: "Bảo mật dữ liệu tài chính khi dùng AI",
        durationMin: 15,
        level: 3,
        content:
          "KHÔNG đưa lương nhân viên, số tài khoản, MST khách lên ChatGPT công cộng. Hỏi kiến thức chung thì OK. Dữ liệu mật → ẩn danh hoặc dùng bản nội bộ.",
        learnings: [
          "Dữ liệu nào tuyệt đối không đưa lên",
          "Ẩn danh trước khi hỏi",
          "Công cụ nội bộ vs công cộng",
        ],
      },
    ],
    starterKit: {
      prompts: [
        {
          title: "Tóm tắt báo cáo tài chính",
          prompt:
            "Tóm tắt báo cáo sau thành 5 ý chính cho CEO: (1) tổng doanh thu, (2) chi phí lớn nhất, (3) lợi nhuận, (4) điểm bất thường, (5) đề xuất. [DÁN BÁO CÁO]",
        },
        {
          title: "Công thức Excel khó",
          prompt:
            "Viết công thức Excel để [MÔ TẢ YÊU CẦU]. Giải thích từng phần. Cho VÍ DỤ với dữ liệu mẫu.",
        },
        {
          title: "Phân loại chi phí",
          prompt:
            "Phân loại các khoản chi sau theo nhóm: chi phí cố định/biến đổi/đầu tư. Cho dạng bảng. [DÁN DANH SÁCH]",
        },
      ],
      tools: [
        {
          name: "ChatGPT",
          color: "#10A37F",
          desc: "Hỏi đáp nghiệp vụ, công thức Excel.",
          useFor: "Hỏi cách viết công thức Excel phức tạp",
        },
        {
          name: "Claude",
          color: "#D97757",
          desc: "Đọc tài liệu & báo cáo dài.",
          useFor: "Tóm tắt báo cáo tài chính, đọc hợp đồng",
        },
        {
          name: "Copilot",
          color: "#0F6CBD",
          desc: "Phân tích bảng tính ngay trong Excel.",
          useFor: "Tạo công thức & biểu đồ từ câu lệnh",
        },
        {
          name: "ChatPDF",
          color: "#E8533F",
          desc: "Hỏi đáp trực tiếp trên file PDF.",
          useFor: "Trích số liệu từ chứng từ PDF",
        },
      ],
    },
    quiz: [
      {
        question:
          "Dữ liệu nào bạn TUYỆT ĐỐI không nên dán vào công cụ AI công cộng?",
        options: [
          "Định nghĩa «khấu hao là gì»",
          "Bảng lương chi tiết kèm tên & số tài khoản nhân viên",
          "Câu hỏi về cách dùng hàm Excel",
          "Câu hỏi về chuẩn mực kế toán chung",
        ],
        correctIndex: 1,
        explanation:
          "Thông tin nhạy cảm (lương, tài khoản, MST khách) không nên đưa lên công cụ công cộng. Hỏi kiến thức chung thì an toàn.",
      },
      {
        question: "AI có thể giúp kế toán việc nào?",
        options: [
          "Tự động nộp thuế thay bạn",
          "Tóm tắt nhanh báo cáo tài chính 20 trang để bạn nắm ý chính",
          "Đảm bảo sổ sách không bao giờ sai",
          "Thay kế toán trưởng ký duyệt",
        ],
        correctIndex: 1,
        explanation:
          "AI giỏi tóm tắt, phân loại, trích xuất — nhưng con người vẫn phải kiểm tra và chịu trách nhiệm cuối cùng.",
      },
      {
        question:
          "AI trả lời một con số tài chính rất cụ thể mà bạn không chắc đúng. Bạn nên?",
        options: [
          "Tin ngay vì AI thông minh",
          "Đối chiếu lại với chứng từ/sổ gốc trước khi dùng",
          "Gửi luôn cho sếp",
          "Bỏ qua hoàn toàn AI",
        ],
        correctIndex: 1,
        explanation:
          "AI có thể «bịa số» (ảo giác). Luôn đối chiếu số liệu với nguồn gốc trước khi sử dụng.",
      },
    ],
  },

  marketing: {
    id: "marketing",
    label: "Nhân viên Marketing",
    shortLabel: "Marketing",
    icon: "📣",
    color: "#C8923B",
    modules: [
      {
        id: "marketing-m1",
        title: "AI là gì? Nó giúp được gì cho marketing",
        durationMin: 15,
        level: 1,
        content:
          "AI là người viết nháp giỏi — bạn là biên tập viên. Tạo 20 ý tưởng trong 1 phút, viết nháp đa kênh, sinh ảnh minh hoạ. Nhưng giọng văn cuối phải do bạn duyệt.",
        learnings: [
          "AI bằng ngôn ngữ đời thường",
          "AI làm nháp — bạn làm biên tập",
          "Việc AI hỗ trợ tốt nhất",
        ],
      },
      {
        id: "marketing-m2",
        title: "Viết content đa kênh (FB, email, web) với AI",
        durationMin: 25,
        level: 1,
        content:
          "Một ý tưởng → nhiều định dạng: post FB ngắn, email dài, bài blog SEO, caption Instagram. Đưa mẫu giọng văn brand vào prompt để giữ tone.",
        learnings: [
          "Một ý tưởng → nhiều định dạng",
          "Giữ giọng thương hiệu",
          "Prompt cho từng kênh",
        ],
      },
      {
        id: "marketing-m3",
        title: "Tạo ý tưởng & ảnh visual bằng AI",
        durationMin: 20,
        level: 2,
        content:
          "Brainstorm 20 ý trong 1 phút với ChatGPT. Tạo ảnh minh hoạ với Midjourney/Canva AI. Mô tả ảnh càng chi tiết → AI vẽ càng đúng.",
        learnings: [
          "Brainstorm 20 ý trong 1 phút",
          "Tạo ảnh minh hoạ",
          "Mô tả ảnh cho AI vẽ",
        ],
      },
      {
        id: "marketing-m4",
        title: "Lên lịch & kế hoạch nội dung 30 ngày với AI",
        durationMin: 20,
        level: 2,
        content:
          "Khung content tháng theo 3 trụ cột (educate/inspire/sell). AI giúp phân bổ + tái sử dụng nội dung cũ thành format mới.",
        learnings: [
          "Khung content tháng",
          "Phân bổ theo trụ cột",
          "Tái sử dụng nội dung cũ",
        ],
      },
      {
        id: "marketing-m5",
        title: "Đọc số & phân tích hiệu quả chiến dịch",
        durationMin: 25,
        level: 3,
        content:
          "Copy báo cáo Meta Ads/GA4 → nhờ AI giải thích. Đề xuất tối ưu dựa trên CPM, CTR, conversion. Nhưng QUYẾT ĐỊNH ngân sách vẫn do bạn.",
        learnings: [
          "Hiểu chỉ số cơ bản",
          "Nhờ AI giải thích báo cáo",
          "Đề xuất tối ưu",
        ],
      },
      {
        id: "marketing-m6",
        title: "Đạo đức nội dung AI & tránh 'giọng văn AI'",
        durationMin: 15,
        level: 3,
        content:
          "Content AI thường nhạt: 'Hãy cùng khám phá', 'Trong thời đại số ngày nay'. Cần biên tập lại có cảm xúc, ví dụ cụ thể, ngôn ngữ thương hiệu. Minh bạch khi dùng AI.",
        learnings: [
          "Nhận ra văn AI nhạt",
          "Biên tập cho có cảm xúc",
          "Minh bạch khi dùng AI",
        ],
      },
    ],
    starterKit: {
      prompts: [
        {
          title: "20 tiêu đề Facebook",
          prompt:
            "Viết 20 tiêu đề Facebook cho [SẢN PHẨM], đối tượng [TUỔI + ĐẶC ĐIỂM], giọng [TONE], mỗi tiêu đề ≤12 từ. Đa dạng góc nhìn (hài, sốc, lợi ích, FOMO).",
        },
        {
          title: "Caption đa kênh từ 1 ý",
          prompt:
            "Từ ý: [Ý CHÍNH]. Viết 4 phiên bản: (1) Post FB 80 từ, (2) Caption IG 30 từ + 5 hashtag, (3) Email subject + 100 từ preview, (4) Hook TikTok 3 giây đầu.",
        },
        {
          title: "Phân tích chiến dịch",
          prompt:
            "Đọc số liệu chiến dịch sau, chỉ ra: (1) chỉ số tốt, (2) chỉ số kém, (3) 3 đề xuất tối ưu cụ thể. [DÁN SỐ LIỆU]",
        },
      ],
      tools: [
        {
          name: "ChatGPT",
          color: "#10A37F",
          desc: "Ý tưởng, tiêu đề, bài nháp.",
          useFor: "Tạo 20 ý tưởng bài viết trong 1 phút",
        },
        {
          name: "Claude",
          color: "#D97757",
          desc: "Viết bài dài có chiều sâu, đúng giọng brand.",
          useFor: "Viết blog & chuỗi email",
        },
        {
          name: "Canva AI",
          color: "#7D2AE8",
          desc: "Thiết kế & ấn phẩm nhanh.",
          useFor: "Tạo ảnh post & banner",
        },
        {
          name: "Gemini",
          color: "#1A73E8",
          desc: "Tìm kiếm + sáng tạo, đọc xu hướng.",
          useFor: "Nghiên cứu xu hướng & đối thủ",
        },
      ],
    },
    quiz: [
      {
        question:
          "Làm sao để content AI viết không bị «giọng văn AI» nhạt nhẽo?",
        options: [
          "Cứ đăng nguyên văn AI viết",
          "Cho AI ví dụ giọng văn thương hiệu + tự biên tập lại cho có cảm xúc",
          "Viết prompt 1 chữ «content»",
          "Dịch qua lại nhiều thứ tiếng",
        ],
        correctIndex: 1,
        explanation:
          "Hãy đưa AI mẫu giọng văn của thương hiệu và luôn biên tập lại — AI là người viết nháp, bạn là biên tập viên.",
      },
      {
        question: "AI hữu ích nhất cho marketing ở khâu nào?",
        options: [
          "Thay bạn hiểu sâu insight khách hàng mà không cần dữ liệu",
          "Tạo nhanh nhiều phương án tiêu đề, ý tưởng, bài nháp để chọn lọc",
          "Đảm bảo bài viral",
          "Tự chạy quảng cáo không cần người",
        ],
        correctIndex: 1,
        explanation:
          "AI giúp tạo nhiều phương án thật nhanh để bạn chọn lọc — sáng tạo và phán đoán vẫn cần con người.",
      },
      {
        question:
          "Bạn cần 10 tiêu đề cho bài về đệm ngủ cao cấp. Prompt nào tốt hơn?",
        options: [
          "«Cho tiêu đề»",
          "«Viết 10 tiêu đề Facebook cho đệm cao cấp nhập khẩu, đối tượng 35–55 tuổi quan tâm giấc ngủ, giọng sang trọng mà gần gũi, mỗi tiêu đề ≤12 từ»",
          "«Đệm»",
          "«Hay vào»",
        ],
        correctIndex: 1,
        explanation:
          "Cụ thể về đối tượng, sản phẩm, giọng văn, số lượng, độ dài → kết quả sát hơn nhiều.",
      },
    ],
  },

  "van-hanh": {
    id: "van-hanh",
    label: "Nhân viên Vận hành",
    shortLabel: "Vận hành",
    icon: "⚙️",
    color: "#3C6E8F",
    modules: [
      {
        id: "van-hanh-m1",
        title: "AI là gì? Nó giúp được gì cho vận hành",
        durationMin: 15,
        level: 1,
        content:
          "AI giúp tự động hóa việc lặp lại: email thông báo, tóm tắt biên bản, soạn quy trình. Tiết kiệm 2-3 giờ/ngày cho việc cần phán đoán.",
        learnings: [
          "AI bằng ngôn ngữ đời thường",
          "Tự động hoá việc lặp lại",
          "Khi nào cần con người quyết",
        ],
      },
      {
        id: "van-hanh-m2",
        title: "Tự động hóa các việc lặp đi lặp lại",
        durationMin: 25,
        level: 1,
        content:
          "Nhận diện việc lặp lại trong ngày → tạo prompt template tái dùng. VD: 'Soạn email từ chối ứng viên với [TÊN] cho vị trí [VỊ TRÍ], giọng tôn trọng, gợi ý cơ hội khác'.",
        learnings: [
          "Nhận diện việc lặp lại",
          "Mẫu prompt tái dùng",
          "Giảm thời gian thủ công",
        ],
      },
      {
        id: "van-hanh-m3",
        title: "Tóm tắt & soạn email/biên bản công việc",
        durationMin: 20,
        level: 2,
        content:
          "Biên bản họp 1 giờ → 5 ý chính + đầu việc + deadline. Email mẫu nhiều tình huống. Tiết kiệm 30 phút/họp.",
        learnings: [
          "Tóm tắt biên bản họp",
          "Soạn email theo mẫu",
          "Trích đầu việc & deadline",
        ],
      },
      {
        id: "van-hanh-m4",
        title: "Sắp xếp & tra cứu dữ liệu nhanh bằng AI",
        durationMin: 20,
        level: 2,
        content:
          "Upload tài liệu SOP → AI giúp tra cứu nhanh. Tạo checklist tự động cho quy trình mới. Phân loại dữ liệu theo nhóm.",
        learnings: [
          "Phân loại dữ liệu",
          "Hỏi đáp trên tài liệu",
          "Tạo checklist tự động",
        ],
      },
      {
        id: "van-hanh-m5",
        title: "Lập kế hoạch & điều phối lịch với AI",
        durationMin: 20,
        level: 3,
        content:
          "AI giúp lập kế hoạch tuần dựa trên priority. Phân việc theo capacity team. Nhắc việc + theo dõi deadline.",
        learnings: [
          "Lập kế hoạch tuần",
          "Phân việc hợp lý",
          "Nhắc việc & theo dõi",
        ],
      },
      {
        id: "van-hanh-m6",
        title: "Rủi ro & cách kiểm soát khi dùng AI",
        durationMin: 15,
        level: 3,
        content:
          "Hợp đồng, dữ liệu nhân viên mật KHÔNG đưa lên công cụ công cộng. Luôn đọc lại kết quả AI. Có quy tắc dùng AI an toàn cho team.",
        learnings: [
          "Dữ liệu mật & hợp đồng",
          "Kiểm tra lại kết quả AI",
          "Quy tắc dùng AI an toàn",
        ],
      },
    ],
    starterKit: {
      prompts: [
        {
          title: "Tóm tắt biên bản họp",
          prompt:
            "Tóm tắt biên bản sau thành: (1) chủ đề chính, (2) quyết định đã chốt, (3) đầu việc + người chịu trách nhiệm + deadline, (4) việc còn vướng. [DÁN BIÊN BẢN]",
        },
        {
          title: "Email từ chối lịch sự",
          prompt:
            "Soạn email từ chối [DỊCH VỤ/ỨNG VIÊN/ĐỀ XUẤT] một cách lịch sự, tôn trọng, ≤80 từ. Có gợi ý hướng khác nếu phù hợp.",
        },
        {
          title: "Checklist quy trình mới",
          prompt:
            "Tạo checklist chi tiết cho quy trình [MÔ TẢ]. Có bước, người phụ trách, thời gian dự kiến. Dạng bảng.",
        },
      ],
      tools: [
        {
          name: "ChatGPT",
          color: "#10A37F",
          desc: "Soạn email, quy trình, checklist.",
          useFor: "Soạn quy trình & email mẫu",
        },
        {
          name: "Claude",
          color: "#D97757",
          desc: "Tóm tắt tài liệu, biên bản dài.",
          useFor: "Tóm tắt biên bản họp, đọc SOP",
        },
        {
          name: "Copilot",
          color: "#0F6CBD",
          desc: "Hỗ trợ ngay trong Word/Excel/Outlook.",
          useFor: "Soạn & tóm tắt trong bộ Office",
        },
        {
          name: "Zapier",
          color: "#FF4F00",
          desc: "Tự động nối các phần mềm với nhau.",
          useFor: "Tự chuyển dữ liệu giữa các app",
        },
      ],
    },
    quiz: [
      {
        question: "Việc lặp đi lặp lại nào AI giúp được nhiều nhất?",
        options: [
          "Soạn đi soạn lại email thông báo theo mẫu",
          "Quyết định tuyển ai vào công ty",
          "Ký hợp đồng",
          "Thay bạn họp với sếp",
        ],
        correctIndex: 0,
        explanation:
          "AI giỏi các việc lặp lại theo mẫu (email, tóm tắt, phân loại) — giải phóng thời gian cho việc cần phán đoán.",
      },
      {
        question:
          "Bạn nhờ AI tóm tắt một biên bản họp dài. Bước quan trọng sau đó?",
        options: [
          "Tin tuyệt đối bản tóm tắt",
          "Đọc lại & đối chiếu các đầu việc/điểm quan trọng",
          "Xóa biên bản gốc",
          "Gửi ngay cho cả công ty",
        ],
        correctIndex: 1,
        explanation:
          "Luôn kiểm tra lại bản tóm tắt, nhất là các đầu việc và con số quan trọng trước khi dùng.",
      },
      {
        question: "Điều nào KHÔNG nên làm khi dùng AI trong công việc?",
        options: [
          "Dùng AI để soạn nháp email",
          "Đưa toàn bộ dữ liệu khách hàng & hợp đồng mật lên công cụ công cộng",
          "Nhờ AI tóm tắt tài liệu công khai",
          "Hỏi AI cách dùng phần mềm",
        ],
        correctIndex: 1,
        explanation:
          "Không đưa dữ liệu mật/cá nhân lên công cụ AI công cộng. Dùng cho việc chung công khai thì an toàn.",
      },
    ],
  },
};

export const ROLE_LIST = Object.values(ROLES);

export function getRole(id: string): Role | null {
  return ROLES[id] ?? null;
}

// Lọc modules theo cấp độ AI hiện tại của user.
// >5 điểm: skip level 1 (nhập môn), bắt đầu từ level 2.
export function getModulesForUser(roleId: string, aiLevel: number): RoleModule[] {
  const role = getRole(roleId);
  if (!role) return [];
  if (aiLevel > 5) {
    return role.modules.filter((m) => m.level >= 2);
  }
  return role.modules;
}
