import { WtuMarketplaceView } from "@/components/technical-services/wtu-marketplace-view";
import { requireAnyPermission } from "@/lib/auth/guard";
import { Permission } from "@/lib/auth/types";

export const metadata = {
  title: "Technical Services | Railway Rescue Platform V1",
};

export default async function TechnicalServicesPage() {
  await requireAnyPermission([
    Permission.VIEW_SERVICE_REQUESTS,
    Permission.REQUEST_TECHNICAL_SERVICE,
    Permission.SUBMIT_TECHNICAL_OFFER,
  ]);
  return <WtuMarketplaceView />;
}
