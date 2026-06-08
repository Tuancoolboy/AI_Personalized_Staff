"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  addDemoTimeLog,
  getAverageQuizScore,
  getDemoProfile,
  getDemoProgress,
  getDemoQuizResults,
  getDemoTimeLogs,
  getTotalHoursSaved,
  type DemoTimeLog,
} from "@/lib/demo-storage";
import { getModulesForUser, getRole } from "@/lib/roles";

const QUICK_HOURS = [0.5, 1, 2, 4];

export function TienBoContent() {
  const [profile, setProfile] = useState<ReturnType<typeof getDemoProfile>>(null);
  const [logs, setLogs] = useState<DemoTimeLog[]>([]);
  const [totalHours, setTotalHours] = useState(0);
  const [avgScore, setAvgScore] = useState(0);
  const [percentComplete, setPercentComplete] = useState(0);
  const [quizCount, setQuizCount] = useState(0);
  const [usefulness, setUsefulness] = useState(8);
  const [hydrated, setHydrated] = useState(false);
  const [justLogged, setJustLogged] = useState(false);

  function refresh() {
    setLogs(getDemoTimeLogs());
    setTotalHours(getTotalHoursSaved());
    setAvgScore(getAverageQuizScore());
    setQuizCount(getDemoQuizResults().length);
    const p = getDemoProfile();
    if (p) {
      const aiLevel = p.assessment?.aiLevel ?? 0;
      const modules = getModulesForUser(p.roleId, aiLevel);
      const progress = getDemoProgress();
      const completed = modules.filter(
        (m) => progress[m.id] === "hoan-thanh",
      ).length;
      const pct = modules.length > 0 ? (completed / modules.length) * 100 : 0;
      setPercentComplete(Math.round(pct));
    }
  }

  useEffect(() => {
    setProfile(getDemoProfile());
    refresh();
    setHydrated(true);
  }, []);

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-16">
        <div className="h-32 animate-pulse rounded-2xl bg-secondary" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-16 text-center">
        <h1 className="font-display text-3xl font-bold text-ink">
          Hoàn thành onboarding trước
        </h1>
        <Link
          href="/onboarding"
          className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-brand px-7 text-base font-semibold text-brand-foreground transition hover:bg-brand-2"
        >
          Vào onboarding →
        </Link>
      </div>
    );
  }

  const role = getRole(profile.roleId);

  function logHours(hours: number) {
    addDemoTimeLog(hours, usefulness);
    setJustLogged(true);
    refresh();
    setTimeout(() => setJustLogged(false), 2000);
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-10 sm:py-14">
      <div className="mb-2">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">
          Tiến bộ cá nhân · {role?.shortLabel}
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Bằng chứng AI giúp anh/chị
        </h1>
      </div>

      {/* Hero stat: tổng giờ tiết kiệm */}
      <div className="relative mt-6 overflow-hidden rounded-3xl bg-gradient-to-br from-brand to-brand-2 p-7 text-brand-foreground shadow-lg sm:p-9">
        <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full bg-accent/30 blur-3xl" />
        <div className="relative">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">
            Tổng giờ AI tiết kiệm
          </p>
          <p className="mt-2 font-display text-6xl font-extrabold tracking-tight sm:text-7xl">
            {totalHours.toFixed(1)}
            <span className="ml-2 text-2xl font-medium text-brand-foreground/70 sm:text-3xl">
              giờ
            </span>
          </p>
          <p className="mt-2 text-sm text-brand-foreground/80">
            {logs.length === 0
              ? "Ghi nhật ký lần đầu bên dưới để bắt đầu đếm."
              : `Từ ${logs.length} lần ghi nhật ký. Trung bình ${(totalHours / Math.max(1, logs.length)).toFixed(1)}h/lần.`}
          </p>
        </div>
      </div>

      {/* Stats grid */}
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          icon="📚"
          label="Hoàn thành lộ trình"
          value={`${percentComplete}%`}
        />
        <StatCard
          icon="🎯"
          label="Điểm kiểm tra trung bình"
          value={quizCount > 0 ? `${avgScore}` : "Chưa làm"}
          suffix={quizCount > 0 ? "/100" : ""}
        />
        <StatCard
          icon="✦"
          label="Trình độ AI"
          value={`${profile.assessment?.aiLevel ?? 0}/5`}
          subtext={profile.assessment?.levelLabel ?? "—"}
        />
      </div>

      {/* Time log form */}
      <div className="mt-8 rounded-3xl border border-line bg-card p-6 shadow-sm sm:p-8">
        <h2 className="font-display text-xl font-bold text-ink">
          Hôm nay AI giúp anh/chị tiết kiệm bao nhiêu giờ?
        </h2>
        <p className="mt-1 text-sm text-ink-2">
          Bấm 1 chip — em tự ghi nhật ký. Cuối tháng có con số đẹp cho sếp 😉
        </p>

        <div className="mt-5 flex flex-wrap gap-2.5">
          {QUICK_HOURS.map((h) => (
            <button
              key={h}
              type="button"
              onClick={() => logHours(h)}
              className="inline-flex items-center gap-2 rounded-full border-2 border-brand bg-card px-5 py-2.5 text-sm font-semibold text-brand transition hover:bg-brand hover:text-brand-foreground"
            >
              +{h}h
            </button>
          ))}
        </div>

        <div className="mt-5">
          <label className="block text-xs font-bold uppercase tracking-[0.16em] text-ink-3">
            Mức hữu ích hôm nay: {usefulness}/10
          </label>
          <input
            type="range"
            min={1}
            max={10}
            value={usefulness}
            onChange={(e) => setUsefulness(Number(e.target.value))}
            className="mt-2 w-full accent-brand"
          />
        </div>

        {justLogged && (
          <div className="mt-4 rounded-xl border border-brand/30 bg-brand-soft px-4 py-3 text-sm text-brand">
            ✓ Đã ghi nhật ký. Tổng giờ tiết kiệm cập nhật ngay.
          </div>
        )}
      </div>

      {/* Recent logs */}
      {logs.length > 0 && (
        <div className="mt-6 rounded-3xl border border-line bg-card p-6 shadow-sm sm:p-8">
          <h2 className="font-display text-xl font-bold text-ink">
            Nhật ký gần đây
          </h2>
          <ul className="mt-4 divide-y divide-line-2">
            {logs.slice(0, 8).map((log) => (
              <li
                key={log.id}
                className="flex items-center justify-between gap-3 py-2.5 text-sm"
              >
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-brand-soft px-3 py-1 text-xs font-bold text-brand">
                    +{log.hoursSaved}h
                  </span>
                  <span className="text-ink-2">
                    {formatVietnameseDate(log.loggedAt)}
                  </span>
                </div>
                {log.usefulness !== undefined && (
                  <span className="text-xs text-ink-3">
                    Hữu ích {log.usefulness}/10
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* CTA back */}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Link
          href="/lo-trinh"
          className="inline-flex h-12 items-center justify-center rounded-full border-2 border-line bg-card px-7 text-base font-semibold text-ink-2 transition hover:border-brand hover:text-brand"
        >
          ← Tiếp tục học
        </Link>
        <Link
          href={`/kiem-tra/${profile.roleId}`}
          className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-7 text-base font-semibold text-accent-foreground shadow-md transition hover:bg-accent/90"
        >
          Làm lại bài kiểm tra →
        </Link>
      </div>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  suffix,
  subtext,
}: {
  icon: string;
  label: string;
  value: string;
  suffix?: string;
  subtext?: string;
}) {
  return (
    <div className="rounded-2xl border border-line bg-card p-5 shadow-sm">
      <p className="text-xs font-medium text-ink-2 flex items-center gap-1.5">
        <span>{icon}</span> {label}
      </p>
      <p className="mt-2 font-display text-3xl font-bold text-ink">
        {value}
        {suffix && (
          <span className="ml-1 text-base font-medium text-ink-3">{suffix}</span>
        )}
      </p>
      {subtext && <p className="mt-0.5 text-xs text-ink-3">{subtext}</p>}
    </div>
  );
}

function formatVietnameseDate(iso: string): string {
  const d = new Date(iso);
  const today = new Date();
  const diffMs = today.getTime() - d.getTime();
  const diffHours = diffMs / (1000 * 60 * 60);
  if (diffHours < 1) return "Vừa xong";
  if (diffHours < 24) return `${Math.floor(diffHours)} giờ trước`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays === 1) return "Hôm qua";
  if (diffDays < 7) return `${diffDays} ngày trước`;
  return d.toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}
