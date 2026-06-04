import { Card, CardContent } from "@/app/components/ui/card";
import Link from "next/link";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-8">Privacy Policy</h1>
        <div className="prose prose-slate max-w-none">
          <p className="text-slate-600 mb-6">Last updated: {new Date().toLocaleDateString()}</p>
          <section className="mb-8"><h2 className="text-2xl font-semibold text-slate-900 mb-4">1. Information We Collect</h2><p className="text-slate-600">We collect information you provide (employee data, company details) and automatic data (usage logs, IP address).</p></section>
          <section className="mb-8"><h2 className="text-2xl font-semibold text-slate-900 mb-4">2. How We Use Your Data</h2><p className="text-slate-600 mb-2">We use your data to:</p><ul className="list-disc pl-6 text-slate-600 space-y-2"><li>Provide and improve our services</li><li>Process payroll and generate compliance reports</li><li>Send important notifications and updates</li><li>Analyze usage to enhance user experience</li></ul></section>
          <section className="mb-8"><h2 className="text-2xl font-semibold text-slate-900 mb-4">3. Data Storage & Security</h2><p className="text-slate-600">Your data is stored on secure servers in compliance with Kenya's Data Protection Act. We use encryption, access controls, and regular security audits.</p></section>
          <section className="mb-8"><h2 className="text-2xl font-semibold text-slate-900 mb-4">4. Data Sharing</h2><p className="text-slate-600">We do not sell your data. We may share with third-party service providers (payment processors, email services) under strict confidentiality. We may disclose data if required by law.</p></section>
          <section className="mb-8"><h2 className="text-2xl font-semibold text-slate-900 mb-4">5. Your Rights</h2><p className="text-slate-600 mb-2">You have the right to:</p><ul className="list-disc pl-6 text-slate-600 space-y-2"><li>Access your personal data</li><li>Correct inaccurate data</li><li>Request data deletion</li><li>Export your data</li><li>Opt-out of marketing communications</li></ul></section>
          <section className="mb-8"><h2 className="text-2xl font-semibold text-slate-900 mb-4">6. Data Retention</h2><p className="text-slate-600">We retain your data as long as your account is active or as needed to provide services. You may request earlier deletion.</p></section>
          <section className="mb-8"><h2 className="text-2xl font-semibold text-slate-900 mb-4">7. Children's Privacy</h2><p className="text-slate-600">Our service is not directed at children under 18. We do not knowingly collect data from minors.</p></section>
          <section className="mb-8"><h2 className="text-2xl font-semibold text-slate-900 mb-4">8. International Transfers</h2><p className="text-slate-600">Your data may be processed in servers outside Kenya. We ensure adequate protection standards are maintained.</p></section>
          <section><h2 className="text-2xl font-semibold text-slate-900 mb-4">9. Contact Us</h2><p className="text-slate-600">Questions about privacy? Contact our Data Protection Officer at <Link href="mailto:dpo@lumyn.co.ke" className="text-blue-600 hover:underline">dpo@lumyn.co.ke</Link>.</p></section>
        </div>
        <div className="mt-12 pt-8 border-t border-slate-200">
          <Link href="/terms" className="text-blue-600 hover:underline text-sm">View Terms of Service</Link>
        </div>
      </div>
    </div>
  );
}
