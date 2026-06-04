import Link from "next/link";
import { Zap, Calculator, Users, Clock, FileCheck, BarChart3, Shield, ArrowRight, CheckCircle2, Stars } from "lucide-react";
import { Button } from "@/app/components/ui/button";

const features = [
  {
    title: "Payroll Management",
    icon: Calculator,
    color: "from-blue-500 to-blue-600",
    desc: "Automated payroll processing with Kenyan tax laws pre-configured — PAYE, NSSF, SHIF, and Housing Levy calculated for every employee.",
    items: ["Auto-generated payslips", "One-click payroll runs", "Bank & M-Pesa disbursement", "Payroll export (Excel/PDF)"],
  },
  {
    title: "HR Management",
    icon: Users,
    color: "from-purple-500 to-purple-600",
    desc: "Full employee lifecycle — from onboarding to offboarding. Centralize contracts, certifications, and progression history.",
    items: ["Employee self-service portal", "Org chart & department views", "KRA/NSSF/NHIF tracking", "Document management"],
  },
  {
    title: "Attendance & Clock-in",
    icon: Clock,
    color: "from-amber-500 to-amber-600",
    desc: "Track work hours accurately with clock-in/clock-out, overtime computation, and real-time attendance dashboards.",
    items: ["GPS-verified clock-in", "Overtime auto-calculation", "Shift scheduling", "Late/absent marking"],
  },
  {
    title: "Leave Management",
    icon: FileCheck,
    color: "from-emerald-500 to-emerald-600",
    desc: "Streamline leave requests, approvals, and balance tracking. Supports annual, sick, maternity, paternity, and custom leave types.",
    items: ["Employee leave calendar", "Approval workflows", "Balance auto-deduction", "Leave policy builder"],
  },
  {
    title: "Compliance & Reporting",
    icon: BarChart3,
    color: "from-red-500 to-red-600",
    desc: "Stay compliant with KRA, NSSF, and SHIF filing deadlines. Generate real reports, not spreadsheets, for true business insight.",
    items: ["KRA PAYE filing exports", "NSSF & SHIF compliance alerts", "Custom report builder", "Financial trend dashboards"],
  },
  {
    title: "Wallet & Salary Advances",
    icon: Shield,
    color: "from-teal-500 to-teal-600",
    desc: "Employees get a digital wallet for advances and refunds. Employers disburse with bank-grade security and full audit trails.",
    items: ["Pesapal top-up integration", "Request salary advances", "Wallet transaction history", "Admin-approved disbursement"],
  },
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-white">
      <main>
        {/* Hero */}
        <section className="pt-20 pb-16 px-4 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-500/10 border border-blue-500/30 rounded-full text-blue-400 text-sm mb-6">
              <Stars className="w-4 h-4" />
              Built for Kenyan businesses
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
              Everything You Need to Run Payroll
            </h1>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
              From attendance to wallet top-ups — one platform covers the full HR-to-payroll lifecycle, purpose-built for Kenyan companies.
            </p>
          </div>
        </section>

        {/* Feature Grid */}
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto space-y-16">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="grid md:grid-cols-2 gap-10 items-center">
                  <div>
                    <div className={`inline-flex p-3 rounded-2xl bg-gradient-to-br ${feature.color} mb-5`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">{feature.title}</h2>
                    <p className="text-slate-600 leading-relaxed mb-6">{feature.desc}</p>
                    <ul className="space-y-3">
                      {feature.items.map((item) => (
                        <li key={item} className="flex items-center gap-3 text-slate-700">
                          <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className={`bg-gradient-to-br ${feature.color} rounded-3xl h-64 flex items-center justify-center`}>
                    <Icon className="w-24 h-24 text-white/20" />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-4 bg-slate-50">
          <div className="max-w-3xl mx-auto text-center">
            <Zap className="w-12 h-12 text-blue-600 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Ready to simplify your payroll?</h2>
            <p className="text-slate-600 mb-8">Join 500+ Kenyan businesses using Lumyn Payroll today.</p>
            <Link
              href="/sign-up"
              className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/25"
            >
              Start Free Trial
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
