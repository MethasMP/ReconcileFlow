"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Plus, 
  CloudUpload, 
  History as HistoryIcon, 
  CreditCard, 
  Settings, 
  HelpCircle, 
  LogOut 
} from "lucide-react";
import { logout } from "@/app/auth/actions";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const pathname = usePathname();

  const navItems = [
    { label: "Upload", href: "/dashboard", icon: CloudUpload },
    { label: "History", href: "/dashboard/history", icon: HistoryIcon },
    { label: "Fees", href: "/dashboard/fees", icon: CreditCard },
    { label: "Settings", href: "/dashboard/settings", icon: Settings },
  ];

  return (
    <aside className="hidden lg:flex flex-col fixed left-0 top-0 h-screen w-64 bg-slate-50 border-r border-slate-200 z-50 p-4 gap-2">
      {/* Header */}
      <div className="mb-8 px-4 pt-4">
        <h2 className="text-xl font-bold text-indigo-600 mb-1">ReconcileFlow</h2>
        <p className="text-sm text-slate-500 font-medium">Stripe to QuickBooks</p>
      </div>

      {/* CTA */}
      <div className="px-4 mb-8">
        <Link href="/dashboard">
          <button className="w-full bg-indigo-600 text-white text-sm font-semibold py-2.5 px-4 rounded-lg hover:bg-indigo-700 transition-all shadow-sm flex items-center justify-center gap-2 group">
            <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform duration-200" />
            New Conversion
          </button>
        </Link>
      </div>

      {/* Navigation Tabs */}
      <nav className="flex-1 flex flex-col gap-1">
        {navItems.map((item) => (
          <Link 
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium transition-all",
              pathname === item.href 
                ? "bg-indigo-50 text-indigo-700 shadow-sm" 
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            )}
          >
            <item.icon className={cn("w-5 h-5", pathname === item.href ? "text-indigo-600" : "text-slate-400")} />
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>

      {/* Footer Tabs */}
      <div className="mt-auto flex flex-col gap-1 border-t border-slate-200 pt-4">
        <Link 
          href="#" 
          className="flex items-center gap-3 px-4 py-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 rounded-lg text-sm font-medium transition-all"
        >
          <HelpCircle className="w-5 h-5 text-slate-400" />
          <span>Help Center</span>
        </Link>
        <button 
          onClick={() => logout()}
          className="flex items-center gap-3 px-4 py-2 text-slate-500 hover:bg-red-50 hover:text-red-600 rounded-lg text-sm font-medium transition-all text-left w-full group"
        >
          <LogOut className="w-5 h-5 text-slate-400 group-hover:text-red-500" />
          <span>Log Out</span>
        </button>
      </div>
    </aside>
  );
}
