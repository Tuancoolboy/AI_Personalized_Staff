// Next.js Proxy (Next 16 — đổi tên từ middleware) — bảo vệ khu (app) + refresh Supabase session.
// Theo @supabase/ssr SSR pattern: tạo Supabase client với cookie adapter,
// gọi getUser() để (1) verify session với Auth server và (2) auto-refresh cookies.

import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

const PROTECTED_PREFIXES = [
  "/onboarding",
  "/lo-trinh",
  "/tro-ly",
  "/kiem-tra",
  "/tien-bo",
];

export async function proxy(request: NextRequest) {
  const response = NextResponse.next({ request });
  const { pathname } = request.nextUrl;
  const isProtected = PROTECTED_PREFIXES.some((p) => pathname.startsWith(p));

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  // Env chưa cấu hình (dev chưa setup Supabase) → chặn (app) chuyển hướng về /login;
  // các route khác đi qua. Không crash.
  if (!supabaseUrl || !supabaseAnonKey) {
    if (isProtected) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("next", pathname);
      return NextResponse.redirect(loginUrl);
    }
    return response;
  }

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (toSet) => {
        for (const { name, value } of toSet) {
          request.cookies.set(name, value);
        }
        for (const { name, value, options } of toSet) {
          response.cookies.set(name, value, options);
        }
      },
    },
  });

  let user = null;
  try {
    const { data } = await supabase.auth.getUser();
    user = data.user;
  } catch {
    // Bỏ qua lỗi network — vẫn cho phép request đi tiếp.
  }

  if (isProtected && !user) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  if ((pathname === "/login" || pathname === "/register") && user) {
    return NextResponse.redirect(new URL("/onboarding", request.url));
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Match tất cả paths trừ:
     * - _next/static (static files)
     * - _next/image (image optimization)
     * - favicon.ico
     * - api/* (Route Handlers tự xử auth nếu cần)
     */
    "/((?!_next/static|_next/image|favicon.ico|api/).*)",
  ],
};
