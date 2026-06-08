import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthLoginForm } from "@/components/auth-login-form";

export const metadata: Metadata = {
  title: "Đăng nhập · AI Trợ Lý",
};

export default function LoginPage() {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold tracking-tight">Đăng nhập</h1>
        <p className="mt-1 text-sm text-zinc-600">
          Tiếp tục lộ trình AI của bạn.
        </p>
      </div>
      <Suspense fallback={<p className="text-center text-sm text-zinc-500">Đang tải...</p>}>
        <AuthLoginForm />
      </Suspense>
    </div>
  );
}
