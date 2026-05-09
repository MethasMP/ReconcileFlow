"use client";

import { useState, useEffect } from "react";
import { login, signup, signInWithGoogle } from "@/app/auth/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, ArrowRight, Mail, Lock, Shield, CheckCircle2, Zap, User, Building2 } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [mounted, setMount] = useState(false);

  useEffect(() => {
    setMount(true);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    const formData = new FormData(e.currentTarget);

    if (mode === "signup") {
      const password = formData.get("password") as string;
      const confirmPassword = formData.get("confirmPassword") as string;
      if (password !== confirmPassword) {
        toast.error("Passwords do not match");
        setIsLoading(false);
        return;
      }
    }

    try {
      if (mode === "login") {
        const result = await login(formData);
        if (result?.error) {
          toast.error(result.error);
        }
      } else {
        const result = await signup(formData);
        if (result?.error) {
          toast.error(result.error);
        } else if (result?.success) {
          toast.success(result.success);
        }
      }
    } catch (err) {
      toast.error("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    try {
      const result = await signInWithGoogle();
      if (result?.error) {
        toast.error(result.error);
        setIsLoading(false);
      }
    } catch (err) {
      toast.error("Google login failed");
      setIsLoading(false);
    }
  };

  if (!mounted) return null;

  return (
    <div className="relative min-h-[100dvh] w-full overflow-hidden bg-background font-sans selection:bg-primary/20 text-text-primary">
      {/* Texture Overlay */}
      <div className="fixed inset-0 z-50 pointer-events-none opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      
      {/* Background Decorative Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-secondary/5 blur-[120px]" />

      <main className="relative z-10 flex min-h-[100dvh] flex-col md:flex-row items-center justify-center p-6 md:p-12 lg:p-24 gap-12 lg:gap-24 max-w-[1400px] mx-auto">
        
        {/* Left Side: Editorial Content */}
        <div className="w-full md:w-1/2 flex flex-col items-start space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-1000 ease-[cubic-bezier(0.32,0.72,0,1)]">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-[10px] uppercase tracking-[0.2em] font-bold text-primary">
              <Zap className="w-3 h-3 fill-current" />
              <span>One-Click Reconciliation</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tighter text-text-primary leading-[0.9]">
              Reconcile<span className="text-primary">Flow</span>.
            </h1>
            <p className="text-lg lg:text-xl text-text-secondary max-w-[480px] leading-relaxed italic">
              "Upload a Stripe CSV export → get a QuickBooks-ready import file in 3 seconds."
            </p>
          </div>

          <div className="space-y-6 w-full">
            <h3 className="text-[11px] uppercase tracking-[0.3em] font-bold text-slate-400">Why ReconcileFlow?</h3>
            <div className="grid grid-cols-1 gap-6">
              {[
                {
                  icon: <Zap className="w-4 h-4 text-primary" />,
                  title: "10-Second Conversion",
                  desc: "Intelligently maps, cleans, and transforms any Stripe CSV variant."
                },
                {
                  icon: <CheckCircle2 className="w-4 h-4 text-success" />,
                  title: "Fee Intelligence",
                  desc: "Automatically separates Stripe fees, refunds, and disputes for clean P&L."
                },
                {
                  icon: <Shield className="w-4 h-4 text-warning" />,
                  title: "Duplicate Guard",
                  desc: "Our fingerprinting system detects transactions that already exist in books."
                }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 group">
                  <div className="flex-shrink-0 w-10 h-10 rounded-2xl bg-white border border-border flex items-center justify-center transition-all group-hover:bg-primary/5 group-hover:border-primary/20 shadow-sm">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-text-primary tracking-tight">{item.title}</h4>
                    <p className="text-xs text-text-secondary leading-relaxed max-w-[320px]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 flex items-center gap-4 text-xs text-text-secondary font-medium">
            <span className="px-2 py-1 rounded bg-white border border-border shadow-sm">14-Day Free Trial</span>
            <span className="w-1 h-1 rounded-full bg-slate-300" />
            <span>Used by 1,000+ businesses</span>
          </div>
        </div>

        {/* Right Side: Auth Card */}
        <div className="w-full md:w-[460px] flex-shrink-0 animate-in fade-in slide-in-from-right-12 duration-1000 delay-200 ease-[cubic-bezier(0.32,0.72,0,1)]">
          {/* Double-Bezel Architecture */}
          <div className="p-2 rounded-[2.5rem] bg-white border border-border shadow-2xl">
            <div className="relative overflow-hidden bg-surface rounded-[calc(2.5rem-0.5rem)] p-8 lg:p-10 border border-border shadow-sm">
              
              <div className="mb-8 space-y-2 text-center md:text-left">
                <h2 className="text-2xl font-bold text-text-primary tracking-tight">
                  {mode === "login" ? "Welcome back" : "Create account"}
                </h2>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {mode === "login" 
                    ? "Manage your financial pipeline with ease." 
                    : "Join bookkeepers and owners automating their finances."}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-4">
                  {/* Signup Specific Fields */}
                  <div className={cn(
                    "grid gap-4 overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]",
                    mode === "signup" ? "max-h-[200px] opacity-100 mb-4" : "max-h-0 opacity-0 mb-0"
                  )}>
                    <div className="space-y-2 group">
                      <Label htmlFor="name" className="text-label text-slate-500 uppercase tracking-widest font-bold ml-1 group-focus-within:text-primary transition-colors">
                        Full Name
                      </Label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 transition-colors group-focus-within:text-primary" />
                        <Input
                          id="name"
                          name="name"
                          type="text"
                          placeholder="Sarah Jenkins"
                          className="h-12 pl-12 bg-slate-50/50 border-border rounded-xl focus:ring-primary/20 focus:border-primary transition-all placeholder:text-slate-300"
                          required={mode === "signup"}
                          autoComplete="name"
                        />
                      </div>
                    </div>

                    <div className="space-y-2 group">
                      <Label htmlFor="company" className="text-label text-slate-500 uppercase tracking-widest font-bold ml-1 group-focus-within:text-primary transition-colors">
                        Company Name
                      </Label>
                      <div className="relative">
                        <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 transition-colors group-focus-within:text-primary" />
                        <Input
                          id="company"
                          name="company"
                          type="text"
                          placeholder="Jenkins Bookkeeping LLC"
                          className="h-12 pl-12 bg-slate-50/50 border-border rounded-xl focus:ring-primary/20 focus:border-primary transition-all placeholder:text-slate-300"
                          required={mode === "signup"}
                          autoComplete="organization"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Common Fields */}
                  <div className="space-y-2 group">
                    <Label htmlFor="email" className="text-label text-slate-500 uppercase tracking-widest font-bold ml-1 group-focus-within:text-primary transition-colors">
                      Work Email
                    </Label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 transition-colors group-focus-within:text-primary" />
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="sarah@company.com"
                        className="h-12 pl-12 bg-slate-50/50 border-border rounded-xl focus:ring-primary/20 focus:border-primary transition-all placeholder:text-slate-300"
                        required
                        autoComplete="email"
                      />
                    </div>
                  </div>

                  <div className="space-y-2 group">
                    <div className="flex items-center justify-between px-1">
                      <Label htmlFor="password" className="text-label text-slate-500 uppercase tracking-widest font-bold group-focus-within:text-primary transition-colors">
                        Password
                      </Label>
                      {mode === "login" && (
                        <Link href="#" className="text-[11px] font-bold uppercase tracking-widest text-primary hover:text-primary/80 transition-colors">
                          Forgot?
                        </Link>
                      )}
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 transition-colors group-focus-within:text-primary" />
                      <Input
                        key={`pass-${mode}`}
                        id="password"
                        name="password"
                        type="password"
                        placeholder="••••••••"
                        className="h-12 pl-12 bg-slate-50/50 border-border rounded-xl focus:ring-primary/20 focus:border-primary transition-all placeholder:text-slate-300"
                        required
                        autoComplete={mode === "login" ? "current-password" : "new-password"}
                      />
                    </div>
                  </div>

                  {/* Confirm Password (Signup only) */}
                  <div className={cn(
                    "space-y-2 group overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]",
                    mode === "signup" ? "max-h-[100px] opacity-100" : "max-h-0 opacity-0"
                  )}>
                    <Label htmlFor="confirmPassword" className="text-label text-slate-500 uppercase tracking-widest font-bold ml-1 group-focus-within:text-primary transition-colors">
                      Confirm Password
                    </Label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 transition-colors group-focus-within:text-primary" />
                      <Input
                        key={`confirm-${mode}`}
                        id="confirmPassword"
                        name="confirmPassword"
                        type="password"
                        placeholder="••••••••"
                        className="h-12 pl-12 bg-slate-50/50 border-border rounded-xl focus:ring-primary/20 focus:border-primary transition-all placeholder:text-slate-300"
                        required={mode === "signup"}
                        autoComplete="new-password"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <Button 
                    type="submit" 
                    className={cn(
                      "group relative h-12 w-full rounded-full bg-primary text-on-primary font-bold uppercase tracking-widest text-[11px] transition-all duration-300 hover:bg-primary/90 active:scale-[0.98] shadow-lg shadow-primary/20",
                      isLoading && "opacity-80 pointer-events-none"
                    )}
                    disabled={isLoading}
                  >
                    <span className="flex items-center justify-center gap-2">
                      {isLoading ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <>
                          {mode === "login" ? "Sign In" : "Start Free Trial"}
                          <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center transition-transform group-hover:translate-x-1">
                            <ArrowRight className="h-3 w-3" />
                          </div>
                        </>
                      )}
                    </span>
                  </Button>

                  <div className="relative py-2">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t border-border" />
                    </div>
                    <div className="relative flex justify-center text-[10px] uppercase tracking-widest font-bold">
                      <span className="bg-surface px-2 text-slate-400">Or continue with</span>
                    </div>
                  </div>

                  <Button 
                    type="button"
                    onClick={handleGoogleLogin}
                    variant="outline"
                    className="w-full h-12 rounded-full border-border bg-white hover:bg-slate-50 text-text-primary font-bold uppercase tracking-widest text-[11px] transition-all gap-3 shadow-sm"
                    disabled={isLoading}
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 12-4.53z" fill="#EA4335" />
                    </svg>
                    Google
                  </Button>
                </div>
                
                <div className="text-center">
                  <button 
                    type="button"
                    onClick={() => setMode(mode === "login" ? "signup" : "login")}
                    className="text-xs text-text-secondary hover:text-primary transition-colors font-medium"
                  >
                    {mode === "login" 
                      ? "New to ReconcileFlow? Create an account" 
                      : "Already have an account? Sign in"}
                  </button>
                </div>
              </form>

              {/* Security Badge */}
              <div className="mt-10 pt-6 border-t border-border flex items-center justify-center gap-4 text-[10px] text-slate-400 uppercase tracking-widest font-bold">
                <div className="flex items-center gap-1.5">
                  <Shield className="w-3 h-3" />
                  <span>256-Bit Encrypted</span>
                </div>
                <div className="w-1 h-1 rounded-full bg-slate-200" />
                <div className="flex items-center gap-1.5">
                  <span>Privacy First</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex justify-center gap-6 text-[10px] uppercase tracking-[0.2em] font-bold text-slate-400">
            <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </div>
      </main>
    </div>
  );
}
