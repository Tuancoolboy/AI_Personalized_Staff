import type { Metadata } from "next";
import { ManagerTeamList } from "@/components/manager-team-list";

export const metadata: Metadata = {
  title: "Quản lý nhân viên · AI Trợ Lý",
};

export default function QuanLyNhanVienPage() {
  return <ManagerTeamList />;
}
