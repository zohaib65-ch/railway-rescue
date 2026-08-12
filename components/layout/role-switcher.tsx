"use client";

import { useRouter } from "next/navigation";
import { Building2, Wrench, Shield, User, UserX, Gavel } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const ROLES = [
  { key: "admin", label: "Admin", icon: Shield, description: "morail GmbH — Maria Fischer", color: "text-primary" },
  { key: "evu-publishing", label: "EVU Publisher", icon: Building2, description: "Deutsche Bahn AG — Hans Müller", color: "text-emerald-400" },
  { key: "evu-bidding", label: "EVU Bidder", icon: Gavel, description: "FlixTrain GmbH — Anna Schmidt", color: "text-orange-400" },
  { key: "wtu-inspector", label: "WTU Inspector", icon: Wrench, description: "TÜV Rail Services — Klaus Weber", color: "text-blue-400" },
  { key: "unverified", label: "Unverified", icon: UserX, description: "RailCorp GmbH — Thomas Becker", color: "text-gray-400" },
];

interface RoleSwitcherProps {
  currentRole: string;
}

export function RoleSwitcher({ currentRole }: RoleSwitcherProps) {
  const router = useRouter();

  const switchRole = (roleKey: string) => {
    // Set cookie and refresh
    // eslint-disable-next-line react-hooks/immutability
    document.cookie = `demo-role=${roleKey};path=/;max-age=86400`;
    router.refresh();
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="hidden sm:flex gap-1.5 text-xs h-8 border-dashed border-primary/30">
          <User className="h-3.5 w-3.5" />
          <span className="font-mono">{currentRole.replace("_", " ")}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel className="flex items-center gap-1.5 text-xs">
          <Shield className="h-3 w-3" /> Demo Role Switcher
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {ROLES.map((role) => {
          const Icon = role.icon;
          const isActive = currentRole === role.key || 
            currentRole === role.label.toUpperCase().replace(" ", "_") ||
            currentRole.replace("_", " ").toLowerCase() === role.label.toLowerCase();
          return (
            <DropdownMenuItem
              key={role.key}
              onClick={() => switchRole(role.key)}
              className={isActive ? "bg-primary/10" : ""}
            >
              <Icon className={`h-4 w-4 mr-2 ${role.color}`} />
              <div className="flex-1">
                <p className="text-sm font-medium">{role.label}</p>
                <p className="text-xs text-muted-foreground">{role.description}</p>
              </div>
              {isActive && (
                <Badge variant="outline" className="text-[10px] ml-2">Active</Badge>
              )}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
