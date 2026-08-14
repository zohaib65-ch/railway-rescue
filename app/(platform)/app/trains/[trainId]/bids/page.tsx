import { BidsView } from "@/components/railway/bids-view";
import { requireAnyPermission } from "@/lib/auth/guard";
import { Permission } from "@/lib/auth/types";

export const metadata = {
  title: "Bids | Railway Rescue Platform V1",
};

export default async function TrainBidsPage() {
  await requireAnyPermission([
    Permission.SUBMIT_TAKEOVER_BID,
    Permission.VIEW_INCOMING_BIDS,
    Permission.ACCEPT_BID,
    Permission.REJECT_BID,
  ]);
  return <BidsView />;
}
