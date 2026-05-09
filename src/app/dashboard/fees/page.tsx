import { DateRangePicker } from "@/components/dashboard/date-range-picker";
import { FeeLedger } from "@/components/dashboard/fee-ledger";
import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";
import { 
  Wallet, 
  Percent, 
  AlertCircle, 
  Calendar,
  MoreHorizontal,
  Search,
  Filter,
  Download,
  Copy,
  Info,
  CheckCircle,
  TrendingDown,
  TrendingUp,
  Minus
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface FeesPageProps {
  searchParams: Promise<{
    range?: string;
    from?: string;
    to?: string;
  }>;
}

export default async function FeesPage({ searchParams }: FeesPageProps) {
  const params = await searchParams;
  const range = params.range || (params.from ? "custom" : "30d");
  const fromParam = params.from;
  const toParam = params.to;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return null;
  
  // Ensure user exists in Prisma
  const userEmail = user.email || `${user.id}@reconcileflow.local`;
  const userName = user.user_metadata?.full_name || user.email?.split('@')[0] || "User";

  await prisma.user.upsert({
    where: { id: user.id },
    update: { email: userEmail },
    create: {
      id: user.id,
      email: userEmail,
      name: userName,
    }
  });

  // Define date range
  let startDate: Date;
  let endDate = new Date();

  if (fromParam && toParam) {
    startDate = new Date(fromParam);
    endDate = new Date(toParam);
    endDate.setHours(23, 59, 59, 999);
  } else {
    startDate = new Date();
    if (range === "7d") {
      startDate.setDate(startDate.getDate() - 7);
    } else if (range === "30d") {
      startDate.setDate(startDate.getDate() - 30);
    } else if (range === "ytd") {
      startDate = new Date(new Date().getFullYear(), 0, 1);
    }
    startDate.setHours(0, 0, 0, 0);
  }

  // Fetch conversions within range
  const conversions = await prisma.conversion.findMany({
    where: { 
      userId: user.id,
      createdAt: { 
        gte: startDate,
        lte: endDate
      }
    },
    orderBy: { createdAt: "desc" },
  });

  // Calculate Stats
  const totalFeesPaid = conversions.reduce((acc, c) => acc + Number(c.totalFees), 0);
  const totalGrossAmount = conversions.reduce((acc, c) => acc + Number(c.totalAmount), 0);
  const avgFeePercent = Math.abs(totalGrossAmount) > 0 ? (totalFeesPaid / Math.abs(totalGrossAmount)) * 100 : 0;
  
  const refundFees = conversions
    .filter(c => c.stripeFormat === "REFUNDS")
    .reduce((acc, c) => acc + Number(c.totalFees), 0);

  const standardFees = totalFeesPaid - refundFees;

  // Chart Data Preparation
  let chartData: { label: string; value: number }[] = [];
  
  if (range === "ytd") {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const currentMonth = new Date().getMonth();
    chartData = months.slice(0, currentMonth + 1).map((month, i) => {
      const monthTotal = conversions
        .filter(c => new Date(c.createdAt).getMonth() === i)
        .reduce((acc, c) => acc + Number(c.totalFees), 0);
      return { label: month, value: monthTotal };
    });
  } else if (range === "custom") {
    // For custom range, we show daily bars if it's less than 60 days, otherwise monthly
    const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays <= 62) {
      chartData = [...Array(diffDays)].map((_, i) => {
        const d = new Date(startDate);
        d.setDate(d.getDate() + i);
        const dayTotal = conversions
          .filter(c => new Date(c.createdAt).toDateString() === d.toDateString())
          .reduce((acc, c) => acc + Number(c.totalFees), 0);
        
        const label = diffDays <= 7 
          ? d.toLocaleDateString("en-US", { weekday: "short" })
          : (i % Math.ceil(diffDays/10) === 0 ? d.toLocaleDateString("en-US", { month: "short", day: "numeric" }) : "");
          
        return { label, value: dayTotal };
      });
    } else {
      // Monthly for long ranges
      const months: string[] = [];
      const startMonth = startDate.getMonth();
      const endMonth = endDate.getMonth() + (endDate.getFullYear() - startDate.getFullYear()) * 12;
      
      for (let i = startMonth; i <= endMonth; i++) {
        const monthIndex = i % 12;
        const yearOffset = Math.floor(i / 12);
        const year = startDate.getFullYear() + yearOffset;
        const monthLabel = new Date(year, monthIndex).toLocaleDateString("en-US", { month: "short", year: "2-digit" });
        
        const monthTotal = conversions
          .filter(c => {
            const d = new Date(c.createdAt);
            return d.getMonth() === monthIndex && d.getFullYear() === year;
          })
          .reduce((acc, c) => acc + Number(c.totalFees), 0);
          
        chartData.push({ label: monthLabel, value: monthTotal });
      }
    }
  } else {
    const numDays = range === "7d" ? 7 : 30;
    chartData = [...Array(numDays)].map((_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (numDays - 1 - i));
      const dayTotal = conversions
        .filter(c => new Date(c.createdAt).toDateString() === d.toDateString())
        .reduce((acc, c) => acc + Number(c.totalFees), 0);
      
      let label = "";
      if (numDays === 7) {
        label = d.toLocaleDateString("en-US", { weekday: "short" });
      } else {
        label = i % 5 === 0 ? d.toLocaleDateString("en-US", { month: "short", day: "numeric" }) : "";
      }
      
      return { label, value: dayTotal };
    });
  }

  const maxDailyFee = Math.max(...chartData.map(d => d.value), 1);
  const compositionPercent = totalFeesPaid > 0 ? (standardFees / totalFeesPaid) * 100 : 0;

  const formatCurrency = (val: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

  return (
    <div className="max-w-[1400px] mx-auto w-full p-6 md:p-10 space-y-10">
          
          {/* Header Section */}
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-1">
              <h1 className="text-4xl font-bold tracking-tight text-slate-900">Fee Analysis</h1>
              <p className="text-slate-500 text-lg">Breakdown of standard and variable Stripe processing costs.</p>
            </div>
            
            <div className="flex items-center bg-white border border-slate-200 rounded-xl p-1.5 shadow-sm">
              <Link 
                href="/dashboard/fees?range=7d"
                className={cn(
                  "px-4 py-2 text-sm font-semibold transition-all rounded-lg",
                  range === "7d" ? "bg-indigo-50 text-indigo-600 shadow-sm" : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
                )}
              >
                Last 7 Days
              </Link>
              <Link 
                href="/dashboard/fees?range=30d"
                className={cn(
                  "px-4 py-2 text-sm font-semibold transition-all rounded-lg",
                  range === "30d" ? "bg-indigo-50 text-indigo-600 shadow-sm" : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
                )}
              >
                Last 30 Days
              </Link>
              <Link 
                href="/dashboard/fees?range=ytd"
                className={cn(
                  "px-4 py-2 text-sm font-semibold transition-all rounded-lg",
                  range === "ytd" ? "bg-indigo-50 text-indigo-600 shadow-sm" : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
                )}
              >
                Year to Date
              </Link>
              <div className="w-px h-6 bg-slate-200 mx-1" />
              <DateRangePicker />
            </div>
          </header>

          {/* Summary Cards */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Total Fees */}
            <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition-all group">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-bold uppercase tracking-wider text-slate-400">Total Fees Paid</span>
                <div className="bg-indigo-50 p-2.5 rounded-xl group-hover:bg-indigo-100 transition-colors">
                  <Wallet className="w-5 h-5 text-indigo-600" />
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-4xl font-black font-mono text-slate-900">{formatCurrency(totalFeesPaid)}</div>
                <div className="flex items-center gap-1.5 text-emerald-600 text-sm font-bold">
                  <TrendingDown className="w-4 h-4" />
                  <span>
                    {range === "custom" 
                      ? `${startDate.toLocaleDateString("en-US", { month: "short", day: "numeric" })} - ${endDate.toLocaleDateString("en-US", { month: "short", day: "numeric" })}`
                      : `Calculated for ${range}`}
                  </span>
                </div>
              </div>
            </div>

            {/* Average Fee */}
            <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition-all group">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-bold uppercase tracking-wider text-slate-400">Average Fee %</span>
                <div className="bg-indigo-50 p-2.5 rounded-xl group-hover:bg-indigo-100 transition-colors">
                  <Percent className="w-5 h-5 text-indigo-600" />
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-4xl font-black font-mono text-slate-900">{avgFeePercent.toFixed(2)}%</div>
                <div className="flex items-center gap-1.5 text-slate-400 text-sm font-bold">
                  <Minus className="w-4 h-4" />
                  <span>Consistent with baseline</span>
                </div>
              </div>
            </div>

            {/* Refund Fees */}
            <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition-all group">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-bold uppercase tracking-wider text-slate-400">Refund Related Fees</span>
                <div className="bg-rose-50 p-2.5 rounded-xl group-hover:bg-rose-100 transition-colors">
                  <AlertCircle className="w-5 h-5 text-rose-500" />
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-4xl font-black font-mono text-slate-900">{formatCurrency(refundFees)}</div>
                <div className="flex items-center gap-1.5 text-rose-500 text-sm font-bold">
                  <TrendingUp className="w-4 h-4" />
                  <span>Based on refund exports</span>
                </div>
              </div>
            </div>
          </section>

          {/* Charts Area */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Fees Over Time */}
            <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-8 flex flex-col">
              <div className="flex items-center justify-between mb-10">
                <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  Fees Over Time
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-400 px-2 py-0.5 bg-slate-50 rounded">({range.toUpperCase()})</span>
                </h3>
                <button className="p-2 hover:bg-slate-50 rounded-lg transition-colors">
                  <MoreHorizontal className="w-5 h-5 text-slate-400" />
                </button>
              </div>
              
              <div className="flex-1 w-full min-h-[300px] relative flex items-end gap-4">
                {/* Y-Axis Labels */}
                <div className="absolute -left-2 top-0 h-[calc(100%-32px)] flex flex-col justify-between text-[10px] font-black text-slate-300 pointer-events-none">
                  <span>${maxDailyFee.toFixed(0)}</span>
                  <span>${(maxDailyFee/2).toFixed(0)}</span>
                  <span>$0</span>
                </div>
                
                {/* Chart Bars */}
                <div className="flex-1 flex items-end justify-between ml-12 h-[calc(100%-32px)] gap-1.5">
                  {chartData.map((d, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center group relative h-full justify-end">
                      <div 
                        className={cn(
                          "w-full rounded-t-lg transition-all duration-500 ease-out",
                          d.value > 0 ? "bg-indigo-500 group-hover:bg-indigo-600 shadow-lg shadow-indigo-500/10" : "bg-slate-100"
                        )} 
                        style={{ height: `${(d.value / maxDailyFee) * 100}%` }} 
                      />
                      {d.value > 0 && (
                        <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-bold py-1.5 px-2.5 rounded-lg opacity-0 group-hover:opacity-100 transition-all transform group-hover:-translate-y-1 whitespace-nowrap z-20 shadow-xl">
                          ${d.value.toFixed(2)}
                          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-900 rotate-45" />
                        </div>
                      )}
                      {/* X-Axis Labels (Conditional) */}
                      {d.label && (
                        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[10px] font-black text-slate-400 whitespace-nowrap rotate-[-45deg] md:rotate-0">
                          {d.label}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Fee Composition */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 flex flex-col">
              <h3 className="text-xl font-bold text-slate-900 mb-10">Fee Composition</h3>
              
              <div className="relative w-48 h-48 mx-auto flex items-center justify-center mb-10 group">
                {totalFeesPaid > 0 ? (
                  <>
                    <svg className="w-full h-full -rotate-90 transform group-hover:scale-105 transition-transform duration-500" viewBox="0 0 100 100">
                      <circle className="text-slate-100" cx="50" cy="50" fill="transparent" r="42" stroke="currentColor" strokeWidth="12" />
                      <circle className="text-indigo-600" cx="50" cy="50" fill="transparent" r="42" stroke="currentColor" strokeDasharray="263.89" strokeDashoffset={263.89 * (1 - (compositionPercent/100))} strokeWidth="12" strokeLinecap="round" />
                      <circle className="text-rose-400" cx="50" cy="50" fill="transparent" r="42" stroke="currentColor" strokeDasharray="263.89" strokeDashoffset={263.89 * (compositionPercent/100)} strokeWidth="12" strokeLinecap="round" transform={`rotate(${3.6 * compositionPercent} 50 50)`} />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-white rounded-full m-8 shadow-inner border border-slate-50">
                      <span className="text-3xl font-black text-slate-900">{compositionPercent.toFixed(0)}%</span>
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Standard</span>
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col items-center gap-2 text-slate-300 italic">
                    <AlertCircle className="w-8 h-8" />
                    <span className="text-sm font-bold">No Data</span>
                  </div>
                )}
              </div>

              <div className="space-y-4 mt-auto">
                {[
                  { label: "Standard / Sales", value: formatCurrency(standardFees), color: "bg-indigo-600", percent: compositionPercent },
                  { label: "Refunds / Adjustments", value: formatCurrency(refundFees), color: "bg-rose-400", percent: 100 - compositionPercent }
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between group">
                    <div className="flex items-center gap-3">
                      <div className={cn("w-3 h-3 rounded-full shadow-sm", item.color)} />
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-slate-700">{item.label}</span>
                        <span className="text-[10px] font-bold text-slate-400">{item.percent.toFixed(1)}% of total</span>
                      </div>
                    </div>
                    <span className="font-mono font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Data Table Section */}
          <FeeLedger data={conversions.map(c => ({
            id: c.id,
            originalName: c.originalName,
            stripeFormat: c.stripeFormat,
            totalAmount: Number(c.totalAmount),
            totalFees: Number(c.totalFees),
            createdAt: c.createdAt
          }))} />

          {/* Informational Section */}
          <section className="bg-indigo-600 rounded-3xl p-10 flex flex-col md:flex-row gap-10 items-center text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl" />
            <div className="bg-white/10 p-5 rounded-2xl backdrop-blur-md relative z-10">
              <Info className="w-10 h-10" />
            </div>
            <div className="relative z-10 flex-1 space-y-4">
              <h4 className="text-2xl font-black tracking-tight">Understanding Stripe Fees in ReconcileFlow</h4>
              <p className="text-indigo-100 text-lg leading-relaxed max-w-4xl">
                Standard Stripe processing typically costs <strong>2.9% + 30¢</strong> per successful card charge. International cards, currency conversions, and disputes incur additional variable costs. We handle the heavy lifting of separating these for your QuickBooks mapping.
              </p>
              <div className="flex flex-wrap gap-6 pt-2">
                <div className="flex gap-3 items-center bg-white/5 px-4 py-2 rounded-xl backdrop-blur-sm border border-white/10">
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                  <span className="text-sm font-bold">Auto-separated income/fees</span>
                </div>
                <div className="flex gap-3 items-center bg-white/5 px-4 py-2 rounded-xl backdrop-blur-sm border border-white/10">
                  <AlertCircle className="w-5 h-5 text-amber-400" />
                  <span className="text-sm font-bold">Independent dispute categorization</span>
                </div>
              </div>
            </div>
          </section>
        </div>
  );
}
