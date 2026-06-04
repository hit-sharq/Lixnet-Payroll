import Link from "next/link";
import { Zap, Shield, BarChart3, Users, Clock, FileText, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Card, CardContent } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";

const features = [
  {
    icon: Zap,
    title: "Automated Payroll",
    description: "Calculate PAYE, NSSF, SHIF, Housing Levy automatically. One-click payroll runs.",
    details: [
      "KRA-compliant tax calculations",
      "Payslip generation & email",
      "Bank & M-PESA disbursement",
      "Full audit trail",
    ],
  },
  {
    icon: Shield,
    title: "Compliance Made Easy",
    description: "Never miss a deadline. Automatically generate iTax, NSSF, and SHIF submissions.",
    details: [
      "iTax PAYE return generation",
      "NSSF/ SHIF submission exports",
      "Compliance deadline reminders",
      "Audit-ready reports",
    ],
  },
  {
    icon: BarChart3,
    title: "Rich Analytics",
    description: "Visualize payroll costs, headcount trends, and compliance status in real-time.",
    details: [
      "Payroll cost trends by month",
      "Department headcount breakdown",
      "Employee cost analysis",
      "Custom report builder",
    ],
  },
  {
    icon: Users,
    title: "HR Management",
    description: "Centralized employee profiles with document storage and role management.",
    details: [
      "Complete employee lifecycle",
      "Contract & document storage",
      "Role & permission controls",
      "Organization chart view",
    ],
  },
  {
    icon: Clock,
    title: "Attendance & Time",
    description: "Track clock-in/out, overtime, and leave with flexible policies.",
    details: [
      "Mobile & web clock-in",
      "GPS location verification",
      "Overtime calculations",
      "Shift scheduling",
    ],
  },
  {
    icon: FileText,
    title: "Leave Management",
    description: "Custom leave policies, multi-level approvals, and balance tracking.",
    details: [
      "Configurable leave types",
      "Approval workflows",
      "Carry-over rules",
      "Team calendar view",
    ],
  },
];

