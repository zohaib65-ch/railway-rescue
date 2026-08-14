import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/session";
import { can } from "@/lib/auth/permissions";
import { Permission, type User } from "@/lib/auth/types";

export async function requireUser(): Promise<User> {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }
  return user;
}

export async function requirePermission(permission: Permission): Promise<User> {
  const user = await requireUser();
  if (!can(user, permission)) {
    redirect("/app/dashboard");
  }
  return user;
}

export async function requireAnyPermission(permissions: Permission[]): Promise<User> {
  const user = await requireUser();
  const isAuthorized = permissions.some((permission) => can(user, permission));
  if (!isAuthorized) {
    redirect("/app/dashboard");
  }
  return user;
}
