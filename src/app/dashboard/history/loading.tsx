import { Sidebar } from "@/components/dashboard/sidebar";

export default function Loading() {
  return (
    <div className="min-h-screen bg-slate-50 flex font-sans antialiased">
      <Sidebar />

      <main className="flex-1 lg:ml-64 p-8 md:p-12 max-w-[1200px] mx-auto w-full animate-pulse">
        {/* Header Skeleton */}
        <div className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="h-9 w-64 bg-slate-200 rounded-lg mb-2" />
            <div className="h-5 w-80 bg-slate-200 rounded-lg" />
          </div>
          <div className="h-16 w-full md:w-80 bg-slate-200 rounded-xl" />
        </div>

        {/* Table Skeleton */}
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
          <div className="h-12 bg-slate-100 border-b border-slate-200" />
          <div className="p-0">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex border-b border-slate-100 p-6 gap-4">
                <div className="h-4 w-24 bg-slate-100 rounded" />
                <div className="h-4 flex-1 bg-slate-100 rounded" />
                <div className="h-4 w-16 bg-slate-100 rounded" />
                <div className="h-4 w-20 bg-slate-100 rounded" />
                <div className="h-4 w-8 bg-slate-100 rounded ml-auto" />
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
