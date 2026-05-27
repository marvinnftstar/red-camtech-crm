"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  BarChart3,
  Building2,
  CalendarDays,
  CheckSquare,
  FileText,
  Handshake,
  LayoutDashboard,
  ListChecks,
  Settings,
  Upload,
  Users
} from "lucide-react";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/project-leads", label: "Project Leads", icon: ListChecks },
  { href: "/contacts", label: "Contacts", icon: Users },
  { href: "/companies", label: "Companies", icon: Building2 },
  { href: "/deals", label: "Deals", icon: Handshake },
  { href: "/proposals", label: "Proposals", icon: FileText },
  { href: "/tasks", label: "Tasks", icon: CheckSquare },
  { href: "/calendar", label: "Calendar", icon: CalendarDays },
  { href: "/import", label: "Import", icon: Upload },
  { href: "/reports", label: "Reports", icon: BarChart3 },
  { href: "/activity", label: "Activity Logs", icon: Activity },
  { href: "/settings", label: "Settings", icon: Settings }
];

export function AppSidebar({ email }: { email?: string }) {
  const pathname = usePathname();
  const supabase = createClient();

  return (
    <aside className="flex min-h-screen flex-col border-r bg-slate-950 text-white max-[900px]:min-h-0">
      <div className="flex items-center gap-3 border-b border-white/10 p-4">
        <Image src="/Redcamtech Logo.png" alt="Red Camtech logo" width={44} height={44} className="rounded-md bg-white object-contain p-1" />
        <div>
          <p className="text-sm font-semibold">Red Camtech</p>
          <p className="text-xs text-slate-300">CRM Platform</p>
        </div>
      </div>
      <nav className="grid gap-1 p-3 max-[900px]:grid-cols-2">
        {navItems.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm text-slate-300 hover:bg-white/10 hover:text-white",
                active && "bg-blue-600 text-white"
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto border-t border-white/10 p-4">
        <p className="truncate text-xs text-slate-300">{email}</p>
        <Button
          variant="secondary"
          className="mt-3 w-full bg-white text-slate-900 hover:bg-slate-200"
          onClick={async () => {
            await supabase.auth.signOut();
            window.location.href = "/login";
          }}
        >
          Logout
        </Button>
      </div>
    </aside>
  );
}
