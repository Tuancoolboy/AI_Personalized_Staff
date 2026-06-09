import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthLoginForm } from "@/components/auth-login-form";

export const metadata: Metadata = {
  title: "Đăng nhập · AI Trợ Lý",
};

export default function LoginPage() {
  return (
    <div className="space-y-7">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">
          Chào mừng trở lại
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink">
          Đăng nhập
        </h1>
        <p className="mt-1.5 text-sm text-ink-2">
          Tiếp tục lộ trình AI của bạn.
        </p>
      </div>
      <Suspense
        fallback={
          <p className="text-center text-sm text-ink-3">Đang tải...</p>
        }
      >
        <AuthLoginForm />
      </Suspense>
      <div className="rounded-xl border border-accent/30 bg-accent/10 p-3 text-xs text-ink-2">
        <p className="font-semibold text-accent">Demo nhanh — chọn vai trò:</p>
        <p className="mt-1">
          • <code className="font-mono">nhanvien@congty.vn</code> → trải nghiệm
          như nhân viên
        </p>
        <p>
          • <code className="font-mono">quanly@congty.vn</code> → xem dashboard
          quản lý đội
        </p>
        <p className="mt-1 text-ink-3">Mật khẩu bất kỳ.</p>
      </div>
    </div>
  );
}
