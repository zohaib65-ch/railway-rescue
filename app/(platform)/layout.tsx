import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/session";
import { PlatformShell } from "@/components/layout/platform-shell";

export default async function PlatformLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <PlatformShell
      userName={user.name}
      userRole={user.role}
      companyName={user.companyName}
    >
      {children}
    </PlatformShell>
  );
}
