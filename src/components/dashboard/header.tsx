"use client";

import { Button } from "@/components/ui/button";
import { Zap, LogOut } from "lucide-react";
import { logout } from "@/app/auth/actions";
import { FileUploader } from "./file-uploader";

interface DashboardHeaderProps {
  userEmail: string | null;
}

export function DashboardHeader({ userEmail }: DashboardHeaderProps) {
  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
      <div className="animate-in fade-in slide-in-from-left-4 duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]">
        <div className="flex items-center gap-2.5 text-primary font-bold text-xl mb-3 tracking-tighter">
          <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/40">
            <Zap className="w-4 h-4 fill-white text-white" />
          </div>
          <span className="text-text-primary">Reconcile<span className="text-primary">Flow</span></span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-text-primary">Dashboard</h1>
        <p className="text-text-secondary mt-1.5 flex items-center gap-2 text-sm font-medium">
          Workspace for <span className="px-2 py-0.5 rounded-md bg-primary/5 border border-primary/10 text-primary">{userEmail}</span>
        </p>
      </div>
      <div className="flex items-center gap-4 w-full md:w-auto animate-in fade-in slide-in-from-right-4 duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]">
        <Button 
          variant="outline" 
          className="h-12 px-6 text-[11px] uppercase tracking-[0.2em] font-bold text-text-secondary gap-3 border-border bg-white hover:bg-slate-50 rounded-full transition-all"
          onClick={() => logout()}
        >
          <LogOut className="w-3.5 h-3.5" />
          Sign Out
        </Button>
        <div className="flex-1 md:flex-none">
          <FileUploader />
        </div>
      </div>
    </div>
  );
}
