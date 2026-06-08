// Onboarding placeholder cho tuần 1 — UI thực sự sẽ build ở tuần 2.

import Link from "next/link";

const ROLES = [
  {
    icon: "🤝",
    title: "Kinh doanh / Bán hàng",
    desc: "Tư vấn khách, viết chào hàng, xử lý từ chối, chốt đơn.",
  },
  {
    icon: "🧾",
    title: "Kế toán",
    desc: "Hóa đơn, chứng từ, báo cáo, đối chiếu số liệu.",
  },
  {
    icon: "📣",
    title: "Marketing",
    desc: "Content đa kênh, ý tưởng, hình ảnh, phân tích chiến dịch.",
  },
  {
    icon: "⚙️",
    title: "Vận hành",
    desc: "Quy trình, email, tóm tắt tài liệu, điều phối công việc.",
  },
];

export default function OnboardingPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">
        Bước 1 / 1 · Cá nhân hóa lộ trình
      </p>
      <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
        Bạn làm ở{" "}
        <em className="font-medium not-italic text-accent">vị trí nào?</em>
      </h1>
      <p className="mx-auto mt-3 max-w-xl text-base text-ink-2">
        Chọn vai trò của bạn — hệ thống sẽ tạo lộ trình học AI riêng, với ví dụ
        đúng từ công việc của bạn.
      </p>

      <div className="mt-10 grid gap-4 text-left sm:grid-cols-2">
        {ROLES.map((role) => (
          <button
            key={role.title}
            type="button"
            disabled
            className="group relative overflow-hidden rounded-2xl border-2 border-line bg-card p-6 text-left shadow-sm transition disabled:cursor-not-allowed disabled:opacity-70"
          >
            <span className="absolute right-5 top-5 text-ink-3 transition group-hover:translate-x-0.5 group-hover:text-accent">
              ↗
            </span>
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-soft text-2xl">
              {role.icon}
            </div>
            <h3 className="mt-4 font-display text-lg font-bold text-ink">
              {role.title}
            </h3>
            <p className="mt-1 text-sm text-ink-2">{role.desc}</p>
          </button>
        ))}
      </div>

      <p className="mt-8 text-sm text-ink-3">
        Chọn vai trò sẽ hoạt động ở <strong>Tuần 2</strong>. Đây là placeholder
        cho luồng tuần 1.
      </p>

      <div className="mt-6 flex flex-col items-center gap-2 sm:flex-row sm:justify-center">
        <Link
          href="/lo-trinh"
          className="inline-flex h-11 items-center justify-center rounded-full bg-brand px-6 text-sm font-semibold text-brand-foreground transition hover:bg-brand-2"
        >
          Xem lộ trình mẫu →
        </Link>
      </div>
    </div>
  );
}
