"use client";

import { useState } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { MobileNav } from "@/components/layout/mobile-nav";
import { PlatformFiltersProvider } from "@/components/layout/platform-filters-provider";
import { Role } from "@/lib/auth/types";

interface PlatformShellProps {
  children: React.ReactNode;
  userName: string;
  userRole: Role;
  companyName?: string;
}

export function PlatformShell({ children, userName, userRole, companyName }: PlatformShellProps) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <PlatformFiltersProvider>
      <div className="flex h-screen flex-col overflow-hidden bg-[#eef1f4] text-slate-900">
        {/* Full-Width 100% Topbar across the entire screen */}
        <Topbar
          userName={userName}
          userRole={userRole}
          onMenuClick={() => setMobileNavOpen(true)}
        />

        {/* Content Area Below Topbar: Sidebar (Left) + Main Workspace (Right) */}
        <div className="flex flex-1 overflow-hidden">
          <Sidebar userRole={userRole} userName={userName} companyName={companyName} />
          <MobileNav
            open={mobileNavOpen}
            onOpenChange={setMobileNavOpen}
            userRole={userRole}
            userName={userName}
            companyName={companyName}
          />
          <main className="flex-1 overflow-y-auto bg-[#eef1f4] p-0">
            {children}
          </main>
        </div>
      </div>
    </PlatformFiltersProvider>
  );
}
