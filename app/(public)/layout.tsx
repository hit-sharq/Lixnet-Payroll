import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import { PublicHeader } from "@/components/public/Header";
import { PublicFooter } from "@/components/public/Footer";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: {
    default: "Lumyn Payroll - Modern HR & Payroll for Kenya",
    template: "%s | Lumyn Payroll",
  },
  description: "All-in-one HR and Payroll management for Kenyan businesses. Automate payroll, taxes, compliance, attendance, and leave.",
  keywords: ["payroll", "HR", "Kenya", "KRA", "PAYE", "NSSF", "SHIF", "payroll automation"],
};

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={cn("min-h-screen bg-white flex flex-col", geist.variable)}>
      <PublicHeader />
      <main className="flex-1">{children}</main>
      <PublicFooter />
    </div>
  );
}
