import type { Metadata } from "next";
import { ManagerDashboard } from "@/components/manager-dashboard";

export const metadata: Metadata = {
  title: "Quản lý · AI Trợ Lý",
};

export default function QuanLyPage() {
  return <ManagerDashboard />;
}
