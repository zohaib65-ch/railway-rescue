// ============================================================
// RBAC Type Definitions — Railway Rescue Platform V1
// ============================================================

export enum Role {
  PUBLIC = "PUBLIC",
  UNVERIFIED = "UNVERIFIED",
  EVU_PUBLISHING = "EVU_PUBLISHING",
  EVU_BIDDING = "EVU_BIDDING",
  WTU_INSPECTOR = "WTU_INSPECTOR",
  ADMIN = "ADMIN",
}

export enum Permission {
  // Network & Map
  VIEW_NETWORK = "VIEW_NETWORK",
  VIEW_LOCAL_RADIUS = "VIEW_LOCAL_RADIUS",

  // Train Requests
  PUBLISH_TRAIN_REQUEST = "PUBLISH_TRAIN_REQUEST",
  CANCEL_OWN_REQUEST = "CANCEL_OWN_REQUEST",
  VIEW_OWN_REQUESTS = "VIEW_OWN_REQUESTS",

  // Bidding
  SUBMIT_TAKEOVER_BID = "SUBMIT_TAKEOVER_BID",
  VIEW_INCOMING_BIDS = "VIEW_INCOMING_BIDS",
  ACCEPT_BID = "ACCEPT_BID",
  REJECT_BID = "REJECT_BID",

  // Technical Services
  REQUEST_TECHNICAL_SERVICE = "REQUEST_TECHNICAL_SERVICE",
  SUBMIT_TECHNICAL_OFFER = "SUBMIT_TECHNICAL_OFFER",
  VIEW_SERVICE_REQUESTS = "VIEW_SERVICE_REQUESTS",

  // Sensitive Data
  VIEW_LOCKED_CUSTOMER_REFERENCE = "VIEW_LOCKED_CUSTOMER_REFERENCE",

  // Admin
  APPROVE_REGISTRATION = "APPROVE_REGISTRATION",
  REJECT_REGISTRATION = "REJECT_REGISTRATION",
  VIEW_AUDIT_LOG = "VIEW_AUDIT_LOG",
  VIEW_ARCHIVE = "VIEW_ARCHIVE",
  ADMIN_OVERRIDE = "ADMIN_OVERRIDE",
  VIEW_ALL_REGISTRATIONS = "VIEW_ALL_REGISTRATIONS",
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
  companyName?: string;
  evuCode?: string;
  avatarUrl?: string;
  isVerified: boolean;
}

export interface Session {
  user: User;
  expiresAt: Date;
  rememberSession: boolean;
}

export type AccountType = "EVU" | "WTU";
