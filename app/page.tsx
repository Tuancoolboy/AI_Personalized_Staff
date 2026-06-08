import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { LandingLeadForm } from "@/components/landing-lead-form";

const PAIN_POINTS = [
  {
    title: "Đào tạo đắt",
    body: "2–5 triệu/người/lần nhưng nhân viên mới vào lại phải đào tạo lại từ đầu.",
  },
  {
    title: "Nội dung chung chung",
    body: "Học xong không biết áp dụng vào công việc kinh doanh / kế toán / marketing của mình.",
  },
  {
    title: "Không đo được",
    body: "Không có con số nào chứng minh nhân viên đã giỏi AI hơn, doanh nghiệp tiết kiệm được gì.",
  },
];

const PILLARS = [
  {
    icon: "🎯",
    title: "Lộ trình cá nhân hóa theo vai trò",
    body: "Chọn 1 trong 5 vai trò (kinh doanh, kế toán, marketing, vận hành, khác) — nhận lộ trình + bộ prompt + công cụ AI dùng được ngay.",
  },
  {
    icon: "🤖",
    title: "Trợ lý AI gia sư",
    body: "Hỏi đáp 24/7. Trả lời bằng ví dụ từ chính công việc của bạn — không phải lý thuyết AI khô khan.",
  },
  {
    icon: "📈",
    title: "Bằng chứng tiến bộ",
    body: "Kiểm tra tình huống thực tế + nhật ký 1-chạm 'AI giúp tiết kiệm bao nhiêu giờ'. Có con số để pitch sếp.",
  },
];

export default function LandingPage() {
  return (
    <div className="flex flex-1 flex-col bg-gradient-to-b from-zinc-50 to-white">
      <header className="border-b border-zinc-200 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-lg font-semibold tracking-tight">
            AI Trợ Lý
          </Link>
          <Link
            href="#dang-ky"
            className="text-sm font-medium text-zinc-600 hover:text-zinc-900"
          >
            Nhận tin sớm
          </Link>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="mx-auto max-w-5xl px-6 pb-16 pt-20 sm:pt-28">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-700">
              Dành cho nhân viên SME Việt Nam · Sắp ra mắt
            </span>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl md:text-6xl">
              Tự dùng được AI vào{" "}
              <span className="text-primary">đúng công việc của bạn</span>{" "}
              trong tuần đầu
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-zinc-600 sm:text-xl">
              Lộ trình AI cá nhân hóa theo vai trò + trợ lý AI giải thích bằng ví dụ
              thực tế — thay cho khóa đào tạo tập trung đắt đỏ, chung chung và không
              đo được hiệu quả.
            </p>
            <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Link
                href="#dang-ky"
                className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-8 text-base font-medium text-primary-foreground transition hover:bg-primary/90"
              >
                Nhận tin khi mở cửa
              </Link>
              <Link
                href="#tru-cot"
                className="inline-flex h-12 items-center justify-center rounded-md border border-zinc-200 bg-white px-8 text-base font-medium text-zinc-700 transition hover:bg-zinc-50"
              >
                Xem sản phẩm có gì
              </Link>
            </div>
          </div>
        </section>

        {/* Điểm đau */}
        <section className="mx-auto max-w-5xl px-6 py-16">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900">
              Tại sao khóa đào tạo AI cũ không hiệu quả?
            </h2>
            <p className="mt-3 text-zinc-600">
              Ba điểm đau quen thuộc với mọi doanh nghiệp 10–200 người.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PAIN_POINTS.map((point) => (
              <Card key={point.title} className="border-zinc-200">
                <CardContent className="pt-6">
                  <h3 className="text-lg font-semibold text-zinc-900">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    {point.body}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* 3 trụ cột */}
        <section id="tru-cot" className="mx-auto max-w-5xl px-6 py-16">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900">
              Cách AI Trợ Lý giúp bạn
            </h2>
            <p className="mt-3 text-zinc-600">
              Ba trụ cột tập trung vào giá trị tức thời, không phải lý thuyết.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PILLARS.map((pillar) => (
              <Card key={pillar.title} className="border-zinc-200">
                <CardContent className="pt-6">
                  <div className="text-3xl" aria-hidden>
                    {pillar.icon}
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-zinc-900">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    {pillar.body}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Form thu lead */}
        <section
          id="dang-ky"
          className="mx-auto max-w-5xl scroll-mt-16 px-6 py-16"
        >
          <Card className="mx-auto max-w-xl border-zinc-200">
            <CardContent className="pt-6">
              <div className="text-center">
                <h2 className="text-2xl font-bold tracking-tight text-zinc-900">
                  Đăng ký nhận tin sớm
                </h2>
                <p className="mt-2 text-sm text-zinc-600">
                  Bạn sẽ là người đầu tiên biết khi sản phẩm mở cửa, kèm gói dùng
                  thử miễn phí.
                </p>
              </div>
              <div className="mt-6">
                <LandingLeadForm />
              </div>
            </CardContent>
          </Card>
        </section>
      </main>

      <footer className="border-t border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-6 py-6 text-sm text-zinc-500 sm:flex-row">
          <p>© 2026 AI Trợ Lý · Team 09 · AI20K — VinUniversity</p>
          <p>
            Liên hệ:{" "}
            <a
              href="mailto:hello@aitroly.vn"
              className="font-medium text-zinc-700 hover:text-zinc-900"
            >
              hello@aitroly.vn
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
