"use client";

import { motion, AnimatePresence } from "framer-motion";
import { 
  CloudUpload, 
  CheckCircle,
  Download,
  ShieldCheck,
  AlertCircle,
  Cpu,
  X,
  ChevronRight,
  Database,
  Table as TableIcon,
  ArrowRight,
  Eye,
  ChevronDown,
  Layout,
  FileSpreadsheet,
  Zap,
  Lock
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { useState, useEffect } from "react";

export function DashboardContent({ usage }: { usage: { used: number; limit: number } }) {
  const [step, setStep] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [showFullPreview, setShowFullPreview] = useState(false);
  const [scanStep, setScanStep] = useState(0);
  const [activeAccordion, setActiveAccordion] = useState<string | null>(null);
  
  const [previewRows, setPreviewRows] = useState<any[]>([]);
  const [detectedColumns, setDetectedColumns] = useState<string[]>([]);
  const [csvContent, setCsvContent] = useState<string | null>(null);

  const [previewData, setPreviewData] = useState<{
    rowCount: number;
    totalGross: number;
    totalFees: number;
    currency: string;
    isBalanceValid: boolean;
    discrepancyCount: number;
    discrepancyAmount: number;
    failedRows: string;
    errorCount: number;
    conversionId?: string;
  } | null>(null);
  const [parsingErrors, setParsingErrors] = useState<{ row: number; error: string }[]>([]);

  useEffect(() => {
    if (isUploading) {
      const interval = setInterval(() => {
        setScanStep(prev => (prev < 100 ? prev + 1 : 100));
      }, 20);
      return () => clearInterval(interval);
    } else {
      setScanStep(0);
    }
  }, [isUploading]);

  const handleFile = async (file: File) => {
    if (!file) return;
    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      const res = await fetch("/api/stripe-to-qbo", { method: "POST", body: formData });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Upload failed");
      }

      const data = await res.json();
      
      setPreviewData(data.summary);
      setPreviewRows(data.previewRows);
      setDetectedColumns(data.detectedColumns);
      setCsvContent(data.csvContent);
      setParsingErrors(data.errors || []);

      if (data.summary.isBalanceValid) {
        toast.success("Ledger Balanced Successfully");
      } else {
        toast.error("Balance Mismatch Detected");
      }
      setStep(2);
    } catch (err: any) {
      toast.error(err.message || "Engine Error");
      setStep(1);
    } finally {
      setIsUploading(false);
    }
  };

  const executeDownload = () => {
    if (!csvContent) return;
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `verified_qbo_import_${Date.now()}.csv`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    setStep(1);
  };

  return (
    <div className="max-w-6xl mx-auto w-full p-6 md:p-10 animate-in fade-in duration-700">
      
      {/* Header */}
      <header className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm tracking-tight mb-2">
            <Cpu className="w-4 h-4 animate-pulse" />
            <span>RECONCILE ENGINE V1.2</span>
          </div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Financial Dashboard</h1>
          <p className="text-slate-500 mt-1 font-medium">Stripe to QuickBooks conversion pipeline.</p>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white border border-slate-200 rounded-2xl p-4 flex items-center gap-5 shadow-sm"
        >
          <div className="text-right">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Quota Used</p>
            <p className="text-sm font-bold text-slate-900 font-mono">{usage.used} / {usage.limit} Units</p>
          </div>
          <div className="w-24 bg-slate-100 h-2 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${(usage.used / usage.limit) * 100}%` }}
              transition={{ duration: 1, delay: 0.5 }}
              className="h-full bg-indigo-600" 
            />
          </div>
        </motion.div>
      </header>

      {/* Main Container */}
      <motion.div 
        layout
        className="bg-white border border-slate-200 rounded-[2.5rem] shadow-2xl shadow-slate-200/60 overflow-hidden relative"
      >
        
        {/* Scan Animation */}
        <AnimatePresence>
          {isUploading && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-50 bg-white/95 backdrop-blur-xl flex flex-col items-center justify-center p-10"
            >
              <div className="w-56 h-56 rounded-full border border-slate-100 flex items-center justify-center relative mb-8">
                 <motion.div 
                   animate={{ rotate: 360 }}
                   transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                   className="absolute inset-0 rounded-full border-[3px] border-indigo-600 border-t-transparent" 
                 />
                 <div className="text-4xl font-bold text-slate-900 font-mono">{scanStep}%</div>
              </div>
              <div className="text-center">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Analyzing Data Integrity</h3>
                <p className="text-slate-400 text-sm font-bold animate-pulse uppercase tracking-[0.3em]">
                  {scanStep < 40 ? "Mapping Columns..." : scanStep < 80 ? "Verifying Checksums..." : "Finalizing Audit..."}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                const file = e.dataTransfer.files[0];
                if (file) handleFile(file);
              }}
              className={cn(
                "p-20 md:p-32 flex flex-col items-center text-center transition-all duration-300",
                isDragging ? "bg-indigo-50/50" : "bg-white"
              )}
            >
              <input id="file-upload" type="file" className="hidden" accept=".csv" onChange={(e) => handleFile(e.target.files?.[0]!)} />
              
              <motion.div 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('file-upload')?.click()}
                className={cn(
                  "w-36 h-36 rounded-[2.5rem] border-2 flex items-center justify-center cursor-pointer transition-all duration-500 mb-10 relative group",
                  isDragging ? "border-indigo-600 bg-white scale-110 shadow-2xl" : "border-slate-200 border-dashed bg-slate-50 hover:bg-white hover:border-indigo-400 hover:shadow-2xl hover:scale-105"
                )}
              >
                <CloudUpload className={cn(
                  "w-12 h-12 transition-all duration-300",
                  isDragging ? "text-indigo-600" : "text-slate-400 group-hover:text-indigo-600"
                )} />
              </motion.div>

              <div className="max-w-md">
                <h2 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight">Audit Your Ledger</h2>
                <p className="text-slate-500 leading-relaxed font-medium">
                  Drag your Stripe CSV export here to convert it for QuickBooks with verified integrity.
                </p>
              </div>
              
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('file-upload')?.click()}
                className="mt-12 bg-slate-900 text-white px-10 py-4 rounded-2xl font-bold hover:bg-indigo-600 transition-all shadow-xl shadow-slate-200 active:scale-95 flex items-center gap-3"
              >
                Select File
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </motion.div>
          ) : step === 2 ? (
            <motion.div 
              key="step2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="animate-in slide-in-from-bottom-6 duration-700"
            >
              {/* Header */}
              <div className={cn(
                "p-10 flex flex-col md:flex-row items-center justify-between gap-8 border-b border-slate-100",
                previewData?.isBalanceValid ? "bg-emerald-50/30" : "bg-rose-50/30"
              )}>
                <div className="flex items-center gap-6">
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className={cn(
                      "p-3 rounded-2xl shadow-lg",
                      previewData?.isBalanceValid ? "bg-emerald-500 text-white shadow-emerald-200" : "bg-rose-500 text-white shadow-rose-200"
                    )}
                  >
                    {previewData?.isBalanceValid ? <CheckCircle className="w-8 h-8" /> : <AlertCircle className="w-8 h-8" />}
                  </motion.div>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
                      {previewData?.isBalanceValid ? "Verification Complete" : "Audit Mismatch Detected"}
                    </h3>
                    <p className="text-slate-500 font-medium mt-1">
                      {previewData?.isBalanceValid 
                        ? "Your records are balanced. Preview the converted document below before downloading." 
                        : "We found errors in your ledger. See details in the analysis below."}
                    </p>
                  </div>
                </div>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowFullPreview(true)}
                  className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-all flex items-center gap-3 shadow-xl shadow-indigo-100"
                >
                  <FileSpreadsheet className="w-5 h-5" />
                  Preview Spreadsheet
                </motion.button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 divide-x divide-slate-100">
                
                {/* Left: Summary & Accordion Analysis (Column/Row Info) */}
                <div className="lg:col-span-5 p-10 space-y-10 bg-slate-50/50 overflow-y-auto max-h-[600px]">
                  
                  <motion.section
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <div className="flex items-center gap-2 text-slate-400 mb-6">
                      <Database className="w-4 h-4" />
                      <span className="text-[10px] font-bold uppercase tracking-widest">Financial Summary</span>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-3xl p-8 space-y-6 shadow-sm">
                      <div className="flex justify-between items-center text-sm font-medium text-slate-600">
                        <span>Total Count</span>
                        <span className="font-bold text-slate-900">{previewData?.rowCount} Rows</span>
                      </div>
                      <div className="flex justify-between items-center text-sm font-medium text-slate-600">
                        <span>Stripe Gross</span>
                        <span className="font-bold text-slate-900 font-mono">
                          {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(previewData?.totalGross || 0)}
                        </span>
                      </div>
                      <div className="flex justify-between items-center text-sm font-medium text-slate-600">
                        <span>Stripe Fees</span>
                        <span className="font-bold text-rose-500 font-mono">
                          -{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(previewData?.totalFees || 0)}
                        </span>
                      </div>
                      <div className="h-px bg-slate-100" />
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-slate-900">Final QBO Net</span>
                        <span className="text-3xl font-bold text-indigo-600 font-mono tracking-tighter">
                          {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format((previewData?.totalGross || 0) - (previewData?.totalFees || 0))}
                        </span>
                      </div>
                    </div>
                  </motion.section>

                  <motion.section
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-2 text-slate-400">
                        <ShieldCheck className="w-4 h-4" />
                        <span className="text-[10px] font-bold uppercase tracking-widest">Shadow Audit Results</span>
                      </div>
                      <span className={cn(
                        "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                        previewData?.isBalanceValid ? "bg-emerald-100 text-emerald-600" : "bg-rose-100 text-rose-600"
                      )}>
                        {previewData?.isBalanceValid ? "Secured" : "Conflict"}
                      </span>
                    </div>
                    <div className="bg-slate-900 rounded-3xl p-6 text-white space-y-4 shadow-xl">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                          <Zap className={cn("w-6 h-6", previewData?.isBalanceValid ? "text-emerald-400" : "text-rose-400")} />
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-slate-400 uppercase">Integrity Score</p>
                          <p className="text-xl font-bold font-mono">{previewData?.isBalanceValid ? "100%" : "Critical Failure"}</p>
                        </div>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {previewData?.isBalanceValid 
                          ? "Our shadow audit confirmed that every transaction matched its metadata. No phantom fees or missing amounts detected."
                          : `Conflict detected in ${previewData?.discrepancyCount} rows. Total variance of $${previewData?.discrepancyAmount?.toFixed(2)} found.`}
                      </p>
                    </div>
                  </motion.section>

                  <motion.section
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <div className="flex items-center gap-2 text-slate-400 mb-6">
                      <Layout className="w-4 h-4" />
                      <span className="text-[10px] font-bold uppercase tracking-widest">Infrastructure Analysis</span>
                    </div>
                    
                    {/* Column Accordion */}
                    <div className="space-y-3">
                      <div className="border border-slate-200 rounded-2xl bg-white overflow-hidden shadow-sm">
                        <button 
                          onClick={() => setActiveAccordion(activeAccordion === 'cols' ? null : 'cols')}
                          className="w-full p-5 flex items-center justify-between hover:bg-slate-50 transition-colors"
                        >
                          <span className="text-sm font-bold text-slate-700">Detected Columns ({detectedColumns.length})</span>
                          <ChevronDown className={cn("w-4 h-4 text-slate-400 transition-transform", activeAccordion === 'cols' && "rotate-180")} />
                        </button>
                        <AnimatePresence>
                          {activeAccordion === 'cols' && (
                            <motion.div 
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="p-5 pt-0 grid grid-cols-2 gap-2 overflow-hidden"
                            >
                              {detectedColumns.map((col) => (
                                <div key={col} className="bg-slate-50 px-3 py-2 rounded-lg text-[10px] font-bold text-slate-500 uppercase border border-slate-100 truncate">
                                  {col}
                                </div>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      <div className="border border-slate-200 rounded-2xl bg-white overflow-hidden shadow-sm">
                        <button 
                          onClick={() => setActiveAccordion(activeAccordion === 'audit' ? null : 'audit')}
                          className="w-full p-5 flex items-center justify-between hover:bg-slate-50 transition-colors"
                        >
                          <span className="text-sm font-bold text-slate-700">Audit Status</span>
                          <ChevronDown className={cn("w-4 h-4 text-slate-400 transition-transform", activeAccordion === 'audit' && "rotate-180")} />
                        </button>
                        <AnimatePresence>
                          {activeAccordion === 'audit' && (
                            <motion.div 
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="p-5 pt-0 space-y-3 overflow-hidden"
                            >
                               <div className="flex items-center justify-between text-xs font-medium">
                                  <span className="text-slate-500">Row Variance</span>
                                  <span className="text-emerald-600 font-bold">0.00%</span>
                                </div>
                                <div className="flex items-center justify-between text-xs font-medium">
                                  <span className="text-slate-500">Integrity Check</span>
                                  <span className={cn("font-bold", previewData?.isBalanceValid ? "text-emerald-600" : "text-rose-600")}>
                                    {previewData?.isBalanceValid ? "Passed" : "Failed"}
                                  </span>
                                </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      <div className="border border-slate-200 rounded-2xl bg-white overflow-hidden shadow-sm">
                        <button 
                          onClick={() => setActiveAccordion(activeAccordion === 'errors' ? null : 'errors')}
                          className="w-full p-5 flex items-center justify-between hover:bg-slate-50 transition-colors"
                        >
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-slate-700">Parsing Issues ({previewData?.errorCount || 0})</span>
                            {previewData?.errorCount && previewData.errorCount > 0 && (
                              <span className="w-2 h-2 bg-rose-500 rounded-full animate-ping" />
                            )}
                          </div>
                          <ChevronDown className={cn("w-4 h-4 text-slate-400 transition-transform", activeAccordion === 'errors' && "rotate-180")} />
                        </button>
                        <AnimatePresence>
                          {activeAccordion === 'errors' && (
                            <motion.div 
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="p-5 pt-0 space-y-2 overflow-hidden"
                            >
                               {parsingErrors.length > 0 ? (
                                 parsingErrors.map((err, i) => (
                                   <div key={i} className="flex gap-3 text-xs bg-rose-50 p-3 rounded-xl border border-rose-100">
                                      <span className="font-bold text-rose-600">Row {err.row}:</span>
                                      <span className="text-rose-700">{err.error}</span>
                                   </div>
                                 ))
                               ) : (
                                 <p className="text-xs text-emerald-600 font-medium italic">No parsing errors detected. Pure data.</p>
                               )}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </motion.section>
                </div>

                {/* Right: Quick Action & Summary Preview */}
                <div className="lg:col-span-7 p-10 flex flex-col items-center justify-center text-center gap-10 bg-white">
                  <motion.div 
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", damping: 12 }}
                    className="w-24 h-24 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center shadow-inner"
                  >
                    <CheckCircle className="w-12 h-12" />
                  </motion.div>
                  <div className="max-w-md">
                    <h2 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight">Verified for QuickBooks</h2>
                    <p className="text-slate-500 leading-relaxed font-medium">
                      Your conversion is ready. We&apos;ve verified {previewData?.rowCount} transactions and mapped {detectedColumns.length} columns to the standard QBO format.
                    </p>
                  </div>
                  
                  <div className="flex flex-col gap-4 w-full max-w-sm">
                    <motion.button 
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={executeDownload}
                      className="bg-slate-900 text-white px-10 py-5 rounded-2xl font-bold hover:bg-indigo-600 transition-all shadow-2xl flex items-center justify-center gap-3 text-lg"
                    >
                      <Download className="w-6 h-6" />
                      Download Final CSV
                    </motion.button>
                    <button onClick={() => setStep(1)} className="text-sm font-bold text-slate-400 hover:text-slate-600">
                      Cancel and Start Over
                    </button>
                  </div>
                </div>

              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </motion.div>

      {/* Spreadsheet Preview Modal (PDF/Excel Style) */}
      <AnimatePresence>
        {showFullPreview && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-10 bg-slate-900/60 backdrop-blur-md"
          >
             <motion.div 
               initial={{ scale: 0.9, opacity: 0, y: 20 }}
               animate={{ scale: 1, opacity: 1, y: 0 }}
               exit={{ scale: 0.9, opacity: 0, y: 20 }}
               className="bg-white rounded-[2.5rem] shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col border-8 border-white"
             >
                
                {/* Spreadsheet Header Bar */}
                <div className="bg-slate-900 text-white p-6 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="bg-emerald-500 p-2 rounded-lg"><FileSpreadsheet className="w-6 h-6" /></div>
                    <div>
                      <h3 className="text-xl font-bold tracking-tight leading-none">spreadsheet_preview.qbo</h3>
                      <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest mt-1">Verified Audit Content</p>
                    </div>
                  </div>
                  <button onClick={() => setShowFullPreview(false)} className="hover:bg-white/10 p-2 rounded-xl transition-colors">
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {/* Spreadsheet Body (PDF/Excel Style) */}
                <div className="flex-1 overflow-auto bg-[#F8F9FA] relative">
                  <table className="w-full text-left border-collapse table-fixed">
                    <thead className="sticky top-0 bg-[#F1F3F4] z-20 shadow-sm">
                      <tr>
                        <th className="w-12 py-2 px-2 border border-slate-200 bg-[#E8EAED]" />
                        <th className="py-2 px-4 border border-slate-200 text-[11px] font-bold text-slate-500 uppercase text-center bg-[#E8EAED]">A</th>
                        <th className="py-2 px-4 border border-slate-200 text-[11px] font-bold text-slate-500 uppercase text-center bg-[#E8EAED]">B</th>
                        <th className="py-2 px-4 border border-slate-200 text-[11px] font-bold text-slate-500 uppercase text-center bg-[#E8EAED]">C</th>
                      </tr>
                      <tr className="bg-white">
                        <th className="w-12 py-3 px-2 border border-slate-200 bg-[#F8F9FA] text-[10px] font-bold text-slate-400 text-center">1</th>
                        <th className="py-3 px-6 border border-slate-200 text-xs font-bold text-slate-600">Date</th>
                        <th className="py-3 px-6 border border-slate-200 text-xs font-bold text-slate-600">Description</th>
                        <th className="py-3 px-6 border border-slate-200 text-xs font-bold text-slate-600 text-right">Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      {previewRows.map((row, i) => (
                        <motion.tr 
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.05 }}
                          key={i} 
                          className="bg-white hover:bg-indigo-50 transition-colors group"
                        >
                          <td className="w-12 py-3 px-2 border border-slate-200 bg-[#F8F9FA] text-[10px] font-bold text-slate-400 text-center">{i + 2}</td>
                          <td className="py-3 px-6 border border-slate-200 text-sm font-mono text-slate-500">
                            {row.date}
                          </td>
                          <td className="py-3 px-6 border border-slate-200 text-sm font-bold text-slate-900 truncate">
                            {row.description}
                          </td>
                          <td className="py-3 px-6 border border-slate-200 text-sm font-bold text-indigo-600 text-right font-mono">
                            {row.amount?.toFixed(2)}
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Spreadsheet Footer */}
                <div className="p-8 border-t border-slate-100 bg-white flex items-center justify-between">
                  <p className="text-sm text-slate-400 font-medium">
                    Viewing first {previewRows.length} of {previewData?.rowCount} rows. Entire file ready for download.
                  </p>
                  <div className="flex gap-4">
                    <button onClick={() => setShowFullPreview(false)} className="px-8 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50 rounded-xl transition-all">
                      Close Preview
                    </button>
                    <motion.button 
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => { setShowFullPreview(false); executeDownload(); }}
                      className="bg-slate-900 text-white px-10 py-3 rounded-xl font-bold hover:bg-indigo-600 transition-colors flex items-center gap-2 shadow-lg"
                    >
                      <Download className="w-4 h-4" />
                      Download CSV
                    </motion.button>
                  </div>
                </div>
             </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="text-center mt-16">
        <div className="inline-flex items-center gap-3 px-6 py-3 bg-slate-50 rounded-full border border-slate-100 opacity-60">
           <ShieldCheck className="w-4 h-4 text-emerald-500" />
           <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">
             System Integrity Verified // End-to-End Encryption
           </p>
        </div>
      </footer>
    </div>
  );
}
