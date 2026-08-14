// UI-only demo session. Replace with a server-authenticated session before production.
import { cookies } from "next/headers";
import { Role, type Session, type User } from "./types";

export const DEMO_USERS: Record<string, User> = {
  "evu-publishing": { id: "usr-001", email: "dispatch@deutschebahn.de", name: "Hans Müller", role: Role.EVU_PUBLISHING, companyName: "Deutsche Bahn AG", evuCode: "DB", isVerified: true },
  "evu-bidding": { id: "usr-002", email: "ops@flixtrain.de", name: "Anna Schmidt", role: Role.EVU_BIDDING, companyName: "FlixTrain GmbH", evuCode: "FLX", isVerified: true },
  "wtu-inspector": { id: "usr-003", email: "inspektor@tuev-rail.de", name: "Klaus Weber", role: Role.WTU_INSPECTOR, companyName: "TÜV Rail Services", isVerified: true },
  admin: { id: "usr-004", email: "admin@morail.de", name: "Maria Fischer", role: Role.ADMIN, companyName: "morail GmbH", isVerified: true },
  unverified: { id: "usr-005", email: "new@railcorp.de", name: "Thomas Becker", role: Role.UNVERIFIED, companyName: "RailCorp GmbH", evuCode: "RC", isVerified: false },
};

export async function getSession(): Promise<Session | null> {
  const cookieStore = await cookies();
  if (cookieStore.get("demo-session")?.value !== "active") return null;
  const userKey = cookieStore.get("demo-role")?.value;
  if (!userKey || !DEMO_USERS[userKey]) return null;
  return { user: DEMO_USERS[userKey], expiresAt: new Date(Date.now() + 8 * 60 * 60 * 1000), rememberSession: true };
}

export async function getCurrentUser(): Promise<User | null> { return (await getSession())?.user ?? null; }
