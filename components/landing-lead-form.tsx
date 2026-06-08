"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Status = "idle" | "submitting" | "success" | "error";

export function LandingLeadForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Capture form ref trước await — React nullify currentTarget sau khi event handler return.
    const form = event.currentTarget;
    setStatus("submitting");
    setErrorMessage("");

    const formData = new FormData(form);
    const payload = {
      email: String(formData.get("email") ?? "").trim(),
      name: String(formData.get("name") ?? "").trim(),
      source: "landing",
    };

    if (!payload.email) {
      setStatus("error");
      setErrorMessage("Vui lòng nhập email.");
      return;
    }

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data?.error ?? "Có lỗi xảy ra, vui lòng thử lại.");
      }

      form.reset();
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Có lỗi xảy ra, vui lòng thử lại.",
      );
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-lg border border-green-200 bg-green-50 p-6 text-center">
        <p className="text-lg font-semibold text-green-900">Đã ghi nhận!</p>
        <p className="mt-1 text-sm text-green-800">
          Cảm ơn bạn — chúng tôi sẽ gửi tin khi sản phẩm mở cửa.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Tên của bạn (tùy chọn)</Label>
        <Input id="name" name="name" type="text" placeholder="Ví dụ: Nguyễn Văn A" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email *</Label>
        <Input
          id="email"
          name="email"
          type="email"
          required
          placeholder="ban@congty.vn"
        />
      </div>
      {status === "error" && (
        <p className="text-sm text-red-600" role="alert">
          {errorMessage}
        </p>
      )}
      <Button type="submit" disabled={status === "submitting"} className="w-full">
        {status === "submitting" ? "Đang gửi..." : "Nhận tin khi mở cửa"}
      </Button>
      <p className="text-xs text-muted-foreground text-center">
        Không spam. Chỉ một email khi sản phẩm sẵn sàng.
      </p>
    </form>
  );
}
