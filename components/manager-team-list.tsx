"use client";

import { useState } from "react";
import Link from "next/link";
import { TEAM_MEMBERS, type TeamMember } from "@/lib/team-data";
import { TeamTable } from "@/components/manager-dashboard";

const DEPARTMENTS: TeamMember["department"][] = [
  "Kinh doanh",
  "Kế toán",
  "Marketing",
  "Vận hành",
];

export function ManagerTeamList() {
  const [members, setMembers] = useState<TeamMember[]>(TEAM_MEMBERS);
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState<string>("all");
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const filtered =
    filter === "all"
      ? members
      : members.filter((m) => m.department === filter);

  function addMember(name: string, department: TeamMember["department"]) {
    const newMember: TeamMember = {
      id: `m-${Date.now()}`,
      fullName: name,
      department,
      completionPct: 0,
      quizScore: 0,
      lastActivity: "Vừa thêm",
    };
    setMembers((prev) => [...prev, newMember]);
    setShowModal(false);
    setToastMsg(`Đã thêm ${name} và gửi lời mời học.`);
    setTimeout(() => setToastMsg(null), 3000);
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-8 sm:py-12">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <Link
            href="/quan-ly"
            className="text-xs font-semibold text-ink-3 hover:text-brand"
          >
            ← Về dashboard
          </Link>
          <p className="mt-2 text-xs font-bold uppercase tracking-[0.16em] text-accent">
            Quản lý nhân viên · {members.length} người
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Danh sách nhân viên
          </h1>
          <p className="mt-1.5 text-sm text-ink-2">
            Thêm, theo dõi và phân nhóm tài khoản nhân viên trong tổ chức.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setToastMsg("Demo: import từ Excel sẽ có ở GĐ2.")}
            className="inline-flex h-10 items-center rounded-full border-2 border-line bg-card px-5 text-sm font-semibold text-ink-2 transition hover:border-brand hover:text-brand"
          >
            ⇪ Nhập Excel
          </button>
          <button
            type="button"
            onClick={() => setShowModal(true)}
            className="inline-flex h-10 items-center rounded-full bg-brand px-5 text-sm font-semibold text-brand-foreground transition hover:bg-brand-2"
          >
            + Thêm nhân viên
          </button>
        </div>
      </div>

      {/* Filter chips */}
      <div className="mt-6 flex flex-wrap gap-2">
        <FilterChip
          label={`Tất cả (${members.length})`}
          active={filter === "all"}
          onClick={() => setFilter("all")}
        />
        {DEPARTMENTS.map((dep) => {
          const count = members.filter((m) => m.department === dep).length;
          return (
            <FilterChip
              key={dep}
              label={`${dep} (${count})`}
              active={filter === dep}
              onClick={() => setFilter(dep)}
            />
          );
        })}
      </div>

      <div className="mt-4 overflow-hidden rounded-2xl border border-line bg-card shadow-sm">
        <TeamTable members={filtered} />
      </div>

      {showModal && (
        <AddMemberModal
          onClose={() => setShowModal(false)}
          onSubmit={addMember}
        />
      )}

      {toastMsg && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-brand-foreground shadow-lg">
          ✓ {toastMsg}
        </div>
      )}
    </div>
  );
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border-2 px-4 py-1.5 text-xs font-semibold transition ${
        active
          ? "border-brand bg-brand text-brand-foreground"
          : "border-line bg-card text-ink-2 hover:border-brand/40"
      }`}
    >
      {label}
    </button>
  );
}

function AddMemberModal({
  onClose,
  onSubmit,
}: {
  onClose: () => void;
  onSubmit: (name: string, department: TeamMember["department"]) => void;
}) {
  const [name, setName] = useState("");
  const [department, setDepartment] = useState<TeamMember["department"]>(
    "Kinh doanh",
  );
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      setError("Vui lòng nhập tên.");
      return;
    }
    onSubmit(name.trim(), department);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-3xl border border-line bg-card shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-line px-6 py-4">
          <h2 className="font-display text-xl font-bold text-ink">
            Thêm nhân viên mới
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="grid h-8 w-8 flex-none place-items-center rounded-full border border-line text-lg text-ink-2 hover:bg-secondary"
            aria-label="Đóng"
          >
            ×
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4 px-6 py-5">
          <p className="text-sm text-ink-2">
            Tài khoản sẽ được tạo và gửi lời mời học đến nhân viên.
          </p>
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-ink-2">
              Họ và tên
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError("");
              }}
              placeholder="VD: Nguyễn Văn A"
              className="w-full rounded-xl border-2 border-line bg-card px-4 py-2.5 text-sm transition focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/10"
              autoFocus
            />
            {error && (
              <p className="text-xs font-medium text-destructive">{error}</p>
            )}
          </div>
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-ink-2">
              Phòng ban
            </label>
            <select
              value={department}
              onChange={(e) =>
                setDepartment(e.target.value as TeamMember["department"])
              }
              className="w-full rounded-xl border-2 border-line bg-card px-4 py-2.5 text-sm transition focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/10"
            >
              {DEPARTMENTS.map((dep) => (
                <option key={dep} value={dep}>
                  {dep}
                </option>
              ))}
            </select>
          </div>
          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex flex-1 items-center justify-center rounded-full border-2 border-line bg-card px-5 py-2.5 text-sm font-semibold text-ink-2 transition hover:border-brand hover:text-brand"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="inline-flex flex-1 items-center justify-center rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-brand-foreground transition hover:bg-brand-2"
            >
              ✓ Tạo tài khoản
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
