import { Badge } from "@/components/ui/badge";
import { TrainRequestStatus, BidStatus, RegistrationStatus, TechnicalServiceStatus } from "@/lib/constants/status";
import { cn } from "@/lib/utils";

type StatusType = TrainRequestStatus | BidStatus | RegistrationStatus | TechnicalServiceStatus | string;

interface StatusBadgeProps {
  status: StatusType;
  className?: string;
}

const getStatusVariant = (status: StatusType): "available" | "reservation" | "assigned" | "cancelled" | "pending" | "success" | "warning" | "info" | "destructive" | "secondary" | "default" => {
  // Train Request
  if (status === TrainRequestStatus.AVAILABLE) return "available";
  if (status === TrainRequestStatus.IN_RESERVATION) return "reservation";
  if (status === TrainRequestStatus.ASSIGNED) return "assigned";
  if (status === TrainRequestStatus.CANCELLED) return "cancelled";
  if (status === TrainRequestStatus.COMPLETED) return "info";

  // Bid
  if (status === BidStatus.PENDING) return "pending";
  if (status === BidStatus.ACCEPTED) return "assigned";
  if (status === BidStatus.REJECTED) return "cancelled";
  if (status === BidStatus.EXPIRED) return "secondary";

  // Registration
  if (status === RegistrationStatus.PENDING) return "pending";
  if (status === RegistrationStatus.APPROVED) return "assigned";
  if (status === RegistrationStatus.REJECTED) return "cancelled";

  // Technical Service
  if (status === TechnicalServiceStatus.OPEN) return "available";
  if (status === TechnicalServiceStatus.OFFER_SUBMITTED) return "pending";
  if (status === TechnicalServiceStatus.ACCEPTED) return "assigned";
  if (status === TechnicalServiceStatus.DISPATCHED) return "info";
  if (status === TechnicalServiceStatus.COMPLETED) return "success";

  return "secondary";
};

const getStatusLabel = (status: StatusType): string => {
  // Train Request
  if (status === TrainRequestStatus.AVAILABLE) return "Available";
  if (status === TrainRequestStatus.IN_RESERVATION) return "In Reservation";
  if (status === TrainRequestStatus.ASSIGNED) return "Assigned";
  if (status === TrainRequestStatus.CANCELLED) return "Cancelled";
  if (status === TrainRequestStatus.COMPLETED) return "Completed";

  // Bid
  if (status === BidStatus.PENDING) return "Pending";
  if (status === BidStatus.ACCEPTED) return "Accepted";
  if (status === BidStatus.REJECTED) return "Rejected";
  if (status === BidStatus.EXPIRED) return "Expired";

  // Registration
  if (status === RegistrationStatus.PENDING) return "Pending Review";
  if (status === RegistrationStatus.APPROVED) return "Approved";
  if (status === RegistrationStatus.REJECTED) return "Rejected";

  // Technical Service
  if (status === TechnicalServiceStatus.OPEN) return "Open";
  if (status === TechnicalServiceStatus.OFFER_SUBMITTED) return "Offer Submitted";
  if (status === TechnicalServiceStatus.ACCEPTED) return "Accepted";
  if (status === TechnicalServiceStatus.DISPATCHED) return "Dispatched";
  if (status === TechnicalServiceStatus.COMPLETED) return "Completed";

  return String(status);
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const variant = getStatusVariant(status);
  const label = getStatusLabel(status);

  return (
    <Badge variant={variant} className={cn("text-xs font-mono uppercase tracking-wide", className)}>
      {label}
    </Badge>
  );
}
