import type { Metadata } from "next";
import { KiemTraQuiz } from "@/components/kiem-tra-quiz";

export const metadata: Metadata = {
  title: "Bài kiểm tra · AI Trợ Lý",
};

export default async function KiemTraPage({
  params,
}: {
  params: Promise<{ roleId: string }>;
}) {
  const { roleId } = await params;
  return <KiemTraQuiz roleId={roleId} />;
}
