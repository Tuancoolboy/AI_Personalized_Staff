"use client";

import { useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import {
  DEMO_SESSION_COOKIE,
  DEMO_USER_TYPE_COOKIE,
  detectUserTypeFromEmail,
  isSupabaseConfigured,
} from "@/lib/supabase/is-configured";

export function AuthLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next") || "/onboarding";
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");

    // Demo mode: chưa cấu hình Supabase → set cookie + redirect, bypass auth thật.
    if (!isSupabaseConfigured()) {
      const userType = detectUserTypeFromEmail(email);
      document.cookie = `${DEMO_SESSION_COOKIE}=true; path=/; max-age=86400; SameSite=Lax`;
      document.cookie = `${DEMO_USER_TYPE_COOKIE}=${userType}; path=/; max-age=86400; SameSite=Lax`;
      // Manager bỏ qua onboarding → vào thẳng dashboard
      const redirect = userType === "manager" ? "/quan-ly" : nextPath;
      router.push(redirect);
      router.refresh();
      return;
    }

    try {
      const supabase = createSupabaseBrowserClient();
      const { error } = await supabase.auth.signInWithPassword({ email, password });

      if (error) {
        setStatus("error");
        setErrorMessage("Email hoặc mật khẩu sai.");
        return;
      }

      router.push(nextPath);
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

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-1.5">
        <label htmlFor="email" className="block text-sm font-semibold text-ink-2">
          Email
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
          Mật khẩu
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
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
        className="inline-flex w-full items-center justify-center rounded-full bg-brand px-6 py-3.5 text-base font-semibold text-brand-foreground shadow-md transition hover:bg-brand-2 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? "Đang đăng nhập..." : "Đăng nhập →"}
      </button>
      <p className="text-center text-sm text-ink-2">
        Chưa có tài khoản?{" "}
        <Link href="/register" className="font-semibold text-brand hover:underline">
          Đăng ký
        </Link>
      </p>
    </form>
  );
}
