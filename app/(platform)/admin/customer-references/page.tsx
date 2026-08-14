import { CustomerReferencesView } from "@/components/admin/customer-references-view";
import { requirePermission } from "@/lib/auth/guard";
import { Permission } from "@/lib/auth/types";

export const metadata = {
  title: "Customer Reference Audit | Railway Rescue Platform V1",
};

export default async function CustomerReferencesPage() {
  await requirePermission(Permission.VIEW_LOCKED_CUSTOMER_REFERENCE);
  return <CustomerReferencesView />;
}
