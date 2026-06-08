"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { getDemoProfile } from "@/lib/demo-storage";
import { getRole } from "@/lib/roles";
import {
  findCannedResponse,
  getSuggestedQuestions,
} from "@/lib/tro-ly-canned-responses";

type Message = {
  id: string;
  role: "user" | "assistant" | "safety";
  content: string;
};

export function TroLyChat() {
  const [profile, setProfile] = useState<ReturnType<typeof getDemoProfile>>(null);
  const [hydrated, setHydrated] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const p = getDemoProfile();
    setProfile(p);
    setHydrated(true);
    if (p) {
      const role = getRole(p.roleId);
      setMessages([
        {
          id: "greeting",
          role: "assistant",
          content: `Chào anh/chị! Em là trợ lý AI riêng cho ${role?.shortLabel ?? "công việc của anh/chị"}.

Anh/chị có thể hỏi em về: AI trong công việc hằng ngày, cách viết prompt, công cụ AI phù hợp, an toàn dữ liệu. Em sẽ trả lời bằng ví dụ từ chính nghề của anh/chị.

Bắt đầu bằng một câu hỏi gợi ý bên dưới — hoặc gõ câu hỏi của riêng anh/chị.`,
        },
      ]);
    }
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, typing]);

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-16">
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
        <p className="mt-3 text-ink-2">
          Em cần biết vai trò của anh/chị để trả lời bằng ví dụ đúng nghề.
        </p>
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
  const suggestions = getSuggestedQuestions(profile.roleId);

  function sendMessage(text: string) {
    if (!text.trim() || typing || !profile) return;
    const roleId = profile.roleId;
    const userMessage: Message = {
      id: `u-${Date.now()}`,
      role: "user",
      content: text.trim(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setTyping(true);

    // Demo mode: canned response sau 0.8-1.4s thinking time
    setTimeout(
      () => {
        const { answer, safety } = findCannedResponse(text, roleId);
        const newMessages: Message[] = [];
        if (safety) {
          newMessages.push({
            id: `s-${Date.now()}`,
            role: "safety",
            content: safety,
          });
        }
        newMessages.push({
          id: `a-${Date.now()}`,
          role: "assistant",
          content: answer,
        });
        setMessages((prev) => [...prev, ...newMessages]);
        setTyping(false);
      },
      900 + Math.random() * 600,
    );
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    sendMessage(input);
  }

  return (
    <div className="mx-auto flex h-[calc(100vh-12rem)] max-w-4xl flex-col px-4 py-6 sm:px-6">
      <div className="flex flex-1 flex-col overflow-hidden rounded-3xl border border-line bg-card shadow-lg">
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-line bg-gradient-to-r from-card to-secondary/40 px-5 py-4">
          <div className="grid h-11 w-11 flex-none place-items-center rounded-xl bg-gradient-to-br from-brand to-brand-2 text-lg text-brand-foreground">
            ✦
          </div>
          <div>
            <p className="font-display text-base font-bold tracking-tight text-ink">
              Trợ lý AI
            </p>
            <p className="text-xs text-ink-2">
              Riêng cho {role?.shortLabel ?? "anh/chị"}
            </p>
          </div>
          <div className="ml-auto flex items-center gap-1.5 text-xs font-semibold text-brand">
            <span className="grid h-2 w-2 place-items-center rounded-full bg-brand">
              <span className="h-2 w-2 animate-ping rounded-full bg-brand opacity-75" />
            </span>
            Online
          </div>
        </div>

        {/* Messages */}
        <div
          ref={scrollRef}
          className="flex-1 space-y-4 overflow-y-auto bg-gradient-to-b from-card to-secondary/30 px-5 py-6"
        >
          {messages.map((msg) => (
            <MessageBubble key={msg.id} message={msg} />
          ))}
          {typing && <TypingIndicator />}
        </div>

        {/* Suggestions (chỉ hiện khi mới mở chat) */}
        {messages.length <= 1 && (
          <div className="flex flex-wrap gap-2 border-t border-line bg-card px-5 py-3">
            {suggestions.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendMessage(q)}
                className="rounded-full border border-line bg-card px-3.5 py-1.5 text-xs font-medium text-ink-2 transition hover:border-accent hover:bg-accent/10 hover:text-accent"
              >
                {q}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <form
          onSubmit={handleSubmit}
          className="flex items-end gap-2 border-t border-line bg-card px-4 py-3"
        >
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                sendMessage(input);
              }
            }}
            placeholder="Hỏi em về AI cho công việc của anh/chị..."
            rows={1}
            className="max-h-32 flex-1 resize-none rounded-2xl border-2 border-line bg-card px-4 py-2.5 text-sm transition placeholder:text-ink-3 focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/10"
          />
          <button
            type="submit"
            disabled={!input.trim() || typing}
            className="grid h-11 w-11 flex-none place-items-center rounded-2xl bg-brand text-xl text-brand-foreground transition hover:bg-brand-2 disabled:cursor-not-allowed disabled:opacity-50"
            aria-label="Gửi"
          >
            ↑
          </button>
        </form>
      </div>
    </div>
  );
}

function MessageBubble({ message }: { message: Message }) {
  if (message.role === "safety") {
    return (
      <div className="rounded-2xl border-2 border-accent/40 bg-accent/10 px-4 py-3 text-sm text-ink">
        {renderRich(message.content)}
      </div>
    );
  }

  const isUser = message.role === "user";
  return (
    <div
      className={`flex items-start gap-2.5 ${isUser ? "flex-row-reverse" : ""}`}
    >
      <span
        className={`grid h-8 w-8 flex-none place-items-center rounded-lg text-sm ${
          isUser
            ? "bg-accent/20 text-accent"
            : "bg-brand-soft text-brand"
        }`}
      >
        {isUser ? "🧑" : "✦"}
      </span>
      <div
        className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
          isUser
            ? "rounded-tr-sm bg-brand text-brand-foreground"
            : "rounded-tl-sm border border-line bg-card text-ink shadow-sm"
        }`}
      >
        {renderRich(message.content)}
      </div>
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="flex items-start gap-2.5">
      <span className="grid h-8 w-8 flex-none place-items-center rounded-lg bg-brand-soft text-sm text-brand">
        ✦
      </span>
      <div className="rounded-2xl rounded-tl-sm border border-line bg-card px-4 py-3.5 shadow-sm">
        <div className="flex gap-1">
          <span className="h-2 w-2 animate-pulse rounded-full bg-ink-3 [animation-delay:0ms]" />
          <span className="h-2 w-2 animate-pulse rounded-full bg-ink-3 [animation-delay:200ms]" />
          <span className="h-2 w-2 animate-pulse rounded-full bg-ink-3 [animation-delay:400ms]" />
        </div>
      </div>
    </div>
  );
}

// Render markdown nhẹ: **bold**, code blocks, lists.
function renderRich(text: string): React.ReactNode {
  const lines = text.split("\n");
  return (
    <div className="space-y-2 whitespace-pre-wrap">
      {lines.map((line, idx) => {
        // Code block (single-line wrap)
        if (line.trim().startsWith("```")) return null;
        // Render bold **text**
        const parts = line.split(/(\*\*[^*]+\*\*)/g);
        return (
          <div key={idx}>
            {parts.map((part, pIdx) => {
              if (part.startsWith("**") && part.endsWith("**")) {
                return (
                  <strong key={pIdx} className="font-semibold">
                    {part.slice(2, -2)}
                  </strong>
                );
              }
              return <span key={pIdx}>{part}</span>;
            })}
          </div>
        );
      })}
    </div>
  );
}
