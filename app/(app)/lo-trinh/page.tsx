// Placeholder /lo-trinh cho tuần 1 — UI đầy đủ ở tuần 3.

export default function LoTrinhPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">
        Tuần 3
      </p>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink">
        Lộ trình của bạn
      </h1>
      <p className="mt-3 text-ink-2">
        Sẽ hiển thị các module học theo vai trò + % hoàn thành. Build ở tuần 3.
      </p>

      <div className="mt-8 rounded-2xl border-2 border-dashed border-line bg-card p-10 text-center">
        <p className="text-5xl">🚧</p>
        <p className="mt-3 font-display text-lg font-semibold text-ink">
          Sắp ra mắt
        </p>
        <p className="mt-1 text-sm text-ink-2">
          Timeline + module + starter kit + bài kiểm tra.
        </p>
      </div>
    </div>
  );
}
