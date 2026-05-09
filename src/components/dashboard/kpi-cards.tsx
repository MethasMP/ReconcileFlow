import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Percent, FileText, CheckCircle } from "lucide-react";

interface KpiCardProps {
  title: string;
  value: string;
  description: string;
  icon: React.ReactNode;
}

function KpiCard({ title, value, description, icon }: KpiCardProps) {
  return (
    <div className="p-1 rounded-3xl bg-white border border-border shadow-sm group hover:shadow-md transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]">
      <Card className="h-full bg-surface rounded-[calc(1.5rem-0.25rem)] border-none shadow-none overflow-hidden">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-[11px] uppercase tracking-[0.2em] font-bold text-text-secondary group-hover:text-primary transition-colors">{title}</CardTitle>
          <div className="p-2 rounded-xl bg-slate-50 border border-border group-hover:scale-110 transition-transform duration-500">
            {icon}
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-text-primary tracking-tight">{value}</div>
          <p className="text-[10px] text-text-secondary mt-1 uppercase tracking-wider font-bold">{description}</p>
        </CardContent>
      </Card>
    </div>
  );
}

interface KpiCardsProps {
  revenue: number;
  fees: number;
  files: number;
  status: string;
}

export function KpiCards({ revenue, fees, files, status }: KpiCardsProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const kpis = [
    {
      title: "Revenue Processed",
      value: formatCurrency(revenue),
      description: "Lifetime total",
      icon: <DollarSign className="w-4 h-4 text-success" />,
    },
    {
      title: "Stripe Fees (Auto)",
      value: formatCurrency(fees),
      description: "Automatically calculated",
      icon: <Percent className="w-4 h-4 text-primary" />,
    },
    {
      title: "Converted Files",
      value: files.toString(),
      description: "QuickBooks ready",
      icon: <FileText className="w-4 h-4 text-warning" />,
    },
    {
      title: "System Status",
      value: status,
      description: "All engines running",
      icon: <CheckCircle className="w-4 h-4 text-success" />,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100 ease-[cubic-bezier(0.32,0.72,0,1)]">
      {kpis.map((kpi) => (
        <KpiCard key={kpi.title} {...kpi} />
      ))}
    </div>
  );
}
