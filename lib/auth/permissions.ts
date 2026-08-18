// ============================================================
// Permission Matrix & Helpers — Railway Rescue Platform V1
// ============================================================

import { Permission, Role, type User } from "./types";

/**
 * Role-to-Permission matrix.
 * The PDF's RBAC matrix is authoritative.
 */
const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  [Role.PUBLIC]: [],

  [Role.UNVERIFIED]: [],

  [Role.EVU_PUBLISHING]: [
    Permission.VIEW_NETWORK,
    Permission.PUBLISH_TRAIN_REQUEST,
    Permission.CANCEL_OWN_REQUEST,
    Permission.VIEW_OWN_REQUESTS,
    Permission.VIEW_INCOMING_BIDS,
    Permission.ACCEPT_BID,
    Permission.REJECT_BID,
    Permission.REQUEST_TECHNICAL_SERVICE,
  ],

  [Role.EVU_BIDDING]: [
    Permission.VIEW_NETWORK,
    Permission.PUBLISH_TRAIN_REQUEST,
    Permission.CANCEL_OWN_REQUEST,
    Permission.SUBMIT_TAKEOVER_BID,
    Permission.VIEW_OWN_REQUESTS,
    Permission.VIEW_INCOMING_BIDS,
    Permission.ACCEPT_BID,
    Permission.REJECT_BID,
    Permission.REQUEST_TECHNICAL_SERVICE,
  ],

  [Role.WTU_INSPECTOR]: [
    Permission.VIEW_LOCAL_RADIUS,
    Permission.SUBMIT_TECHNICAL_OFFER,
    Permission.VIEW_SERVICE_REQUESTS,
  ],

  [Role.ADMIN]: Object.values(Permission), // Admin has all permissions
};

/**
 * Check if a user has a specific permission
 */
export function hasPermission(user: User | null, permission: Permission): boolean {
  if (!user) return false;
  const permissions = ROLE_PERMISSIONS[user.role] ?? [];
  return permissions.includes(permission);
}

/**
 * Check if a user has a specific role
 */
export function hasRole(user: User | null, ...roles: Role[]): boolean {
  if (!user) return false;
  return roles.includes(user.role);
}

/**
 * Check if a user can perform an action (alias for hasPermission)
 */
export function can(user: User | null, permission: Permission): boolean {
  return hasPermission(user, permission);
}

/**
 * Check if a user is authenticated (has any non-public role)
 */
export function isAuthenticated(user: User | null): boolean {
  if (!user) return false;
  return user.role !== Role.PUBLIC;
}

/**
 * Check if user is an admin
 */
export function isAdmin(user: User | null): boolean {
  return hasRole(user, Role.ADMIN);
}

/**
 * Check if user is a verified EVU (publishing or bidding)
 */
export function isEVU(user: User | null): boolean {
  return hasRole(user, Role.EVU_PUBLISHING, Role.EVU_BIDDING);
}

/**
 * Check if user is a WTU inspector
 */
export function isWTU(user: User | null): boolean {
  return hasRole(user, Role.WTU_INSPECTOR);
}

/**
 * Get permissions for a role
 */
export function getPermissionsForRole(role: Role): Permission[] {
  return ROLE_PERMISSIONS[role] ?? [];
}
