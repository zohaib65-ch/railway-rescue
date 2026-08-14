"use client";

import { Badge } from "@/components/ui/badge";
import { TrainRequestStatus, BidStatus, RegistrationStatus, TechnicalServiceStatus } from "@/lib/constants/status";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/components/i18n/locale-provider";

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

const getStatusLabelKey = (status: StatusType): string => {
  // Train Request
  if (status === TrainRequestStatus.AVAILABLE) return "status.available";
  if (status === TrainRequestStatus.IN_RESERVATION) return "status.reservation";
  if (status === TrainRequestStatus.ASSIGNED) return "status.assigned";
  if (status === TrainRequestStatus.CANCELLED) return "status.cancelled";
  if (status === TrainRequestStatus.COMPLETED) return "status.completed";

  // Bid
  if (status === BidStatus.PENDING) return "status.pending";
  if (status === BidStatus.ACCEPTED) return "status.accepted";
  if (status === BidStatus.REJECTED) return "status.rejected";
  if (status === BidStatus.EXPIRED) return "status.expired";

  // Registration
  if (status === RegistrationStatus.PENDING) return "status.pendingReview";
  if (status === RegistrationStatus.APPROVED) return "status.approved";
  if (status === RegistrationStatus.REJECTED) return "status.rejected";

  // Technical Service
  if (status === TechnicalServiceStatus.OPEN) return "status.open";
  if (status === TechnicalServiceStatus.OFFER_SUBMITTED) return "status.offerSubmitted";
  if (status === TechnicalServiceStatus.ACCEPTED) return "status.accepted";
  if (status === TechnicalServiceStatus.DISPATCHED) return "status.dispatched";
  if (status === TechnicalServiceStatus.COMPLETED) return "status.completed";

  return String(status);
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const { tr } = useTranslation();
  const variant = getStatusVariant(status);
  const label = getStatusLabelKey(status);

  return (
    <Badge variant={variant} className={cn("text-xs font-mono uppercase tracking-wide", className)}>
      {tr(label)}
    </Badge>
  );
}
