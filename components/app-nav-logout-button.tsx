"use client";

import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import {
  DEMO_SESSION_COOKIE,
  isSupabaseConfigured,
} from "@/lib/supabase/is-configured";

export function AppNavLogoutButton() {
  const router = useRouter();

  async function handleLogout() {
    // Demo mode: xóa cookie demo, không gọi Supabase.
    if (!isSupabaseConfigured()) {
      document.cookie = `${DEMO_SESSION_COOKIE}=; path=/; max-age=0; SameSite=Lax`;
      router.push("/");
      router.refresh();
      return;
    }

    const supabase = createSupabaseBrowserClient();
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      className="rounded-full px-3 py-1.5 text-sm font-medium text-ink-2 transition hover:bg-destructive/10 hover:text-destructive"
    >
      Đăng xuất
    </button>
  );
}
