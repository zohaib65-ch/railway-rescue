import { RegistrationsView } from "@/components/admin/registrations-view";
import { requirePermission } from "@/lib/auth/guard";
import { Permission } from "@/lib/auth/types";

export const metadata = {
  title: "Registration Verification | Railway Rescue Platform V1",
};

export default async function RegistrationsPage() {
  await requirePermission(Permission.APPROVE_REGISTRATION);
  return <RegistrationsView />;
}
