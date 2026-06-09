"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import {
  DEMO_SESSION_COOKIE,
  isSupabaseConfigured,
} from "@/lib/supabase/is-configured";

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

    // Demo mode: chưa cấu hình Supabase → set cookie + redirect.
    if (!isSupabaseConfigured()) {
      document.cookie = `${DEMO_SESSION_COOKIE}=true; path=/; max-age=86400; SameSite=Lax`;
      router.push("/onboarding");
      router.refresh();
      return;
    }

    try {
      const supabase = createSupabaseBrowserClient();
      const { data, error } = await supabase.auth.signUp({ email, password });

      if (error) {
        setStatus("error");
        setErrorMessage(error.message ?? "Không tạo được tài khoản, thử lại sau.");
        return;
      }

      if (!data.session) {
        setStatus("success");
        return;
      }

      router.push("/onboarding");
      router.refresh();
    } catch (err) {
      setStatus("error");
      const message = err instanceof Error ? err.message : "";
      if (message.includes("URL") || message.includes("API key")) {
        setErrorMessage(
          "Hệ thống chưa cấu hình Supabase. Vui lòng điền keys vào .env.local — xem docs/supabase-setup.md.",
        );
      } else {
        setErrorMessage("Lỗi hệ thống. Vui lòng thử lại sau.");
      }
    }
  }

  if (status === "success") {
    return (
      <div className="space-y-4 rounded-2xl border border-brand/20 bg-brand-soft p-7 text-center">
        <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-brand text-2xl text-brand-foreground">
          ✓
        </div>
        <div>
          <p className="font-display text-xl font-bold text-brand">
            Đã tạo tài khoản!
          </p>
          <p className="mt-1 text-sm text-ink-2">
            Kiểm tra email để xác nhận, sau đó đăng nhập.
          </p>
        </div>
        <Link
          href="/login"
          className="inline-flex items-center text-sm font-semibold text-brand hover:underline"
        >
          Quay lại đăng nhập →
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-1.5">
        <label htmlFor="email" className="block text-sm font-semibold text-ink-2">
          Email công ty
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="ban@congty.vn"
          className="w-full rounded-xl border-2 border-line bg-card px-4 py-3 text-base transition placeholder:text-ink-3 focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/10"
        />
      </div>
      <div className="space-y-1.5">
        <label htmlFor="password" className="block text-sm font-semibold text-ink-2">
          Mật khẩu <span className="font-normal text-ink-3">(≥ 8 ký tự)</span>
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          minLength={8}
          autoComplete="new-password"
          placeholder="••••••••"
          className="w-full rounded-xl border-2 border-line bg-card px-4 py-3 text-base transition placeholder:text-ink-3 focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/10"
        />
      </div>
      {status === "error" && (
        <p className="text-sm font-medium text-destructive" role="alert">
          {errorMessage}
        </p>
      )}
      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full items-center justify-center rounded-full bg-accent px-6 py-3.5 text-base font-semibold text-accent-foreground shadow-md transition hover:bg-accent/90 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? "Đang tạo..." : "Tạo tài khoản →"}
      </button>
      <p className="text-center text-sm text-ink-2">
        Đã có tài khoản?{" "}
        <Link href="/login" className="font-semibold text-brand hover:underline">
          Đăng nhập
        </Link>
      </p>
    </form>
  );
}
