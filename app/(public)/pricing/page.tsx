"use client";

import { Check, Zap, Building, Crown } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import Link from "next/link";

const plans = [
  {
    name: "Starter",
    icon: Zap,
    price: "KES 2,000",
    period: "/month",
    description: "Perfect for small teams starting with payroll",
    features: [
      "Up to 25 employees",
      "Payroll processing",
      "KRA & NSSF compliance",
      "Payslip generation",
      "Basic attendance",
      "Email support",
    ],
    cta: "Start Free Trial",
    href: "/sign-up",
    popular: false,
  },
  {
    name: "Professional",
    icon: Building,
    price: "KES 5,000",
    period: "/month",
    description: "For growing businesses with advanced needs",
    features: [
      "Up to 100 employees",
      "Everything in Starter",
      "Advanced reporting",
      "Leave management",
      "Document storage",
      "API access",
      "Priority support",
    ],
    cta: "Start Free Trial",
    href: "/sign-up",
    popular: true,
  },
  {
    name: "Enterprise",
    icon: Crown,
    price: "Custom",
    period: "",
    description: "For large organizations with custom requirements",
    features: [
      "Unlimited employees",
      "Everything in Professional",
      "Custom integrations",
      "Dedicated account manager",
      "SLA guarantee",
      "On-premise option",
      "Custom development",
    ],
    cta: "Contact Sales",
    href: "/contact",
    popular: false,
  },
];

const faqs = [
  {
    q: "Can I change plans later?",
    a: "Yes. Upgrade or downgrade anytime. Changes take effect immediately and billing is prorated.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept M-PESA, credit/debit cards, and bank transfers for annual plans.",
  },
  {
    q: "Is there a setup fee?",
    a: "No setup fees for any plan. Start your free trial immediately without a credit card.",
  },
  {
    q: "What happens after the free trial?",
    a: "After 14 days, you'll be automatically enrolled in your selected plan. Cancel anytime during trial.",
  },
  {
    q: "Do you offer custom payroll configurations?",
    a: "Yes. Enterprise plan includes custom payroll rules, multiple currencies, and dedicated implementation.",
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">Simple, transparent pricing</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Choose the plan that fits your business. All plans include a 14-day free trial. No hidden fees.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, i) => {
            const Icon = plan.icon;
            return (
              <Card key={i} className={`flex flex-col ${plan.popular ? "border-blue-500 shadow-xl scale-105" : "border-slate-200"}`}>
                {plan.popular && <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600">Most Popular</Badge>}
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`p-2 rounded-lg ${plan.popular ? "bg-blue-100" : "bg-slate-100"}`}>
                      <Icon className={`w-5 h-5 ${plan.popular ? "text-blue-600" : "text-slate-600"}`} />
                    </div>
                    <CardTitle className="text-xl">{plan.name}</CardTitle>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-slate-900">{plan.price}</span>
                    <span className="text-slate-500">{plan.period}</span>
                  </div>
                  <p className="text-sm text-slate-600 mt-2">{plan.description}</p>
                </CardHeader>
                <CardContent className="flex-1">
                  <ul className="space-y-3">
                    {plan.features.map((feature, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm">
                        <Check className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                        <span className="text-slate-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="pt-4">
                  <Link href={plan.href} className="w-full">
                    <Button variant={plan.popular ? "default" : "outline"} size="lg" className="w-full">
                      {plan.cta}
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            );
          })}
        </div>

        {/* FAQ */}
        <div className="mt-20 max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <div key={i} className="border-b border-slate-200 pb-6">
                <h3 className="font-semibold text-slate-900 mb-2">{faq.q}</h3>
                <p className="text-slate-600 text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
