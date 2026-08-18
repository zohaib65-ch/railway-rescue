"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import {
  LayoutDashboard,
  Map,
  Train,
  FilePlus,
  Wrench,
  Settings,
  UserCheck,
  FileSearch,
  ScrollText,
  Archive,
  Shield,
  type LucideIcon,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { Role } from "@/lib/auth/types";
import { LogoutButton } from "@/components/auth/logout-button";
import { useTranslation } from "@/components/i18n/locale-provider";

interface NavItem {
  labelKey: string;
  href: string;
  icon: LucideIcon;
  roles?: Role[];
}

const platformNav: NavItem[] = [
  { labelKey: "nav.dashboard", href: "/app/dashboard", icon: LayoutDashboard },
  { labelKey: "nav.network", href: "/app/dashboard?view=network", icon: Map, roles: [Role.EVU_PUBLISHING, Role.EVU_BIDDING, Role.ADMIN] },
  { labelKey: "nav.trains", href: "/app/trains", icon: Train, roles: [Role.EVU_PUBLISHING, Role.EVU_BIDDING, Role.ADMIN] },
  { labelKey: "nav.publish", href: "/app/trains/new", icon: FilePlus, roles: [Role.EVU_PUBLISHING, Role.EVU_BIDDING, Role.ADMIN] },
  { labelKey: "nav.technical", href: "/app/technical-services", icon: Wrench, roles: [Role.EVU_PUBLISHING, Role.EVU_BIDDING, Role.WTU_INSPECTOR, Role.ADMIN] },
  { labelKey: "nav.settings", href: "/app/settings", icon: Settings },
];

const adminNav: NavItem[] = [
  { labelKey: "nav.registrations", href: "/admin/registrations", icon: UserCheck, roles: [Role.ADMIN] },
  { labelKey: "nav.references", href: "/admin/customer-references", icon: FileSearch, roles: [Role.ADMIN] },
  { labelKey: "nav.audit", href: "/admin/audit-log", icon: ScrollText, roles: [Role.ADMIN] },
  { labelKey: "nav.archive", href: "/admin/archive", icon: Archive, roles: [Role.ADMIN] },
];

interface MobileNavProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  userRole: Role;
  userName: string;
  companyName?: string;
}

export function MobileNav({ open, onOpenChange, userRole, userName, companyName }: MobileNavProps) {
  const { tr } = useTranslation();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const filterByRole = (items: NavItem[]) =>
    items.filter((item) => !item.roles || item.roles.includes(userRole));

  const visiblePlatformNav = filterByRole(platformNav);
  const visibleAdminNav = filterByRole(adminNav);

  const isNavActive = (href: string) => {
    const currentPath = pathname || "";
    const currentView = searchParams.get("view");

    try {
      const target = new URL(href, "http://localhost");
      const targetPath = target.pathname;
      const targetView = target.searchParams.get("view");
      const allItems = [...visiblePlatformNav, ...visibleAdminNav]
        .map((item) => new URL(item.href, "http://localhost"))
        .filter((item) => {
          const itemPath = item.pathname;
          return currentPath === itemPath || currentPath.startsWith(`${itemPath}/`);
        });

      const longestMatchLength = Math.max(
        0,
        ...allItems.map((item) => item.pathname.length)
      );

      if (target.pathname === "/app/dashboard") {
        if (targetView === "network") {
          return currentPath === "/app/dashboard" && currentView === "network";
        }

        return currentPath === "/app/dashboard" && currentView !== "network" && target.pathname.length === longestMatchLength;
      }

      if (currentPath === targetPath) {
        return true;
      }

      if (currentPath.startsWith(`${targetPath}/`)) {
        return targetPath.length === longestMatchLength;
      }

      return false;
    } catch {
      return currentPath === href || currentPath.startsWith(`${href}/`);
    }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="left" className="w-72 p-0">
        <SheetHeader className="px-6 py-4 border-b border-border">
          <SheetTitle className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Train className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-sm font-bold">
              RAILWAY<span className="text-primary">RESCUE</span>
            </span>
          </SheetTitle>
        </SheetHeader>

        <ScrollArea className="flex-1 h-[calc(100vh-8rem)]">
          <nav className="px-3 py-4 space-y-1">
            <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              {tr("nav.operations")}
            </p>
            {visiblePlatformNav.map((item) => {
              const isActive = isNavActive(item.href);
              return (
                <Link
                  key={item.href + item.labelKey}
                  href={item.href}
                  onClick={() => onOpenChange(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  {tr(item.labelKey)}
                </Link>
              );
            })}

            {visibleAdminNav.length > 0 && (
              <>
                <Separator className="my-4" />
                <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  <Shield className="inline h-3 w-3 mr-1" />
                  {tr("nav.administration")}
                </p>
                {visibleAdminNav.map((item) => {
                  const isActive = isNavActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => onOpenChange(false)}
                      className={cn(
                        "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-primary/10 text-primary"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      )}
                    >
                      <item.icon className="h-4 w-4" />
                      {tr(item.labelKey)}
                    </Link>
                  );
                })}
              </>
            )}
          </nav>
        </ScrollArea>

        {/* User info */}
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
      </SheetContent>
    </Sheet>
  );
}
