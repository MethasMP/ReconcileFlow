"use client";

import * as React from "react";
import { 
  Search, 
  Filter, 
  Download, 
  Copy,
  ChevronLeft,
  ChevronRight,
  Check,
  MoreVertical
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuCheckboxItem,
} from "@/components/ui/dropdown-menu";
import Papa from "papaparse";
import { toast } from "sonner";

interface Conversion {
  id: string;
  originalName: string;
  stripeFormat: string;
  totalAmount: number;
  totalFees: number;
  createdAt: Date | string;
}

interface FeeLedgerProps {
  data: Conversion[];
}

export function FeeLedger({ data }: FeeLedgerProps) {
  const [searchTerm, setSearchTerm] = React.useState("");
  const [formatFilter, setFormatFilter] = React.useState<string[]>([]);
  const [currentPage, setCurrentPage] = React.useState(1);
  const itemsPerPage = 10;

  // Filter logic
  const filteredData = React.useMemo(() => {
    return data.filter((item) => {
      const matchesSearch = item.originalName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFormat = formatFilter.length === 0 || formatFilter.includes(item.stripeFormat);
      return matchesSearch && matchesFormat;
    });
  }, [data, searchTerm, formatFilter]);

  // Pagination logic
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleExport = () => {
    const exportData = filteredData.map(item => ({
      Date: new Date(item.createdAt).toLocaleDateString(),
      "File Name": item.originalName,
      Format: item.stripeFormat,
      "Gross Amount": Number(item.totalAmount).toFixed(2),
      "Stripe Fee": Number(item.totalFees).toFixed(2),
      "Net Amount": (Number(item.totalAmount) - Number(item.totalFees)).toFixed(2)
    }));

    const csv = Papa.unparse(exportData);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `fee_ledger_export_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("Export successful! Your CSV is downloading.");
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Transaction ID copied to clipboard");
  };

  const formatCurrency = (val: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

  return (
    <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col mb-12">
      <div className="p-8 border-b border-slate-100 flex flex-col lg:flex-row items-center justify-between gap-6 bg-slate-50/50">
        <h3 className="text-xl font-bold text-slate-900">Detailed Fee Ledger</h3>
        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
          <div className="relative flex-1 lg:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input 
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all outline-none shadow-sm" 
              placeholder="Search File Name or ID..." 
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="bg-white border-slate-200 rounded-xl font-bold text-slate-700 gap-2 hover:bg-slate-50">
                <Filter className="w-4 h-4" /> Filter
                {formatFilter.length > 0 && <span className="ml-1 px-1.5 py-0.5 bg-indigo-100 text-indigo-600 rounded text-[10px]">{formatFilter.length}</span>}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuLabel>Filter by Format</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuCheckboxItem
                checked={formatFilter.includes("STRIPE_PAYMENT")}
                onCheckedChange={(checked) => {
                  setFormatFilter(prev => checked ? [...prev, "STRIPE_PAYMENT"] : prev.filter(f => f !== "STRIPE_PAYMENT"));
                }}
              >
                Standard Payments
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem
                checked={formatFilter.includes("REFUNDS")}
                onCheckedChange={(checked) => {
                  setFormatFilter(prev => checked ? [...prev, "REFUNDS"] : prev.filter(f => f !== "REFUNDS"));
                }}
              >
                Refunds
              </DropdownMenuCheckboxItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => setFormatFilter([])} className="text-indigo-600 font-bold">
                Clear Filters
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button 
            onClick={handleExport}
            variant="outline" 
            className="bg-white border-slate-200 rounded-xl font-bold text-slate-700 gap-2 hover:bg-slate-50"
          >
            <Download className="w-4 h-4" /> Export
          </Button>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-100">
              <th className="p-6 text-xs font-black uppercase tracking-widest text-slate-400">Date</th>
              <th className="p-6 text-xs font-black uppercase tracking-widest text-slate-400">File Name</th>
              <th className="p-6 text-xs font-black uppercase tracking-widest text-slate-400">Format</th>
              <th className="p-6 text-xs font-black uppercase tracking-widest text-slate-400 text-right">Gross Amount</th>
              <th className="p-6 text-xs font-black uppercase tracking-widest text-slate-400 text-right">Stripe Fee</th>
              <th className="p-6 text-xs font-black uppercase tracking-widest text-slate-400 text-right">Net Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {paginatedData.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-20 text-center text-slate-400 italic">
                  <div className="flex flex-col items-center gap-2">
                    <Search className="w-10 h-10 text-slate-200" />
                    <span className="font-bold">No records matching your filters.</span>
                  </div>
                </td>
              </tr>
            ) : (
              paginatedData.map((conv, i) => (
                <tr key={conv.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="p-6 text-sm font-bold text-slate-500 whitespace-nowrap">
                    {new Date(conv.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                    <span className="block text-[10px] font-black text-slate-300">{new Date(conv.createdAt).toLocaleDateString("en-US", { year: "numeric" })}</span>
                  </td>
                  <td className="p-6 max-w-[240px]">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-slate-700 truncate" title={conv.originalName}>{conv.originalName}</span>
                      <button 
                        onClick={() => handleCopy(conv.id)}
                        className="p-1.5 text-slate-300 hover:text-indigo-600 opacity-0 group-hover:opacity-100 transition-all"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                  <td className="p-6">
                    <span className={cn(
                      "inline-flex items-center px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest",
                      conv.stripeFormat === "REFUNDS" ? "bg-rose-50 text-rose-600" : "bg-emerald-50 text-emerald-600"
                    )}>
                      {conv.stripeFormat}
                    </span>
                  </td>
                  <td className="p-6 text-right font-mono text-sm font-bold text-slate-500">
                    {formatCurrency(Number(itemAmount(conv)))}
                  </td>
                  <td className="p-6 text-right font-mono text-sm font-bold text-rose-500">
                    -{formatCurrency(Number(conv.totalFees))}
                  </td>
                  <td className="p-6 text-right font-mono text-sm font-black text-slate-900">
                    {formatCurrency(Number(itemAmount(conv)) - Number(conv.totalFees))}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      
      <div className="p-6 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between text-[11px] font-black uppercase tracking-widest text-slate-400">
        <span>Showing {paginatedData.length} of {filteredData.length} records</span>
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-8 px-3 font-black" 
            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
          >
            <ChevronLeft className="w-4 h-4 mr-1" /> Prev
          </Button>
          <div className="flex gap-1">
            {[...Array(totalPages)].map((_, i) => (
              <Button 
                key={i}
                size="sm" 
                className={cn(
                  "h-8 w-8 p-0 font-black rounded-lg",
                  currentPage === i + 1 
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20" 
                    : "bg-transparent text-slate-400 hover:bg-slate-100"
                )}
                onClick={() => setCurrentPage(i + 1)}
              >
                {i + 1}
              </Button>
            ))}
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-8 px-3 font-black" 
            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages || totalPages === 0}
          >
            Next <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </div>
    </section>
  );
}

function itemAmount(conv: Conversion) {
  return Number(conv.totalAmount);
}
