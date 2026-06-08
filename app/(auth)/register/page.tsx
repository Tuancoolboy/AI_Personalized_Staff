import type { Metadata } from "next";
import { AuthRegisterForm } from "@/components/auth-register-form";

export const metadata: Metadata = {
  title: "Đăng ký · AI Trợ Lý",
};

export default function RegisterPage() {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold tracking-tight">Tạo tài khoản</h1>
        <p className="mt-1 text-sm text-zinc-600">
          Miễn phí trong thời gian dùng thử.
        </p>
      </div>
      <AuthRegisterForm />
    </div>
  );
}
