"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

export function LogoutButton({ className }: { className?: string }) {
  const router = useRouter();

  const handleLogout = async () => {
    document.cookie = "demo-session=;path=/;max-age=0";
    document.cookie = "demo-role=;path=/;max-age=0";
    document.cookie = "demo-pending-role=;path=/;max-age=0";
    document.cookie = "demo-remember=;path=/;max-age=0";
    router.push("/login");
    router.refresh();
  };

  return (
    <button
      onClick={handleLogout}
      className={`text-muted-foreground hover:text-foreground transition-colors ${className ?? ""}`}
      aria-label="Sign out"
    >
      <LogOut className="h-4 w-4" />
    </button>
  );
}
