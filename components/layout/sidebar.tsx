"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Map,
  Train,
  FilePlus,
  Wrench,
  UserCheck,
  FileSearch,
  ScrollText,
  Archive,
  Shield,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Role } from "@/lib/auth/types";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { LogoutButton } from "@/components/auth/logout-button";

interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  roles?: Role[];
}

const platformNav: NavItem[] = [
  { label: "Dashboard", href: "/app/dashboard", icon: LayoutDashboard },
  { label: "Network Map", href: "/app/dashboard", icon: Map, roles: [Role.EVU_PUBLISHING, Role.EVU_BIDDING, Role.ADMIN] },
  { label: "Stranded Trains", href: "/app/trains", icon: Train },
  { label: "Publish Request", href: "/app/trains/new", icon: FilePlus, roles: [Role.EVU_PUBLISHING, Role.ADMIN] },
  { label: "Technical Services", href: "/app/technical-services", icon: Wrench, roles: [Role.EVU_PUBLISHING, Role.WTU_INSPECTOR, Role.ADMIN] },
];

const adminNav: NavItem[] = [
  { label: "Registrations", href: "/admin/registrations", icon: UserCheck, roles: [Role.ADMIN] },
  { label: "Customer References", href: "/admin/customer-references", icon: FileSearch, roles: [Role.ADMIN] },
  { label: "Audit Log", href: "/admin/audit-log", icon: ScrollText, roles: [Role.ADMIN] },
  { label: "Archive", href: "/admin/archive", icon: Archive, roles: [Role.ADMIN] },
];

interface SidebarProps {
  userRole: Role;
  userName: string;
  companyName?: string;
}

export function Sidebar({ userRole, userName, companyName }: SidebarProps) {
  const pathname = usePathname();

  const filterByRole = (items: NavItem[]) =>
    items.filter((item) => !item.roles || item.roles.includes(userRole));

  const visiblePlatformNav = filterByRole(platformNav);
  const visibleAdminNav = filterByRole(adminNav);

  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:border-r lg:border-border bg-card/50">
      {/* Brand */}
      <div className="flex h-16 items-center gap-2 px-6 border-b border-border">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
          <Train className="h-4 w-4 text-primary-foreground" />
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-bold tracking-tight">
            RAILWAY<span className="text-primary">RESCUE</span>
          </span>
          <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">
            Platform V1
          </span>
        </div>
      </div>

      <ScrollArea className="flex-1 py-4">
        <nav className="px-3 space-y-1">
          <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Operations
          </p>
          {visiblePlatformNav.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href + item.label}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}

          {visibleAdminNav.length > 0 && (
            <>
              <Separator className="my-4" />
              <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <Shield className="inline h-3 w-3 mr-1" />
                Administration
              </p>
              {visibleAdminNav.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                );
              })}
            </>
          )}
        </nav>
      </ScrollArea>

      {/* User info footer */}
      <div className="border-t border-border p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-sm font-semibold text-muted-foreground">
            {userName.split(" ").map((n) => n[0]).join("")}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground truncate">{userName}</p>
            <p className="text-xs text-muted-foreground truncate">{companyName}</p>
          </div>
          <LogoutButton />
        </div>
      </div>
    </aside>
  );
}
