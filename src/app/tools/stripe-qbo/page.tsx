"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Upload, FileDown, ArrowRight, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function StripeToQboPage() {
  const [file, setFile] = useState<File | null>(null);
  const [isConverting, setIsConverting] = useState(false);
  const [convertedFileUrl, setConvertedFileUrl] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFile(e.target.files[0]);
      setConvertedFileUrl(null);
    }
  };

  const handleConvert = async () => {
    if (!file) return;

    setIsConverting(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/stripe-to-qbo", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Conversion failed");

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      setConvertedFileUrl(url);
      toast.success("Conversion complete! Your file is ready.");
    } catch (error) {
      toast.error("Error converting file");
      console.error(error);
    } finally {
      setIsConverting(false);
    }
  };

  return (
    <div className="min-h-screen p-8 flex flex-col items-center justify-center space-y-12 bg-slate-950">
      {/* Hero Section */}
      <div className="text-center space-y-4 max-w-2xl">
        <h1 className="text-5xl font-extrabold tracking-tighter text-white bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-400">
          Stripe to QuickBooks
        </h1>
        <p className="text-xl text-slate-400">
          Convert your Stripe CSV exports to QBO-ready format in one click. 
          No more manual reformatting or missing fees.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl">
        {/* Step 1: Upload */}
        <Card className="glass glass-hover border-white/10">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-sm border border-blue-500/30">1</span>
              Upload Stripe CSV
            </CardTitle>
            <CardDescription className="text-slate-400">
              Export your "Payments" from Stripe as a CSV and drop it here.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="relative border-2 border-dashed border-white/10 rounded-xl p-12 text-center hover:border-blue-500/50 transition-all group">
              <input
                type="file"
                accept=".csv"
                onChange={handleFileChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-slate-900 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Upload className="w-8 h-8 text-slate-400" />
                </div>
                <div>
                  <p className="text-white font-medium">{file ? file.name : "Choose a file or drag & drop"}</p>
                  <p className="text-slate-500 text-sm">Stripe Payments CSV export only</p>
                </div>
              </div>
            </div>
            <Button 
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold h-12 rounded-xl"
              onClick={handleConvert}
              disabled={!file || isConverting}
            >
              {isConverting ? (
                <Loader2 className="w-5 h-5 animate-spin mr-2" />
              ) : (
                <ArrowRight className="w-5 h-5 mr-2" />
              )}
              {isConverting ? "Converting..." : "Convert to QBO"}
            </Button>
          </CardContent>
        </Card>

        {/* Step 2: Download */}
        <Card className={`glass border-white/10 transition-all ${!convertedFileUrl && 'opacity-50 grayscale'}`}>
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center text-sm border border-green-500/30">2</span>
              Download & Import
            </CardTitle>
            <CardDescription className="text-slate-400">
              Your formatted file is ready for QuickBooks Online.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-slate-900/50 rounded-xl p-8 flex flex-col items-center justify-center text-center space-y-4 border border-white/5">
              {convertedFileUrl ? (
                <>
                  <div className="w-16 h-16 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8 text-green-400" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-white font-medium">Ready for Import</p>
                    <p className="text-slate-500 text-sm">Fees separated, columns mapped.</p>
                  </div>
                  <a 
                    href={convertedFileUrl} 
                    download={`qbo_ready_${file?.name || 'stripe'}`}
                    className="w-full"
                  >
                    <Button className="w-full bg-green-600 hover:bg-green-500 text-white font-bold h-12 rounded-xl">
                      <FileDown className="w-5 h-5 mr-2" />
                      Download CSV
                    </Button>
                  </a>
                </>
              ) : (
                <>
                  <div className="w-16 h-16 rounded-full bg-slate-900 border border-white/10 flex items-center justify-center opacity-30">
                    <FileDown className="w-8 h-8 text-slate-400" />
                  </div>
                  <p className="text-slate-500 italic">Convert a file first to download</p>
                </>
              )}
            </div>

            <div className="flex items-start gap-3 p-4 rounded-lg bg-blue-500/5 border border-blue-500/10 text-xs text-blue-400">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <p>
                In QuickBooks Online: Go to <strong>Banking</strong> &gt; <strong>Upload transactions</strong> and select this file. 
                Map "Amount" to "Amount", "Description" to "Description", and "Date" to "Date".
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Pricing Teaser based on report */}
      <div className="w-full max-w-2xl bg-white/5 rounded-2xl p-6 border border-white/10 text-center">
        <p className="text-slate-400 text-sm">
          MVP Preview: Limited to 20 conversions/mo for free. 
          <span className="text-blue-400 font-bold ml-1 cursor-pointer hover:underline">Upgrade for Unlimited →</span>
        </p>
      </div>
    </div>
  );
}
