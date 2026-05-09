import { Sidebar } from "@/components/dashboard/sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-[#F8FAFC] min-h-screen flex antialiased text-slate-900">
      <Sidebar />
      <main className="flex-1 lg:ml-64 min-h-screen flex flex-col">
        {children}
      </main>
    </div>
  );
}
