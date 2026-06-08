import type { Metadata } from "next";
import { TroLyChat } from "@/components/tro-ly-chat";

export const metadata: Metadata = {
  title: "Trợ lý AI · AI Trợ Lý",
};

export default function TroLyPage() {
  return <TroLyChat />;
}
