import { Card, CardContent } from "@/app/components/ui/card";
import Link from "next/link";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-8">Terms of Service</h1>
        <div className="prose prose-slate max-w-none">
          <p className="text-slate-600 mb-6">Last updated: {new Date().toLocaleDateString()}</p>
          <section className="mb-8"><h2 className="text-2xl font-semibold text-slate-900 mb-4">1. Agreement to Terms</h2><p className="text-slate-600">By accessing or using Lumyn Payroll, you agree to be bound by these Terms of Service and all applicable laws and regulations.</p></section>
          <section className="mb-8"><h2 className="text-2xl font-semibold text-slate-900 mb-4">2. Description of Service</h2><p className="text-slate-600">Lumyn provides cloud-based HR and payroll management software for businesses operating in Kenya.</p></section>
          <section className="mb-8"><h2 className="text-2xl font-semibold text-slate-900 mb-4">3. Accounts & Security</h2><p className="text-slate-600 mb-2">You are responsible for:</p><ul className="list-disc pl-6 text-slate-600 space-y-2"><li>Maintaining confidentiality of your account credentials</li><li>All activities under your account</li><li>Ensuring all employee data is accurate and lawful</li></ul></section>
          <section className="mb-8"><h2 className="text-2xl font-semibold text-slate-900 mb-4">4. Acceptable Use</h2><p className="text-slate-600 mb-2">You agree not to:</p><ul className="list-disc pl-6 text-slate-600 space-y-2"><li>Use the Service for any illegal purpose</li><li>Attempt to gain unauthorized access</li><li>Interfere with other users' use</li><li>Upload malicious code</li><li>Reverse engineer our software</li></ul></section>
          <section className="mb-8"><h2 className="text-2xl font-semibold text-slate-900 mb-4">5. Data & Privacy</h2><p className="text-slate-600">We take data privacy seriously. Your data is protected according to our Privacy Policy.</p></section>
          <section className="mb-8"><h2 className="text-2xl font-semibold text-slate-900 mb-4">6. Payment & Billing</h2><p className="text-slate-600">Subscription fees are billed monthly or annually. Cancel anytime from your account settings.</p></section>
          <section className="mb-8"><h2 className="text-2xl font-semibold text-slate-900 mb-4">7. Limitation of Liability</h2><p className="text-slate-600">Lumyn is provided "as is" without warranties. Our total liability is limited to the amount paid in the past 12 months.</p></section>
          <section className="mb-8"><h2 className="text-2xl font-semibold text-slate-900 mb-4">8. Compliance</h2><p className="text-slate-600">You are responsible for ensuring your use of Lumyn complies with Kenyan Data Protection Act, Income Tax Act, and NSSF/SHIF regulations.</p></section>
          <section className="mb-8"><h2 className="text-2xl font-semibold text-slate-900 mb-4">9. Changes to Terms</h2><p className="text-slate-600">We may update these terms. We will notify you of significant changes via email or through the platform.</p></section>
          <section><h2 className="text-2xl font-semibold text-slate-900 mb-4">10. Contact</h2><p className="text-slate-600">Questions? Contact us at <Link href="mailto:legal@lumyn.co.ke" className="text-blue-600 hover:underline">legal@lumyn.co.ke</Link>.</p></section>
        </div>
        <div className="mt-12 pt-8 border-t border-slate-200"><Link href="/privacy" className="text-blue-600 hover:underline text-sm">View Privacy Policy</Link></div>
      </div>
    </div>
  );
}
