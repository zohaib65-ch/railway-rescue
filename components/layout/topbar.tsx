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
    <header className="sticky top-0 z-40 flex h-[72px] items-center gap-3 border-b border-slate-700/80 bg-[#0d1727] px-4 text-slate-100 shadow-[0_1px_0_rgba(148,163,184,0.08)] sm:px-5">
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden h-9 w-9 rounded-md text-slate-200 hover:bg-slate-800"
        onClick={onMenuClick}
        aria-label="Toggle navigation"
      >
        <Menu className="h-5 w-5" />
      </Button>

      <div className="hidden items-center gap-2 lg:flex">
        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[#c62828]">
          <Train className="h-4 w-4 text-white" />
        </div>
        <div className="text-sm font-black uppercase tracking-[0.08em] text-white">
          Rescue Platform <span className="text-[#ff5a5a]">V1</span>
        </div>
      </div>

      <div className="flex flex-1 items-center justify-end gap-3">
        <div className="hidden items-center gap-3 md:flex">
          <div className="flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-2 text-sm text-slate-200">
            <span className="text-[11px] uppercase tracking-[0.12em] text-slate-400">Datum</span>
            <div className="flex items-center gap-2 font-medium text-slate-100">
              <span className="inline-flex h-4 w-4 items-center justify-center rounded-sm bg-slate-700 text-[10px]">📅</span>
              <span>Di, 13.05.2026</span>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-2 text-sm text-slate-200">
            <span className="text-[11px] uppercase tracking-[0.12em] text-slate-400">Regionalbereich</span>
            <span className="font-medium text-slate-100">Alle Regionen</span>
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-2 text-sm text-slate-200">
            <span className="text-[11px] uppercase tracking-[0.12em] text-slate-400">Anforderung</span>
            <span className="font-medium text-slate-100">Alle</span>
          </div>
        </div>

        <div className="ml-auto flex items-center gap-3 md:ml-0">
          <RoleSwitcher currentRole={userRole} />

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Select language" className="h-9 w-9 rounded-full text-slate-200 hover:bg-slate-800">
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

          <Button variant="ghost" size="icon" aria-label="Notifications" className="relative h-9 w-9 rounded-full text-slate-200 hover:bg-slate-800">
            <Bell className="h-4 w-4" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#f5b700] ring-2 ring-[#0d1727]" />
          </Button>

          <div className="flex items-center gap-3 rounded-full border border-slate-700 bg-slate-800/80 px-2 py-1.5">
            <Link
              href="/app/settings"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-700 text-xs font-semibold text-slate-100 transition-colors hover:bg-slate-600"
            >
              {userName.split(" ").map((n) => n[0]).join("")}
            </Link>
            <div className="hidden min-w-0 pr-1 text-left md:block">
              <div className="truncate text-sm font-medium text-white">Demo EVU GmbH</div>
              <div className="truncate text-[10px] uppercase tracking-[0.12em] text-slate-400">{userRole}</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
