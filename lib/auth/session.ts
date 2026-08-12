// ============================================================
// Mock Session Management — Railway Rescue Platform V1
// ============================================================
// NOTE: This is a mock implementation. In production, this would
// integrate with a real authentication provider (e.g., NextAuth,
// Auth.js, or a custom JWT/session system).

import { cookies } from "next/headers";
import { Role, type Session, type User } from "./types";

/**
 * Demo users for development/testing.
 * Each represents a different role in the platform.
 */
export const DEMO_USERS: Record<string, User> = {
  "evu-publishing": {
    id: "usr-001",
    email: "dispatch@deutschebahn.de",
    name: "Hans Müller",
    role: Role.EVU_PUBLISHING,
    companyName: "Deutsche Bahn AG",
    evuCode: "DB",
    isVerified: true,
  },
  "evu-bidding": {
    id: "usr-002",
    email: "ops@flixtrain.de",
    name: "Anna Schmidt",
    role: Role.EVU_BIDDING,
    companyName: "FlixTrain GmbH",
    evuCode: "FLX",
    isVerified: true,
  },
  "wtu-inspector": {
    id: "usr-003",
    email: "inspektor@tuev-rail.de",
    name: "Klaus Weber",
    role: Role.WTU_INSPECTOR,
    companyName: "TÜV Rail Services",
    isVerified: true,
  },
  admin: {
    id: "usr-004",
    email: "admin@morail.de",
    name: "Maria Fischer",
    role: Role.ADMIN,
    companyName: "morail GmbH",
    isVerified: true,
  },
  unverified: {
    id: "usr-005",
    email: "new@railcorp.de",
    name: "Thomas Becker",
    role: Role.UNVERIFIED,
    companyName: "RailCorp GmbH",
    evuCode: "RC",
    isVerified: false,
  },
};

/**
 * Get the current session (mock implementation).
 * 
 * Returns null (unauthenticated) unless the "demo-session" cookie is set.
 * The login page sets this cookie to simulate authentication.
 */
export async function getSession(): Promise<Session | null> {
  const cookieStore = await cookies();
  
  // Check if user is "logged in" (has a session cookie)
  const sessionCookie = cookieStore.get("demo-session")?.value;
  if (!sessionCookie) {
    return null; // Not logged in — redirect to /login
  }

  // Determine which role to use
  const roleCookie = cookieStore.get("demo-role")?.value;
  const activeUserKey = roleCookie && DEMO_USERS[roleCookie] ? roleCookie : "admin";

  const user = DEMO_USERS[activeUserKey];
  if (!user) return null;

  return {
    user,
    expiresAt: new Date(Date.now() + 8 * 60 * 60 * 1000), // 8 hours
    rememberSession: true,
  };
}

/**
 * Get the current user from the session
 */
export async function getCurrentUser(): Promise<User | null> {
  const session = await getSession();
  return session?.user ?? null;
}
