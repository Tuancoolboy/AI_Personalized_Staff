// Kiểm tra Supabase đã cấu hình env vars chưa.
// Client-safe vì chỉ check NEXT_PUBLIC_* vars (luôn lộ ra client bundle).
// Demo mode bật khi return false — auth + (app) chạy không cần Supabase.

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
}

// Cookie name dùng để đánh dấu demo session.
// Đặt khi user "đăng nhập" trong demo mode → proxy + layout cho phép truy cập (app).
export const DEMO_SESSION_COOKIE = "ai_troly_demo_session";

// Cookie đánh dấu user type: "employee" (mặc định) hoặc "manager".
// Email pattern "quanly@", "manager@", "hr@" trong demo → manager.
export const DEMO_USER_TYPE_COOKIE = "ai_troly_demo_user_type";

export type UserType = "employee" | "manager";

// Detect user type từ email khi login demo.
export function detectUserTypeFromEmail(email: string): UserType {
  const lowered = email.toLowerCase();
  if (
    lowered.startsWith("quanly") ||
    lowered.startsWith("manager") ||
    lowered.startsWith("hr") ||
    lowered.startsWith("admin") ||
    lowered.startsWith("ql.") ||
    lowered.startsWith("truongphong")
  ) {
    return "manager";
  }
  return "employee";
}
