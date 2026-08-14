import { ArchiveView } from "@/components/admin/archive-view";
import { requirePermission } from "@/lib/auth/guard";
import { Permission } from "@/lib/auth/types";

export const metadata = {
  title: "Archive | Railway Rescue Platform V1",
};

export default async function ArchivePage() {
  await requirePermission(Permission.VIEW_ARCHIVE);
  return <ArchiveView />;
}
