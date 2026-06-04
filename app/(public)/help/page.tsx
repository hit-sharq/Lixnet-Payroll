import { Search, Book, MessageCircle, Video, Phone, Mail } from "lucide-react";
import { Input } from "@/app/components/ui/input";
import { Button } from "@/app/components/ui/button";
import { Card, CardContent } from "@/app/components/ui/card";
import Link from "next/link";

const helpTopics = [
  {
    icon: Book,
    title: "Documentation",
    description: "Comprehensive guides and API references",
    link: "/docs",
  },
  {
    icon: Video,
    title: "Video Tutorials",
    description: "Step-by-step video walkthroughs",
    link: "/tutorials",
  },
  {
    icon: MessageCircle,
    title: "Community Forum",
    description: "Connect with other Lumyn users",
    link: "/community",
  },
  {
    icon: Phone,
    title: "Schedule a Call",
    description: "Book a one-on-one demo or support call",
    link: "/schedule",
  },
];

const faqs = [
  {
    q: "How do I set up payroll for the first time?",
    a: "Start by adding your company details, then employees, and finally run your first payroll from the Payroll page. Our onboarding wizard guides you through each step.",
  },
  {
    q: "How do I add employees to the system?",
    a: "Go to Employees > Add Employee. Fill in the required fields (name, email, department, job title, basic salary) and save. You can also bulk import via CSV.",
  },
  {
    q: "How is tax calculated?",
    a: "Lumyn automatically calculates PAYE using KRA rates, NSSF (6%), SHIF (KES 500 minimum), and Housing Levy (1.5%). Calculations update in real-time as you enter data.",
  },
  {
    q: "Can I customize salary components?",
    a: "Yes. Go to Settings > Payroll to configure allowances, deductions, and benefit types specific to your organization.",
  },
  {
    q: "How do I process leave requests?",
    a: "Employees submit leave requests from their dashboard. Managers receive notifications and can approve/reject with one click. Leave balances update automatically.",
  },
  {
    q: "Is my data secure?",
    a: "Absolutely. We use bank-grade encryption, regular backups, and comply with Kenya's Data Protection Act. Your data never leaves Kenya without consent.",
  },
];

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-white py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">How can we help?</h1>
          <div className="max-w-xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <Input placeholder="Search for help articles..." className="pl-12 py-6 text-lg" />
            </div>
          </div>
        </div>

        {/* Help Categories */}
        <section className="mb-20">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Explore Help Topics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {helpTopics.map((topic, i) => {
              const Icon = topic.icon;
              return (
                <Link key={i} href={topic.link}>
                  <Card className="border-slate-200 hover:shadow-lg transition-shadow cursor-pointer h-full">
                    <CardContent className="p-6 flex flex-col h-full">
                      <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center mb-4">
                        <Icon className="w-6 h-6 text-blue-600" />
                      </div>
                      <h3 className="text-lg font-semibold text-slate-900 mb-2">{topic.title}</h3>
                      <p className="text-slate-600 text-sm flex-1">{topic.description}</p>
                      <span className="text-blue-600 text-sm mt-4">Learn more →</span>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <Card key={i} className="border-slate-200">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-slate-900 mb-2">{faq.q}</h3>
                  <p className="text-slate-600">{faq.a}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Still need help */}
        <section className="mt-20 text-center bg-slate-50 rounded-2xl p-8 border border-slate-200">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Still need help?</h2>
          <p className="text-slate-600 mb-6">Our support team is available Monday to Friday, 9am–5pm EAT.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="mailto:support@lumyn.co.ke">
              <Button variant="default" size="lg">
                <Mail className="w-4 h-4 mr-2" /> Email Support
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" size="lg">Contact Us</Button>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
