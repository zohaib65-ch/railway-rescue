import { PublishRequestForm } from "@/components/railway/publish-request-form";
import { requirePermission } from "@/lib/auth/guard";
import { Permission } from "@/lib/auth/types";

export const metadata = {
  title: "Publish Train Request | Railway Rescue Platform V1",
};

export default async function NewTrainRequestPage() {
  await requirePermission(Permission.PUBLISH_TRAIN_REQUEST);
  return <PublishRequestForm />;
}
