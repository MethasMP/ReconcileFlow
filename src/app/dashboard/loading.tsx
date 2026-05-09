export default function Loading() {
  return (
    <div className="max-w-[1200px] mx-auto w-full p-8 md:p-12 animate-pulse flex flex-col gap-12">
      {/* Header Skeleton */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="h-9 w-48 bg-slate-200 rounded-lg mb-2" />
          <div className="h-5 w-64 bg-slate-200 rounded-lg" />
        </div>
        <div className="h-10 w-48 bg-slate-200 rounded-full" />
      </div>

      {/* Upload Zone Skeleton */}
      <div className="bg-white border border-slate-200 rounded-2xl p-8 md:p-12 shadow-sm">
        <div className="h-8 w-48 bg-slate-100 rounded-lg mx-auto mb-12" />
        <div className="border-2 border-dashed border-slate-100 rounded-2xl min-h-[360px] flex flex-col items-center justify-center">
          <div className="w-20 h-20 bg-slate-100 rounded-3xl mb-6" />
          <div className="h-8 w-64 bg-slate-100 rounded-lg mb-2" />
          <div className="h-4 w-80 bg-slate-100 rounded-lg mb-8" />
          <div className="h-12 w-48 bg-slate-100 rounded-xl" />
        </div>
      </div>

      {/* Grid Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-8 h-64" />
        <div className="lg:col-span-1 bg-white border border-slate-200 rounded-2xl p-8 h-64" />
      </div>
    </div>
  );
}