const stats = [
  { label: "Active Companies", value: "500+", accent: "from-blue-500 to-cyan-400" },
  { label: "Employees Processed", value: "50,000+", accent: "from-violet-500 to-purple-400" },
  { label: "Payroll Runs/Month", value: "10,000+", accent: "from-emerald-500 to-teal-400" },
  { label: "Hours Saved Monthly", value: "10,000+", accent: "from-amber-500 to-orange-400" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] bg-blue-400/20 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-[-15%] right-[-5%] w-[600px] h-[600px] bg-violet-400/20 rounded-full blur-[140px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-tr from-blue-500/10 via-transparent to-violet-500/10 rounded-full blur-[100px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-32">
          <div className="text-center max-w-5xl mx-auto">
            <Badge variant="secondary" className="mb-8 px-4 py-1.5 text-sm font-semibold bg-blue-50 text-blue-700 border-blue-200 rounded-full shadow-sm">
              <Sparkles className="w-4 h-4 mr-2 text-blue-500" />
              ✓ SHIF & Housing Levy Compliant
            </Badge>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.1] mb-8">
              Payroll & HR built for{" "}
              <span className="relative inline-block">
                <span className="relative z-10 bg-gradient-to-r from-blue-600 via-violet-600 to-blue-600 bg-clip-text text-transparent">
                  Kenyan businesses
                </span>
                <span className="absolute bottom-1 left-0 right-0 h-3 bg-blue-200/40 rounded-full -z-0 blur-md" />
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 mb-10 leading-relaxed max-w-3xl mx-auto">
              Automate payroll, manage employees, track attendance, and stay fully compliant with Kenyan tax laws. Everything you need in one integrated platform.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/sign-up">
                <Button
                  size="lg"
                  className="w-full sm:w-auto text-base px-8 h-12 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white shadow-xl shadow-blue-600/20 hover:shadow-blue-600/40 hover:-translate-y-0.5 transition-all duration-200"
                >
                  Start Free Trial
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Link href="/features">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto text-base px-8 h-12 rounded-2xl border-2 border-slate-200 hover:border-slate-300 bg-white/60 backdrop-blur hover:bg-white"
                >
                  View Demo
                </Button>
              </Link>
            </div>
            <p className="mt-5 text-sm text-slate-500">No credit card required • 14-day free trial • Cancel anytime</p>
          </div>

          {/* Dashboard Preview */}
          <div className="mt-20 relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/20 via-violet-500/20 to-blue-500/20 rounded-[2rem] blur-2xl" />
            <div className="relative rounded-3xl border border-slate-200/80 bg-white/80 backdrop-blur-xl shadow-2xl overflow-hidden">
              <div className="flex items-center gap-2.5 px-5 py-4 border-b border-slate-100 bg-slate-50/50">
                <div className="w-3.5 h-3.5 rounded-full bg-red-400 shadow-sm" />
                <div className="w-3.5 h-3.5 rounded-full bg-amber-400 shadow-sm" />
                <div className="w-3.5 h-3.5 rounded-full bg-green-400 shadow-sm" />
                <span className="ml-3 text-xs font-medium text-slate-500">Lumyn Dashboard</span>
              </div>
              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    { title: "Total Employees", value: "248", change: "+12 this month", positive: true, icon: Users },
                    { title: "Payroll This Month", value: "KES 12.4M", change: "+2.3% vs last", positive: true, icon: Zap },
                    { title: "Compliance Status", value: "Compliant", change: "All filings current", positive: true, icon: Shield },
                  ].map((stat, i) => (
                    <div
                      key={i}
                      className="group relative p-5 rounded-2xl bg-gradient-to-br from-white to-slate-50 border border-slate-200/80 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                          <stat.icon className="w-5 h-5 text-blue-600" />
                        </div>
                        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${stat.positive ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
                          {stat.change}
                        </span>
                      </div>
                      <p className="text-sm text-slate-500 mb-1">{stat.title}</p>
                      <p className="text-3xl font-bold text-slate-900 tracking-tight">{stat.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative py-20 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/30 via-slate-900 to-slate-900" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
            {stats.map((stat, i) => (
              <div key={i} className="text-center group">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${stat.accent} mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <span className="text-2xl font-extrabold text-white">{stat.value[0]}</span>
                </div>
                <p className="text-3xl sm:text-4xl font-extrabold text-white mb-1">{stat.value}</p>
                <p className="text-slate-400 text-sm font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <Badge variant="secondary" className="mb-4 px-3 py-1 text-xs font-semibold bg-slate-100 text-slate-600 rounded-full">
              Features
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-5 tracking-tight">
              Everything you need to manage HR & Payroll
            </h2>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
              From payroll calculations to compliance reporting, Lumyn handles it all. Built for Kenyan businesses of every size.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={i}
                  className="relative group border-0 bg-gradient-to-br from-white to-slate-50 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-violet-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <CardContent className="relative p-7">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center mb-5 shadow-lg shadow-blue-500/20 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                    <p className="text-slate-500 text-sm mb-5 leading-relaxed">{feature.description}</p>
                    <ul className="space-y-2.5">
                      {feature.details.map((detail, j) => (
                        <li key={j} className="flex items-start gap-2.5 text-sm text-slate-600">
                          <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-500/20 via-transparent to-transparent" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur border border-white/10 rounded-full text-blue-200 text-sm font-medium mb-8">
            <Sparkles className="w-4 h-4" />
            Start your 14-day free trial
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-6 tracking-tight">
            Ready to simplify your payroll?
          </h2>
          <p className="text-lg text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed">
            Join 500+ companies across Kenya using Lumyn. Start your free trial today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/sign-up">
              <Button
                size="lg"
                className="w-full sm:w-auto text-base px-10 h-12 rounded-2xl bg-white text-blue-700 font-bold hover:bg-blue-50 shadow-2xl shadow-blue-900/20 hover:-translate-y-0.5 transition-all duration-200"
              >
                Get Started Free
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                size="lg"
                variant="ghost"
                className="w-full sm:w-auto text-base px-10 h-12 rounded-2xl text-white border border-white/20 hover:bg-white/10 backdrop-blur"
              >
                Contact Sales
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
