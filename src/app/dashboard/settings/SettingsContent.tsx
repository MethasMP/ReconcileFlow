"use client";

import { useState } from "react";
import { 
  User, 
  Key, 
  CreditCard, 
  Shield, 
  Check, 
  RefreshCw, 
  ExternalLink,
  ChevronRight,
  Database,
  Sparkles,
  Lock,
  Mail,
  Zap
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SettingsContentProps {
  user: {
    id: string;
    email: string;
    name: string | null;
    plan: string;
    status: string;
    conversionsLimit: number;
    conversionsUsed: number;
    stripeCustomerId: string | null;
  };
}

export function SettingsContent({ user }: SettingsContentProps) {
  const [activeTab, setActiveTab] = useState<"profile" | "api" | "billing" | "security">("profile");

  const tabs = [
    { id: "profile", label: "Account Profile", icon: User },
    { id: "api", label: "API & Integrations", icon: Key },
    { id: "billing", label: "Billing & Plan", icon: CreditCard },
    { id: "security", label: "Security", icon: Shield },
  ] as const;

  return (
    <div className="max-w-[1200px] mx-auto w-full p-6 md:p-10 animate-in fade-in duration-700">
      <div className="flex flex-col lg:flex-row gap-12">
        
        {/* Sidebar Navigation */}
        <aside className="lg:w-72 space-y-8">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-slate-900 mb-2">Settings</h1>
            <p className="text-slate-500 text-sm font-medium">Manage your financial control center.</p>
          </div>

          <nav className="space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl text-sm font-bold transition-all duration-300",
                    activeTab === tab.id 
                      ? "bg-slate-900 text-white shadow-xl shadow-slate-900/10 translate-x-1" 
                      : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                  )}
                >
                  <Icon className={cn("w-5 h-5", activeTab === tab.id ? "text-indigo-400" : "text-slate-400")} />
                  {tab.label}
                  {activeTab === tab.id && <ChevronRight className="w-4 h-4 ml-auto text-indigo-400 animate-in slide-in-from-left-2" />}
                </button>
              );
            })}
          </nav>

          {/* Mini Status HUD */}
          <div className="bg-slate-50 rounded-3xl p-6 border border-slate-200/60 hidden lg:block">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">System Status</span>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-[11px] font-bold">
                <span className="text-slate-500">API Latency</span>
                <span className="text-slate-900">24ms</span>
              </div>
              <div className="flex justify-between items-center text-[11px] font-bold">
                <span className="text-slate-500">Node Cluster</span>
                <span className="text-slate-900">RF-OS-102</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 space-y-10">
          
          {/* Section: Profile */}
          {activeTab === "profile" && (
            <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
              <section className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm p-10 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full -mr-32 -mt-32 blur-3xl opacity-50 group-hover:opacity-100 transition-opacity" />
                
                <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3">
                  <User className="w-6 h-6 text-indigo-600" />
                  Personal Information
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Full Name</label>
                    <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-2xl p-4 focus-within:ring-2 ring-indigo-500/20 transition-all">
                      <User className="w-5 h-5 text-slate-400" />
                      <input 
                        type="text" 
                        defaultValue={user.name || ""} 
                        className="bg-transparent border-none focus:outline-none w-full font-bold text-slate-900"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Email Address</label>
                    <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-2xl p-4 opacity-70">
                      <Mail className="w-5 h-5 text-slate-400" />
                      <input 
                        type="email" 
                        value={user.email} 
                        disabled
                        className="bg-transparent border-none focus:outline-none w-full font-bold text-slate-900 cursor-not-allowed"
                      />
                      <Lock className="w-4 h-4 text-slate-300" />
                    </div>
                  </div>
                </div>

                <div className="mt-10 pt-8 border-t border-slate-100 flex justify-end">
                  <button className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-black text-sm hover:bg-slate-800 transition-all active:scale-95 shadow-xl shadow-slate-900/10">
                    Save Changes
                  </button>
                </div>
              </section>

              <section className="bg-indigo-600 rounded-[2.5rem] p-10 text-white flex flex-col md:flex-row items-center gap-10 overflow-hidden relative">
                <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-48 -mt-48 blur-3xl" />
                <div className="bg-white/20 p-5 rounded-3xl backdrop-blur-xl border border-white/20">
                  <Sparkles className="w-12 h-12 text-white" />
                </div>
                <div className="flex-1 space-y-4 relative z-10 text-center md:text-left">
                  <h4 className="text-2xl font-black tracking-tight">Public Beta Program</h4>
                  <p className="text-indigo-100 font-medium leading-relaxed max-w-xl text-lg">
                    As a beta tester, you have early access to all features. Your feedback helps us shape the future of financial reconciliation.
                  </p>
                </div>
                <button className="bg-white text-indigo-600 px-8 py-4 rounded-2xl font-black text-sm hover:bg-indigo-50 transition-all relative z-10 whitespace-nowrap shadow-2xl shadow-indigo-900/20">
                  Share Feedback
                </button>
              </section>
            </div>
          )}

          {/* Section: API */}
          {activeTab === "api" && (
            <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Stripe HUD */}
                <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm p-10 group hover:border-indigo-200 transition-all">
                  <div className="flex items-center justify-between mb-10">
                    <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center group-hover:bg-indigo-100 transition-colors">
                      <Zap className="w-7 h-7 text-indigo-600" />
                    </div>
                    <div className="bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-emerald-100">
                      Connected
                    </div>
                  </div>
                  <h4 className="text-2xl font-black text-slate-900 mb-2">Stripe</h4>
                  <p className="text-slate-500 text-sm font-medium mb-8">Used to fetch transaction and fee data.</p>
                  
                  <div className="space-y-4 mb-10">
                    <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                      <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">API Key (Read Only)</div>
                      <div className="font-mono text-xs font-bold text-slate-600 flex justify-between items-center">
                        <span>rk_live_••••••••••••••••••••3a7b</span>
                        <RefreshCw className="w-4 h-4 text-slate-300 hover:text-indigo-600 cursor-pointer transition-colors" />
                      </div>
                    </div>
                  </div>

                  <button className="w-full py-4 border-2 border-slate-200 rounded-2xl text-sm font-black text-slate-900 hover:bg-slate-50 transition-all">
                    Disconnect Integration
                  </button>
                </div>

                {/* QuickBooks HUD */}
                <div className="bg-slate-50 rounded-[2.5rem] border border-slate-200 border-dashed p-10 flex flex-col items-center justify-center text-center group hover:bg-white hover:border-solid hover:border-indigo-200 transition-all">
                  <div className="w-14 h-14 bg-slate-200/50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-50 transition-colors">
                    <Database className="w-7 h-7 text-slate-400 group-hover:text-indigo-600" />
                  </div>
                  <h4 className="text-2xl font-black text-slate-400 group-hover:text-slate-900 transition-colors mb-2">QuickBooks</h4>
                  <p className="text-slate-400 text-sm font-medium mb-10 group-hover:text-slate-500 transition-colors">Connect to auto-sync reconciled files.</p>
                  
                  <button className="bg-white border-2 border-slate-200 text-slate-900 px-8 py-4 rounded-2xl font-black text-sm hover:border-indigo-600 hover:text-indigo-600 transition-all flex items-center gap-2 shadow-sm">
                    Connect Now
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>

              </div>

              {/* Data Safety Notice */}
              <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white overflow-hidden relative group">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(99,102,241,0.15),transparent)] opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
                  <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-xl">
                    <Shield className="w-8 h-8 text-indigo-400" />
                  </div>
                  <div className="flex-1 space-y-2">
                    <h5 className="text-lg font-black tracking-tight">Zero-Knowledge API Storage</h5>
                    <p className="text-slate-400 text-sm leading-relaxed max-w-2xl font-medium">
                      Your API keys are encrypted at rest with AES-256 and stored separately from your user profile. We never store raw secret keys after initial connection.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Section: Billing */}
          {activeTab === "billing" && (
            <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
              <section className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm p-10">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                  <div className="space-y-1">
                    <h3 className="text-2xl font-black text-slate-900">Your Current Plan</h3>
                    <p className="text-slate-500 text-sm font-medium">Manage your subscription and usage limits.</p>
                  </div>
                  <div className="bg-indigo-600 text-white px-6 py-3 rounded-2xl text-sm font-black shadow-xl shadow-indigo-600/20">
                    {user.plan} PLAN
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                  <div className="bg-slate-50 rounded-3xl p-6 border border-slate-100">
                    <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Monthly Usage</div>
                    <div className="text-3xl font-black text-slate-900 mb-1">{user.conversionsUsed} / {user.conversionsLimit}</div>
                    <div className="text-xs font-bold text-slate-400">Conversions used</div>
                    <div className="mt-4 w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-indigo-600 rounded-full" 
                        style={{ width: `${(user.conversionsUsed / user.conversionsLimit) * 100}%` }} 
                      />
                    </div>
                  </div>
                  
                  <div className="bg-slate-50 rounded-3xl p-6 border border-slate-100">
                    <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Next Reset</div>
                    <div className="text-3xl font-black text-slate-900 mb-1">24 Days</div>
                    <div className="text-xs font-bold text-slate-400">June 1, 2026</div>
                  </div>

                  <div className="bg-slate-50 rounded-3xl p-6 border border-slate-100">
                    <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Billing Cycle</div>
                    <div className="text-3xl font-black text-slate-900 mb-1">Monthly</div>
                    <div className="text-xs font-bold text-slate-400">Status: {user.status}</div>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row gap-4">
                  <button className="flex-1 bg-slate-900 text-white py-4 rounded-2xl font-black text-sm hover:bg-slate-800 transition-all">
                    Upgrade to Starter ($19/mo)
                  </button>
                  <button className="flex-1 border-2 border-slate-200 text-slate-900 py-4 rounded-2xl font-black text-sm hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                    Manage Stripe Billing
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </section>

              {/* Security Badge */}
              <div className="flex items-center justify-center gap-8 py-6 opacity-30 grayscale pointer-events-none">
                <img src="https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg" alt="Stripe" className="h-6" />
                <div className="w-px h-8 bg-slate-300" />
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  <span className="font-black text-sm tracking-tighter">PCI-DSS COMPLIANT</span>
                </div>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
