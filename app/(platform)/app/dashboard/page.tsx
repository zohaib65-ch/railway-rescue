import { DashboardView } from "@/components/railway/dashboard-view";
import { getCurrentUser } from "@/lib/auth/session";
import { Role } from "@/lib/auth/types";

export const metadata = {
  title: "Dashboard | Railway Rescue Platform V1",
  description: "Germany railway network overview and stranded train marketplace.",
};

export default async function DashboardPage() {
  const user = await getCurrentUser();
  return <DashboardView userRole={user?.role ?? Role.EVU_PUBLISHING} />;
}
