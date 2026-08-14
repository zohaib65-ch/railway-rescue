import { AuditLogView } from "@/components/admin/audit-log-view";
import { requirePermission } from "@/lib/auth/guard";
import { Permission } from "@/lib/auth/types";

export const metadata = {
  title: "Audit Log | Railway Rescue Platform V1",
};

export default async function AuditLogPage() {
  await requirePermission(Permission.VIEW_AUDIT_LOG);
  return <AuditLogView />;
}
