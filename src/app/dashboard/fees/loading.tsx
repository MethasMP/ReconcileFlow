import { Sidebar } from "@/components/dashboard/sidebar";

export default function Loading() {
  return (
    <div className="min-h-screen bg-slate-50 flex font-sans antialiased">
      <Sidebar />

      <main className="flex-1 lg:ml-64 p-8 md:p-12 max-w-[1200px] mx-auto w-full animate-pulse flex flex-col gap-8">
        {/* Header Skeleton */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-200 pb-8">
          <div>
            <div className="h-10 w-64 bg-slate-200 rounded-lg mb-2" />
            <div className="h-5 w-80 bg-slate-200 rounded-lg" />
          </div>
          <div className="h-12 w-80 bg-white border border-slate-200 rounded-xl" />
        </div>

        {/* Summary Cards Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 border border-slate-200 h-32" />
          ))}
        </div>

        {/* Charts Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 h-80" />
          <div className="bg-white rounded-2xl border border-slate-200 h-80" />
        </div>

        {/* Table Skeleton */}
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm h-96" />
      </main>
    </div>
  );
}
