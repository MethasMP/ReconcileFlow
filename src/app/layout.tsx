import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Work_Sans } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { AuthInitializer } from "@/components/auth/auth-initializer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ReconcileFlow — Stripe to QuickBooks in One Click",
  description: "Upload a Stripe CSV export and get a QuickBooks-ready import file in seconds. No formatting, no mapping, no duplicate headaches.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light">
      <body
        className={`${inter.variable} ${mono.variable} ${workSans.variable} font-sans antialiased`}
      >
        <AuthInitializer />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
