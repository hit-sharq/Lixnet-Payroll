"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Bell, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useNavItems, UserRole } from "@/hooks/use-nav-items";

interface TopNavProps {
  userRole?: UserRole;
}

export function TopNav({ userRole: serverRole }: TopNavProps) {
  const pathname = usePathname();
  const [userRole, setUserRole] = useState<UserRole | undefined>(serverRole);

  useEffect(() => {
    if (serverRole) {
      setUserRole(serverRole);
      return;
    }
    fetch("/api/profile")
      .then((r) => r.json())
      .then((d) => {
        if (d.success) setUserRole(d.data.role as UserRole);
      })
      .catch(() => {});
  }, [serverRole]);

  const navItems = useNavItems(userRole);
  const current = navItems.find((item) => pathname === item.href || pathname.startsWith(item.href + "/"));

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6">
      <div className="flex items-center gap-3">
        <h1 className="text-lg font-semibold text-slate-900">
          {current?.label ?? "Dashboard"}
        </h1>
      </div>
      <div className="flex items-center gap-4">
        <button className="relative text-slate-500 hover:text-slate-700">
          <Bell className="w-5 h-5" />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-sm font-semibold">
            {userRole?.[0] ?? "U"}
          </div>
          <span className="text-sm font-medium text-slate-700 hidden sm:inline">
            {userRole?.replace("_", " ") ?? "User"}
          </span>
          <ChevronDown className="w-4 h-4 text-slate-400" />
        </div>
      </div>
    </header>
  );
}