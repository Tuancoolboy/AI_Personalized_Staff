// Layout cho khu vực cần đăng nhập. Middleware đã chặn user chưa login,
// nhưng vẫn double-check ở server để an toàn + render nav có user info.

import { redirect } from "next/navigation";
import Link from "next/link";
import { getCurrentUser } from "@/lib/supabase/server";
import { AppNavLogoutButton } from "@/components/app-nav-logout-button";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  return (
    <div className="flex min-h-full flex-1 flex-col">
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link href="/lo-trinh" className="text-lg font-semibold tracking-tight">
            AI Trợ Lý
          </Link>
          <nav className="flex items-center gap-4 text-sm text-zinc-600">
            <Link href="/lo-trinh" className="hover:text-zinc-900">
              Lộ trình
            </Link>
            <Link href="/tro-ly" className="hover:text-zinc-900">
              Trợ lý
            </Link>
            <Link href="/tien-bo" className="hover:text-zinc-900">
              Tiến bộ
            </Link>
            <span className="text-zinc-300">|</span>
            <span className="hidden text-xs text-zinc-500 sm:inline">
              {user.email}
            </span>
            <AppNavLogoutButton />
          </nav>
        </div>
      </header>
      <main className="flex-1 bg-zinc-50">{children}</main>
    </div>
  );
}
