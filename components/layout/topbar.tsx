"use client";

import Link from "next/link";
import { Bell, Globe, Menu, Train } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RoleSwitcher } from "@/components/layout/role-switcher";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface TopbarProps {
  userName: string;
  userRole: string;
  onMenuClick: () => void;
}

export function Topbar({ userName, userRole, onMenuClick }: TopbarProps) {
  return (
    <header className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b border-border bg-background/95 backdrop-blur-sm px-4 sm:px-6">
      {/* Mobile menu button */}
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden"
        onClick={onMenuClick}
        aria-label="Toggle navigation"
      >
        <Menu className="h-5 w-5" />
      </Button>

      {/* Mobile brand */}
      <div className="flex items-center gap-2 lg:hidden">
        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary">
          <Train className="h-3.5 w-3.5 text-primary-foreground" />
        </div>
        <span className="text-sm font-bold">
          RAILWAY<span className="text-primary">RESCUE</span>
        </span>
      </div>

      <div className="flex-1" />

      {/* Role Switcher (Demo) */}
      <RoleSwitcher currentRole={userRole} />

      {/* Language selector */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" aria-label="Select language">
            <Globe className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>Language</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <span className="mr-2">🇬🇧</span> English
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span className="mr-2">🇩🇪</span> Deutsch
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Notifications */}
      <Button variant="ghost" size="icon" aria-label="Notifications" className="relative">
        <Bell className="h-4 w-4" />
        <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-primary" />
      </Button>

      {/* User avatar */}
      <Link
        href="/app/settings"
        className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-xs font-semibold text-muted-foreground hover:bg-muted/80 transition-colors"
      >
        {userName.split(" ").map((n) => n[0]).join("")}
      </Link>
    </header>
  );
}
