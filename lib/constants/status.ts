// ============================================================
// Status Constants — Railway Rescue Platform V1
// ============================================================

// Railway Request Status
export enum TrainRequestStatus {
  AVAILABLE = "AVAILABLE",
  IN_RESERVATION = "IN_RESERVATION",
  ASSIGNED = "ASSIGNED",
  CANCELLED = "CANCELLED",
  COMPLETED = "COMPLETED",
}

// Registration Status
export enum RegistrationStatus {
  PENDING = "PENDING",
  APPROVED = "APPROVED",
  REJECTED = "REJECTED",
}

// Bid Status
export enum BidStatus {
  PENDING = "PENDING",
  ACCEPTED = "ACCEPTED",
  REJECTED = "REJECTED",
  EXPIRED = "EXPIRED",
}

// Technical Service Status
export enum TechnicalServiceStatus {
  OPEN = "OPEN",
  OFFER_SUBMITTED = "OFFER_SUBMITTED",
  ACCEPTED = "ACCEPTED",
  DISPATCHED = "DISPATCHED",
  COMPLETED = "COMPLETED",
}

// Request Type / Requirements Filter (Per Client Review)
export enum RequestType {
  ALL = "ALL",
  LOCOMOTIVE_AND_PERSONNEL = "LOCOMOTIVE_AND_PERSONNEL",
  PERSONNEL_ONLY = "PERSONNEL_ONLY",
  LOCOMOTIVE_ONLY = "LOCOMOTIVE_ONLY",
}

// Locomotive Requirements (Per Client Review)
export enum LocomotiveRequirement {
  ELECTRIC = "ELECTRIC",
  DIESEL_VLOK = "DIESEL_VLOK",
  DUAL_MODE = "DUAL_MODE",
  ANY_SUITABLE = "ANY_SUITABLE",
}

// Traction Type
export enum TractionType {
  AC_15KV = "15 kV AC",
  DIESEL = "Diesel",
}

// Region
export enum Region {
  NORD = "Nord",
  SUED = "Süd",
  WEST = "West",
  OST = "Ost",
}

// Technical Service Type
export enum ServiceType {
  WTU_INSPECTION = "Technical Wagon Inspection / WTU",
  BRAKE_TEST = "Brake Test",
  MINOR_REPAIR = "Minor Repairs",
}

// WTU Certification Level
export enum CertificationLevel {
  LEVEL_1 = "WTU Level 1",
  LEVEL_2 = "WTU Level 2",
  LEVEL_3 = "WTU Level 3",
  LEVEL_4 = "WTU Level 4",
}

// Audit Event Types
export enum AuditEventType {
  BID_SUBMITTED = "BID_SUBMITTED",
  BID_ACCEPTED = "BID_ACCEPTED",
  BID_REJECTED = "BID_REJECTED",
  REQUEST_CREATED = "REQUEST_CREATED",
  REQUEST_CANCELLED = "REQUEST_CANCELLED",
  REQUEST_ASSIGNED = "REQUEST_ASSIGNED",
  RESERVATION_LOCKED = "RESERVATION_LOCKED",
  RESERVATION_EXPIRED = "RESERVATION_EXPIRED",
  REGISTRATION_SUBMITTED = "REGISTRATION_SUBMITTED",
  REGISTRATION_APPROVED = "REGISTRATION_APPROVED",
  REGISTRATION_REJECTED = "REGISTRATION_REJECTED",
  CUSTOMER_REFERENCE_ACCESSED = "CUSTOMER_REFERENCE_ACCESSED",
  SERVICE_OFFER_SUBMITTED = "SERVICE_OFFER_SUBMITTED",
  SERVICE_OFFER_ACCEPTED = "SERVICE_OFFER_ACCEPTED",
  ADMIN_OVERRIDE = "ADMIN_OVERRIDE",
  USER_LOGIN = "USER_LOGIN",
  USER_LOGOUT = "USER_LOGOUT",
}

/**
 * Status color mappings for consistent visual language.
 * Per PDF: Red = Available, Orange = In Reservation, Green = Assigned
 */
export const TRAIN_STATUS_COLORS: Record<TrainRequestStatus, { bg: string; text: string; border: string; dot: string }> = {
  [TrainRequestStatus.AVAILABLE]: {
    bg: "bg-red-500/10",
    text: "text-red-400",
    border: "border-red-500/30",
    dot: "bg-red-500",
  },
  [TrainRequestStatus.IN_RESERVATION]: {
    bg: "bg-orange-500/10",
    text: "text-orange-400",
    border: "border-orange-500/30",
    dot: "bg-orange-500",
  },
  [TrainRequestStatus.ASSIGNED]: {
    bg: "bg-emerald-500/10",
    text: "text-emerald-400",
    border: "border-emerald-500/30",
    dot: "bg-emerald-500",
  },
  [TrainRequestStatus.CANCELLED]: {
    bg: "bg-gray-500/10",
    text: "text-gray-400",
    border: "border-gray-500/30",
    dot: "bg-gray-500",
  },
  [TrainRequestStatus.COMPLETED]: {
    bg: "bg-blue-500/10",
    text: "text-blue-400",
    border: "border-blue-500/30",
    dot: "bg-blue-500",
  },
};
