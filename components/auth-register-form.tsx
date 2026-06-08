"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export function AuthRegisterForm() {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");

    if (password.length < 8) {
      setStatus("error");
      setErrorMessage("Mật khẩu cần ít nhất 8 ký tự.");
      return;
    }

    const supabase = createSupabaseBrowserClient();
    const { data, error } = await supabase.auth.signUp({ email, password });

    if (error) {
      setStatus("error");
      setErrorMessage(error.message ?? "Không tạo được tài khoản, thử lại sau.");
      return;
    }

    // Nếu Supabase bắt confirm email → session = null. Báo user check email.
    if (!data.session) {
      setStatus("success");
      return;
    }

    // Login luôn (confirm email tắt trong dev).
    router.push("/onboarding");
    router.refresh();
  }

  if (status === "success") {
    return (
      <div className="space-y-3 rounded-lg border border-green-200 bg-green-50 p-6 text-center">
        <p className="text-lg font-semibold text-green-900">Đã tạo tài khoản!</p>
        <p className="text-sm text-green-800">
          Kiểm tra email để xác nhận, sau đó đăng nhập.
        </p>
        <Link
          href="/login"
          className="inline-block text-sm font-medium text-green-900 underline"
        >
          Quay lại đăng nhập
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" required autoComplete="email" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">Mật khẩu (≥ 8 ký tự)</Label>
        <Input
          id="password"
          name="password"
          type="password"
          required
          minLength={8}
          autoComplete="new-password"
        />
      </div>
      {status === "error" && (
        <p className="text-sm text-red-600" role="alert">
          {errorMessage}
        </p>
      )}
      <Button type="submit" disabled={status === "submitting"} className="w-full">
        {status === "submitting" ? "Đang tạo..." : "Tạo tài khoản"}
      </Button>
      <p className="text-center text-sm text-muted-foreground">
        Đã có tài khoản?{" "}
        <Link href="/login" className="font-medium text-zinc-900 hover:underline">
          Đăng nhập
        </Link>
      </p>
    </form>
  );
}
