import type { Metadata } from "next";
import { AdminWorkspace } from "@/components/admin-workspace";

export const metadata: Metadata = {
  title: "Admin Workspace",
  description: "Manage schools, districts, schedules, themes, and athletics content.",
};

export default function AdminPage() {
  return <AdminWorkspace />;
}
