import { getCurrentDbUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";

// Simple: this is an RSC — getCurrentDbUser runs server-side only
export default async function DashboardPage() {
  // getCurrentDbUser() calls @clerk/nextjs/server + prisma — both server-only ✓
  const user = await getCurrentDbUser();
  
  if (!user) {
    redirect("/sign-in");
  }

  const KPI_LABELS: Record<string, string> = {
    SUPER_ADMIN: "Super Admin",
    HR_ADMIN: "HR Admin",
    FINANCE: "Finance",
    MANAGER: "Manager",
    EMPLOYEE: "Employee",
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* Header */}
      <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <h1 className="text-xl font-bold text-slate-900">
            {KPI_LABELS[user.role] ?? user.role} Dashboard
          </h1>
          <span className="text-slate-400">|</span>
          <p className="text-slate-500 text-sm">{user.name}</p>
        </div>
        <Link 
          href="/sign-in"
          className="text-sm text-blue-600 hover:text-blue-700 font-medium"
        >
          Sign out
        </Link>
      </header>

      {/* Main content */}
      <main className="flex-1 p-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Status card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <p className="text-slate-600 mb-2">You are signed in as</p>
            <p className="text-2xl font-bold text-slate-900">{user.name}</p>
            <p className="text-slate-500">{user.email}</p>
            <div className="mt-4 inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
              {user.role.replace("_", " ")}
            </div>
          </div>

          {/* Quick links by role */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-4">Quick Access</h2>
            <QuickLinks role={user.role} />
          </div>
        </div>
      </main>
    </div>
  );
}

function QuickLinks({ role }: { role: string }) {
  const isFinance = role === "SUPER_ADMIN" || role === "FINANCE";
  const ishr = role === "SUPER_ADMIN" || role === "HR_ADMIN" || role === "MANAGER";
  const all = isFinance && ishr;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {ishr && [
        <Link key="employees" href="/employees" className="p-4 bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 rounded-xl text-center transition-colors">
          <p className="font-semibold text-slate-800">Employees</p>
          <p className="text-xs text-slate-500 mt-1">Manage staff</p>
        </Link>,
        <Link key="departments" href="/departments" className="p-4 bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 rounded-xl text-center transition-colors">
          <p className="font-semibold text-slate-800">Departments</p>
          <p className="text-xs text-slate-500 mt-1">Org structure</p>
        </Link>,
        <Link key="leave" href="/leave" className="p-4 bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 rounded-xl text-center transition-colors">
          <p className="font-semibold text-slate-800">Leave</p>
          <p className="text-xs text-slate-500 mt-1">Requests & balances</p>
        </Link>,
        <Link key="attendance" href="/attendance" className="p-4 bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 rounded-xl text-center transition-colors">
          <p className="font-semibold text-slate-800">Attendance</p>
          <p className="text-xs text-slate-500 mt-1">Clock-in / history</p>
        </Link>,
      ]}
      {(all || isFinance) && [
        <Link key="payroll" href="/payroll" className="p-4 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-xl text-center transition-colors">
          <p className="font-semibold text-blue-800">Run Payroll</p>
          <p className="text-xs text-blue-500 mt-1">Process salaries</p>
        </Link>,
        <Link key="wallet" href="/wallet" className="p-4 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-xl text-center transition-colors">
          <p className="font-semibold text-emerald-800">Wallet</p>
          <p className="text-xs text-emerald-500 mt-1">Advances & top-ups</p>
        </Link>,
      ]}
    </div>
  );
}
