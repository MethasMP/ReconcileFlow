"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Upload, Loader2, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export function FileUploader() {
  const [isUploading, setIsUploading] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        toast.success("File processed and reconciled successfully!");
      } else {
        toast.error("Upload failed. Please check the file format.");
      }
    } catch (error) {
      toast.error("An error occurred during upload.");
    } finally {
      setIsUploading(false);
      e.target.value = "";
    }
  };

  return (
    <div className="relative group w-full md:w-auto">
      <input
        type="file"
        id="stripe-csv-upload"
        accept=".csv"
        onChange={handleFileUpload}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
        disabled={isUploading}
        aria-label="Upload Stripe CSV file"
      />
      <Button 
        className={cn(
          "relative h-12 w-full md:w-auto px-8 gap-3 bg-primary hover:bg-primary/90 text-on-primary rounded-full text-[11px] uppercase tracking-[0.2em] font-bold shadow-xl shadow-primary/20 active:scale-[0.98] transition-all duration-300 z-10",
          isUploading && "opacity-80"
        )}
        disabled={isUploading}
      >
        {isUploading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <Upload className="w-4 h-4" />
        )}
        {isUploading ? "Processing..." : "Convert Stripe CSV"}
        {!isUploading && (
          <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center transition-transform group-hover:translate-x-1">
            <ArrowRight className="h-3 w-3" />
          </div>
        )}
      </Button>
    </div>
  );
}
