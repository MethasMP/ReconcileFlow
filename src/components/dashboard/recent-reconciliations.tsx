import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Download, Inbox } from "lucide-react";

interface ReconciliationItemProps {
  invoiceNo: string;
  amount: number;
  currency: string;
  status: string;
  createdAt: Date;
}

function ReconciliationItem({ invoiceNo, amount, currency, status, createdAt }: ReconciliationItemProps) {
  const formatCurrency = (val: number, cur: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: cur,
    }).format(val);
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }).format(new Date(date));
  };

  return (
    <div className="flex items-center justify-between p-4 bg-slate-50/50 rounded-2xl border border-border transition-all duration-300 hover:bg-white hover:shadow-md group">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-primary/5 rounded-xl border border-primary/10 group-hover:scale-105 transition-transform duration-300">
          <FileText className="w-5 h-5 text-primary" />
        </div>
        <div>
          <div className="font-bold text-text-primary tracking-tight">{invoiceNo}</div>
          <div className="text-[10px] uppercase tracking-widest font-bold text-text-secondary mt-0.5">Processed on {formatDate(createdAt)}</div>
        </div>
      </div>
      <div className="flex items-center gap-6">
        <div className="text-right">
          <div className="text-sm font-bold text-text-primary tracking-tight">{formatCurrency(amount, currency)}</div>
          <div className="text-[9px] text-success font-bold uppercase tracking-[0.2em] mt-0.5">{status}</div>
        </div>
        <Button variant="ghost" size="sm" className="h-10 px-4 gap-2 text-[11px] uppercase tracking-widest font-bold text-primary hover:text-primary/80 hover:bg-primary/5 rounded-full border border-primary/10">
          Download
          <Download className="w-3.5 h-3.5" />
        </Button>
      </div>
    </div>
  );
}

interface RecentReconciliationsProps {
  items: any[];
}

export function RecentReconciliations({ items }: RecentReconciliationsProps) {
  return (
    <div className="p-1 rounded-[2.5rem] bg-white border border-border shadow-xl animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200 ease-[cubic-bezier(0.32,0.72,0,1)]">
      <Card className="bg-surface rounded-[calc(2.5rem-0.25rem)] border-none overflow-hidden shadow-none">
        <CardHeader className="px-8 py-6 border-b border-border bg-slate-50/30">
          <CardTitle className="text-lg font-bold text-text-primary tracking-tight">Recent Reconciliations</CardTitle>
        </CardHeader>
        <CardContent className="p-8">
          {items.length > 0 ? (
            <div className="space-y-4">
              {items.map((item) => (
                <ReconciliationItem key={item.id} {...item} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-16 h-16 rounded-full bg-slate-50 border border-border flex items-center justify-center mb-4">
                <Inbox className="w-8 h-8 text-slate-300" />
              </div>
              <h4 className="text-sm font-bold text-text-secondary uppercase tracking-widest">No history yet</h4>
              <p className="text-xs text-slate-400 mt-2 max-w-[200px]">Upload your first Stripe CSV to see your reconciliation history.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
