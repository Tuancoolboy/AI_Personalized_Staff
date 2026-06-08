"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { addDemoQuizResult } from "@/lib/demo-storage";
import { getRole } from "@/lib/roles";

export function KiemTraQuiz({ roleId }: { roleId: string }) {
  const router = useRouter();
  const role = getRole(roleId);
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [finalScore, setFinalScore] = useState(0);

  if (!role) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-16 text-center">
        <p className="text-ink-2">Không tìm thấy vai trò {roleId}.</p>
      </div>
    );
  }

  const questions = role.quiz;
  const question = questions[idx];
  const progressPct = ((idx + (done ? 1 : 0)) / questions.length) * 100;

  function handleSelect(optionIdx: number) {
    if (showExplanation) return;
    setSelected(optionIdx);
    setShowExplanation(true);
    if (optionIdx === question.correctIndex) {
      setScore((s) => s + 1);
    }
  }

  function handleNext() {
    if (idx < questions.length - 1) {
      setIdx((i) => i + 1);
      setSelected(null);
      setShowExplanation(false);
    } else {
      // Finish quiz
      const percentScore = Math.round((score / questions.length) * 100);
      setFinalScore(percentScore);
      addDemoQuizResult(roleId, percentScore);
      setDone(true);
    }
  }

  if (done) {
    const passed = finalScore >= 70;
    return (
      <div className="mx-auto max-w-xl px-6 py-12 text-center sm:py-16">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">
          Kết quả bài kiểm tra
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          {passed ? "Tuyệt vời!" : "Cần ôn lại nhé"}
        </h1>

        <div className="relative mx-auto mt-8 grid h-48 w-48 place-items-center">
          <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="var(--secondary)"
              strokeWidth="8"
            />
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke={passed ? "var(--brand)" : "var(--accent)"}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 42}
              strokeDashoffset={2 * Math.PI * 42 * (1 - finalScore / 100)}
              className="transition-all duration-1000"
            />
          </svg>
          <div className="absolute text-center">
            <p className="font-display text-5xl font-extrabold text-ink">
              {finalScore}
            </p>
            <p className="text-xs uppercase tracking-wider text-ink-3">điểm</p>
          </div>
        </div>

        <p className="mt-6 text-base text-ink-2">
          Bạn trả lời đúng{" "}
          <strong className="text-ink">
            {score}/{questions.length}
          </strong>{" "}
          câu.{" "}
          {passed
            ? "Đã đạt ngưỡng pass (≥70%). Bạn nắm chắc cơ bản rồi!"
            : "Cần đạt ≥70% để pass. Hãy quay lại ôn module trước khi làm lại."}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/lo-trinh"
            className="inline-flex h-12 items-center justify-center rounded-full border-2 border-line bg-card px-7 text-base font-semibold text-ink-2 transition hover:border-brand hover:text-brand"
          >
            ← Quay lại lộ trình
          </Link>
          <Link
            href="/tien-bo"
            className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-7 text-base font-semibold text-accent-foreground shadow-md transition hover:bg-accent/90"
          >
            Xem tiến bộ →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-6 py-10 sm:py-14">
      <div className="mb-6 flex items-center justify-between">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">
          Bài kiểm tra · Câu {idx + 1} / {questions.length}
        </p>
        <button
          type="button"
          onClick={() => router.push("/lo-trinh")}
          className="text-xs font-medium text-ink-3 hover:text-ink-2"
        >
          Thoát ×
        </button>
      </div>
      <div className="h-2 overflow-hidden rounded-full border border-line bg-secondary">
        <div
          className="h-full rounded-full bg-gradient-to-r from-brand to-brand-2 transition-all duration-500"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <div className="mt-8 rounded-3xl border border-line bg-card p-7 shadow-sm sm:p-9">
        <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          {question.question}
        </h2>

        <div className="mt-6 space-y-2.5">
          {question.options.map((option, optionIdx) => {
            const isCorrect = optionIdx === question.correctIndex;
            const isSelected = selected === optionIdx;
            const classes = !showExplanation
              ? "border-line bg-card text-ink-2 hover:border-brand/40 hover:bg-secondary"
              : isCorrect
                ? "border-brand bg-brand-soft text-ink"
                : isSelected
                  ? "border-destructive bg-destructive/10 text-ink"
                  : "border-line bg-card/40 text-ink-3 opacity-60";

            return (
              <button
                key={optionIdx}
                type="button"
                onClick={() => handleSelect(optionIdx)}
                disabled={showExplanation}
                className={`flex w-full items-start gap-3 rounded-2xl border-2 px-4 py-3.5 text-left text-sm font-medium transition disabled:cursor-not-allowed ${classes}`}
              >
                <span
                  className={`grid h-6 w-6 flex-none place-items-center rounded-md border-2 text-xs font-bold ${
                    showExplanation && isCorrect
                      ? "border-brand bg-brand text-brand-foreground"
                      : showExplanation && isSelected
                        ? "border-destructive bg-destructive text-white"
                        : "border-line text-ink-3"
                  }`}
                >
                  {String.fromCharCode(65 + optionIdx)}
                </span>
                <span className="flex-1">{option}</span>
              </button>
            );
          })}
        </div>

        {showExplanation && (
          <div className="mt-5 flex items-start gap-3 rounded-2xl border border-brand/20 bg-brand-soft p-4 text-sm text-brand">
            <span className="text-lg">💡</span>
            <p className="leading-relaxed">{question.explanation}</p>
          </div>
        )}
      </div>

      <div className="mt-6 flex justify-end">
        <button
          type="button"
          onClick={handleNext}
          disabled={!showExplanation}
          className="inline-flex h-11 items-center justify-center rounded-full bg-brand px-8 text-sm font-semibold text-brand-foreground shadow-md transition hover:bg-brand-2 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {idx === questions.length - 1 ? "Xem kết quả →" : "Câu tiếp →"}
        </button>
      </div>
    </div>
  );
}
