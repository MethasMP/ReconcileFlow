import Link from "next/link";
import { 
  CloudUpload, 
  CheckCircle, 
  Bell,
  ArrowRight,
  ShieldCheck,
  Zap,
  Play
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <div className="bg-background text-text-primary font-body text-body min-h-screen flex flex-col antialiased">
      {/* TopNavBar */}
      <nav className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md sticky top-0 border-b border-slate-200 dark:border-slate-800 z-50">
        <div className="flex justify-between items-center w-full px-8 h-16 max-w-[1200px] mx-auto">
          <div className="flex items-center gap-8">
            <span className="text-xl font-black tracking-tight text-slate-900 dark:text-white">ReconcileFlow.</span>
            <div className="hidden md:flex gap-6 font-sans antialiased text-sm font-medium">
              <Link className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-200 py-2 px-1" href="/dashboard">Upload</Link>
              <Link className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-200 py-2 px-1" href="#pricing">Pricing</Link>
              <Link className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-200 py-2 px-1" href="#">Security</Link>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button className="bg-primary text-on-primary font-label text-label px-6 py-2 rounded-full font-bold hover:bg-secondary transition-colors h-10 shadow-lg shadow-primary/20">Sign In</Button>
          </div>
        </div>
      </nav>

      <main className="flex-grow flex flex-col items-center justify-center pt-24 pb-32 px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-[10px] font-bold uppercase tracking-widest border border-indigo-100 mb-6">
            <Zap className="w-3 h-3" />
            <span>The Auditor's Truth Engine</span>
          </div>
          <h1 className="font-display text-display text-text-primary mb-6 text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight">
            Stop Guessing if Your <br /> Books are Correct.
          </h1>
          <p className="font-body text-body text-text-secondary text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Native integrations often miss fees or double-count transactions. Our <strong>Shadow Audit</strong> technology catches what they miss, ensuring 100% accuracy for your QuickBooks records.
          </p>
        </div>

        {/* Main Upload Interaction Area */}
        <div className="w-full max-w-3xl mx-auto bg-white border border-slate-200 rounded-[2.5rem] shadow-2xl shadow-indigo-100/50 p-10 md:p-16 mb-24 relative overflow-hidden">
          {/* Drag & Drop Zone */}
          <Link href="/dashboard" className="block border-2 border-dashed border-indigo-100 hover:border-indigo-400 rounded-3xl p-16 flex flex-col items-center justify-center text-center cursor-pointer bg-slate-50/50 hover:bg-indigo-50/30 transition-all duration-300 group">
            <div className="w-20 h-20 bg-indigo-600 rounded-[2rem] flex items-center justify-center mb-8 shadow-xl shadow-indigo-200 group-hover:scale-110 transition-all duration-300">
              <ShieldCheck className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-3xl font-bold text-slate-900 mb-3">Run Free Shadow Audit</h3>
            <p className="text-slate-500 mb-10 text-lg">Drop your Stripe CSV to find hidden discrepancies instantly.</p>
            <Button className="bg-slate-900 text-white h-14 px-12 rounded-2xl font-bold text-lg hover:bg-slate-800 transition-all shadow-xl shadow-slate-200">
              Analyze Stripe Export
            </Button>
          </Link>

          {/* Trust Signals Row */}
          <div className="mt-12 flex flex-wrap justify-center gap-10 text-sm">
            <div className="flex items-center gap-2 text-slate-600 font-bold uppercase tracking-wider text-[11px]">
              <CheckCircle className="text-emerald-500 w-5 h-5" />
              <span>Fees Verified</span>
            </div>
            <div className="flex items-center gap-2 text-slate-600 font-bold uppercase tracking-wider text-[11px]">
              <CheckCircle className="text-emerald-500 w-5 h-5" />
              <span>Zero PII Storage</span>
            </div>
            <div className="flex items-center gap-2 text-slate-600 font-bold uppercase tracking-wider text-[11px]">
              <CheckCircle className="text-emerald-500 w-5 h-5" />
              <span>Row-Level Audit</span>
            </div>
          </div>
        </div>

        {/* Pricing Strategy Section */}
        <section className="w-full max-w-5xl mx-auto py-24 border-t border-slate-100">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Choose Your Control Level</h2>
            <p className="text-slate-500">Simple, transparent pricing for growing businesses.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
            {/* Starter Plan */}
            <div className="bg-white border-2 border-indigo-600 rounded-3xl p-8 shadow-xl shadow-indigo-100 relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-[11px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full">
                Launch Price — Save 35%
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Starter</h3>
              <p className="text-slate-500 text-sm mb-6">Perfect for small businesses and bookkeepers.</p>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-black text-slate-900">$19</span>
                <span className="text-slate-400 font-semibold">/month</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-sm font-medium text-slate-600">
                  <CheckCircle className="w-5 h-5 text-indigo-500" />
                  50 conversions / month
                </li>
                <li className="flex items-center gap-3 text-sm font-medium text-slate-600">
                  <CheckCircle className="w-5 h-5 text-indigo-500" />
                  Duplicate Guard included
                </li>
                <li className="flex items-center gap-3 text-sm font-medium text-slate-600">
                  <CheckCircle className="w-5 h-5 text-indigo-500" />
                  Stripe Transactions support
                </li>
              </ul>
              <Button className="w-full bg-indigo-600 text-white h-12 rounded-xl font-bold hover:bg-indigo-700 transition-all">
                Get Started
              </Button>
              <p className="text-center text-[11px] text-slate-400 mt-4 font-semibold uppercase tracking-wider">
                Will increase to $29 soon
              </p>
            </div>

            {/* Pro Plan (Decoy) */}
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 opacity-80">
              <h3 className="text-xl font-bold text-slate-900 mb-2">Pro</h3>
              <p className="text-slate-500 text-sm mb-6">For scaling teams needing automation.</p>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-black text-slate-900">$49</span>
                <span className="text-slate-400 font-semibold">/month</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-sm font-medium text-slate-400">
                  <CheckCircle className="w-5 h-5 text-slate-300" />
                  Unlimited conversions
                </li>
                <li className="flex items-center gap-3 text-sm font-medium text-slate-400">
                  <CheckCircle className="w-5 h-5 text-slate-300" />
                  Full API Automation
                </li>
                <li className="flex items-center gap-3 text-sm font-medium text-slate-400">
                  <CheckCircle className="w-5 h-5 text-slate-300" />
                  Multi-currency support
                </li>
              </ul>
              <Button variant="outline" className="w-full border-slate-200 text-slate-500 h-12 rounded-xl font-bold cursor-not-allowed">
                Join Waitlist
              </Button>
            </div>

            {/* Annual Plan */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-white">
              <div className="inline-block bg-emerald-500 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full mb-4">
                Best Value — Save 20%
              </div>
              <h3 className="text-xl font-bold mb-2">Annual Control</h3>
              <p className="text-slate-400 text-sm mb-6">Long-term peace of mind for your books.</p>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-black">$182</span>
                <span className="text-slate-400 font-semibold">/year</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-sm font-medium text-slate-300">
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                  All Starter features
                </li>
                <li className="flex items-center gap-3 text-sm font-medium text-slate-300">
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                  Priority support
                </li>
                <li className="flex items-center gap-3 text-sm font-medium text-slate-300">
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                  Custom column mapping
                </li>
              </ul>
              <Button className="w-full bg-white text-slate-900 h-12 rounded-xl font-bold hover:bg-slate-100 transition-all">
                Switch to Annual
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 mt-auto">
        <div className="w-full py-12 px-8 flex flex-col md:flex-row justify-between items-center max-w-[1200px] mx-auto gap-8">
          <div>
            <span className="text-sm text-slate-500 font-medium italic">© 2026 ReconcileFlow. Optimized for Stripe & QuickBooks.</span>
          </div>
          <div className="flex flex-wrap justify-center gap-8 text-sm font-semibold text-slate-500">
            <Link className="hover:text-primary transition-all" href="#">Privacy Policy</Link>
            <Link className="hover:text-primary transition-all" href="#">Terms of Service</Link>
            <Link className="hover:text-primary transition-all" href="#">Security</Link>
            <Link className="hover:text-primary transition-all" href="#">API Documentation</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
