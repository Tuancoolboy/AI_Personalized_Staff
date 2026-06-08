// Onboarding placeholder cho tuần 1 — UI thực sẽ build ở tuần 2.

import Link from "next/link";

export default function OnboardingPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-16 text-center">
      <h1 className="text-3xl font-bold tracking-tight">Chào bạn 👋</h1>
      <p className="mt-3 text-zinc-600">
        Tuần 2 sẽ có bước chọn vai trò (kinh doanh / kế toán / marketing / vận hành /
        khác) để cá nhân hóa lộ trình.
      </p>
      <p className="mt-2 text-sm text-zinc-500">
        Hiện tại đây là placeholder.
      </p>
      <div className="mt-8">
        <Link
          href="/lo-trinh"
          className="text-sm font-medium text-zinc-900 underline"
        >
          Xem lộ trình mẫu →
        </Link>
      </div>
    </div>
  );
}
