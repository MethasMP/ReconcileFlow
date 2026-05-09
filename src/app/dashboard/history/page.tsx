import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";
import { 
  Download, 
  CheckCircle, 
  XCircle, 
  FileText, 
  Bolt,
  Search,
  Database,
  ShieldCheck,
  Cpu,
  ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Suspense } from "react";

async function ConversionTable() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) return null;

  const conversions = await prisma.conversion.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    take: 50,
  });

  return (
    <div className="bg-white border border-slate-200 rounded-3xl shadow-xl shadow-slate-200/50 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/50">
              <th className="py-5 px-8 text-[11px] font-bold text-slate-400 uppercase tracking-widest">Date / ID</th>
              <th className="py-5 px-8 text-[11px] font-bold text-slate-400 uppercase tracking-widest">File Name</th>
              <th className="py-5 px-8 text-[11px] font-bold text-slate-400 uppercase tracking-widest text-right">Volume</th>
              <th className="py-5 px-8 text-[11px] font-bold text-slate-400 uppercase tracking-widest">Status</th>
              <th className="py-5 px-8 text-[11px] font-bold text-slate-400 uppercase tracking-widest text-right">Download</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {conversions.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-32 text-center text-slate-400">
                  <div className="flex flex-col items-center gap-4">
                    <Search className="w-10 h-10 opacity-20" />
                    <p className="font-semibold text-sm">No records found</p>
                  </div>
                </td>
              </tr>
            ) : (
              conversions.map((conv) => (
                <tr key={conv.id} className="hover:bg-slate-50/80 transition-colors group">
                  <td className="py-6 px-8">
                    <div className="text-[10px] text-slate-400 font-mono font-bold mb-1 tracking-tighter">#{conv.id.slice(0, 8).toUpperCase()}</div>
                    <div className="text-xs text-slate-700 font-bold">
                      {new Date(conv.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                    </div>
                  </td>
                  <td className="py-6 px-8 text-sm font-bold text-slate-900 truncate max-w-[240px]">
                    {conv.originalName}
                  </td>
                  <td className="py-6 px-8 text-sm text-slate-600 text-right font-mono font-bold">
                    {conv.rowCount.toLocaleString()}
                  </td>
                  <td className="py-6 px-8">
                    <span className={cn(
                      "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                      conv.status === "COMPLETED" 
                        ? "bg-emerald-50 text-emerald-600 border border-emerald-100" 
                        : "bg-rose-50 text-rose-600 border border-rose-100"
                    )}>
                      {conv.status === "COMPLETED" ? <CheckCircle className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                      {conv.status === "COMPLETED" ? "Balanced" : "Failed"}
                    </span>
                  </td>
                  <td className="py-6 px-8 text-right">
                    {conv.status === "COMPLETED" ? (
                      <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all">
                        <Download className="w-5 h-5" />
                      </button>
                    ) : (
                      <button className="p-2 text-slate-200 cursor-not-allowed">
                        <FileText className="w-5 h-5" />
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <div className="px-8 py-5 border-t border-slate-50 flex justify-between items-center bg-slate-50/30">
        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Showing {conversions.length} records</span>
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" className="h-8 text-[11px] font-bold uppercase" disabled>Prev</Button>
          <Button variant="ghost" size="sm" className="h-8 text-[11px] font-bold uppercase" disabled>Next</Button>
        </div>
      </div>
    </div>
  );
}

function TableSkeleton() {
  return (
    <div className="bg-white border border-slate-200 rounded-3xl shadow-xl shadow-slate-200/50 overflow-hidden animate-pulse">
      <div className="h-16 bg-slate-50 border-b border-slate-100" />
      {[...Array(5)].map((_, i) => (
        <div key={i} className="flex border-b border-slate-50 p-8 gap-6">
          <div className="h-6 w-32 bg-slate-100 rounded-lg" />
          <div className="h-6 flex-1 bg-slate-100 rounded-lg" />
          <div className="h-6 w-20 bg-slate-100 rounded-lg ml-auto" />
        </div>
      ))}
    </div>
  );
}

export default async function HistoryPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return null;

  const usageCount = await prisma.conversion.count({ where: { userId: user.id } });
  const usageLimit = 20; 
  const usagePercent = Math.min((usageCount / usageLimit) * 100, 100);

  return (
    <div className="max-w-[1200px] mx-auto w-full p-6 md:p-10 flex flex-col gap-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm tracking-tight mb-2">
            <Database className="w-4 h-4" />
            <span>ARCHIVE REGISTRY</span>
          </div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Conversion History</h1>
          <p className="text-slate-500 mt-1">Review and manage your previously audited ledgers.</p>
        </div>
        
        <div className="bg-white border border-slate-200 rounded-2xl p-4 flex items-center gap-5 shadow-sm min-w-[300px]">
          <div className="bg-indigo-50 p-2.5 rounded-xl"><Bolt className="w-5 h-5 text-indigo-600 fill-current" /></div>
          <div className="flex-1">
            <div className="flex justify-between items-center mb-1.5">
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Usage: {usageCount}/{usageLimit}</p>
              <button className="text-[10px] font-bold text-indigo-600 hover:underline uppercase tracking-widest">Upgrade</button>
            </div>
            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
              <div className="bg-indigo-600 h-full rounded-full transition-all duration-1000" style={{ width: `${usagePercent}%` }} />
            </div>
          </div>
        </div>
      </div>

      <Suspense fallback={<TableSkeleton />}>
        <ConversionTable />
      </Suspense>

      <footer className="text-center mt-6">
        <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-slate-50 rounded-full border border-slate-100 opacity-60">
           <ShieldCheck className="w-4 h-4 text-emerald-500" />
           <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
             Permanent Ledger Registry // Verified History
           </p>
        </div>
      </footer>
    </div>
  );
}
