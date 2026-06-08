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
