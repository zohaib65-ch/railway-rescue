import { TrainsListView } from "@/components/railway/trains-list-view";
import { getCurrentUser } from "@/lib/auth/session";
import { Role } from "@/lib/auth/types";

export const metadata = {
  title: "Stranded Freight Trains | Railway Rescue Platform V1",
  description: "Comprehensive list and overview of active freight train rescue requests in Germany.",
};

export default async function TrainsPage() {
  const user = await getCurrentUser();
  return <TrainsListView userRole={user?.role ?? Role.EVU_PUBLISHING} />;
}
