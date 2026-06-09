// Layout cho khu vực cần đăng nhập. Proxy đã chặn user chưa login,
// nhưng vẫn double-check ở server để an toàn + render nav có user info.
// Hỗ trợ demo mode khi Supabase chưa cấu hình.

import { redirect } from "next/navigation";
import Link from "next/link";
import { cookies } from "next/headers";
import { getCurrentUser } from "@/lib/supabase/server";
import {
  DEMO_SESSION_COOKIE,
  DEMO_USER_TYPE_COOKIE,
  isSupabaseConfigured,
  type UserType,
} from "@/lib/supabase/is-configured";
import { AppNavLogoutButton } from "@/components/app-nav-logout-button";

const EMPLOYEE_NAV = [
  { href: "/lo-trinh", label: "Lộ trình" },
  { href: "/tro-ly", label: "Trợ lý AI" },
  { href: "/tien-bo", label: "Tiến bộ" },
];

const MANAGER_NAV = [
  { href: "/quan-ly", label: "Tổng quan" },
  { href: "/quan-ly/nhan-vien", label: "Nhân viên" },
];

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabaseReady = isSupabaseConfigured();

  let userEmail = "Demo User";
  let isDemo = false;
  let userType: UserType = "employee";

  if (supabaseReady) {
    const user = await getCurrentUser();
    if (!user) {
      redirect("/login");
    }
    userEmail = user.email ?? "Người dùng";
    // TODO: load userType từ profiles.user_type ở Supabase
  } else {
    const cookieStore = await cookies();
    const hasDemoSession =
      cookieStore.get(DEMO_SESSION_COOKIE)?.value === "true";
    if (!hasDemoSession) {
      redirect("/login");
    }
    isDemo = true;
    const typeCookie = cookieStore.get(DEMO_USER_TYPE_COOKIE)?.value;
    if (typeCookie === "manager") userType = "manager";
    userEmail = userType === "manager" ? "Chị Quản lý" : "Demo User";
  }

  const NAV_ITEMS = userType === "manager" ? MANAGER_NAV : EMPLOYEE_NAV;
  const userRoleLabel =
    userType === "manager" ? "Trưởng phòng" : "Nhân viên · Demo";

  return (
    <div className="flex min-h-full flex-1 flex-col">
      {isDemo && (
        <div className="bg-accent/95 text-accent-foreground">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-6 py-2 text-xs sm:text-sm">
            <p>
              <strong>Demo mode</strong> · Chưa cấu hình Supabase nên dữ liệu
              không được lưu. Xem{" "}
              <code className="rounded bg-accent-foreground/15 px-1.5 py-0.5">
                docs/supabase-setup.md
              </code>{" "}
              để bật chế độ thật.
            </p>
          </div>
        </div>
      )}
      <header className="border-b border-line bg-card/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link
            href={userType === "manager" ? "/quan-ly" : "/lo-trinh"}
            className="flex items-center gap-2.5"
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand font-display text-lg font-extrabold text-brand-foreground">
              A
            </span>
            <span className="font-display text-base font-bold tracking-tight text-ink">
              AI Trợ Lý
            </span>
            {userType === "manager" && (
              <span className="ml-1 hidden rounded-full bg-accent/15 px-2 py-0.5 text-xs font-semibold text-accent sm:inline">
                Quản lý
              </span>
            )}
          </Link>
          <nav className="flex items-center gap-1 sm:gap-2">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-3 py-1.5 text-sm font-medium text-ink-2 transition hover:bg-brand-soft hover:text-brand"
              >
                {item.label}
              </Link>
            ))}
            <span className="mx-1 hidden text-line sm:inline">|</span>
            <span className="hidden text-xs text-ink-3 sm:inline">
              {userEmail} · {userRoleLabel}
            </span>
            <AppNavLogoutButton />
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
    </div>
  );
}
