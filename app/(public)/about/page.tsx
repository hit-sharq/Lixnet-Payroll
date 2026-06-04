import { Users, Target, Heart, Globe, Award, BookOpen } from "lucide-react";
import { Card, CardContent } from "@/app/components/ui/card";
import Link from "next/link";
import { Button } from "@/app/components/ui/button";

const values = [
  {
    icon: Target,
    title: "Our Mission",
    text: "To empower Kenyan businesses with affordable, compliant, and easy-to-use HR and payroll technology.",
  },
  {
    icon: Users,
    title: "Customer-First",
    text: "Every feature we build starts with listening to our customers' needs and challenges.",
  },
  {
    icon: Heart,
    title: "Built with Purpose",
    text: "We're building tools that help businesses thrive and create jobs across Kenya.",
  },
  {
    icon: Globe,
    title: "Local Expertise",
    text: "Built by Kenyans, for Kenyans. We understand local tax laws, M-PESA, and business culture.",
  },
];

const milestones = [
  { year: "2023", event: "Lumyn founded by payroll and HR experts" },
  { year: "2024", event: "First 100 customers; KRA compliance certified" },
  { year: "2025", event: "Mobile app launched; 500+ active businesses" },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-b from-blue-50 to-white py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">About Lumyn</h1>
          <p className="text-lg text-slate-600">
            We're on a mission to simplify HR and payroll for Kenyan businesses.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Our Story</h2>
          <p className="text-slate-600 mb-4">
            Lumyn was born from a simple observation: payroll in Kenya is complicated. Small and medium
            businesses face steep fines for non-compliance, spend days every month on manual calculations,
            and struggle to keep up with ever-changing tax regulations from KRA, NSSF, and SHIF.
          </p>
          <p className="text-slate-600 mb-4">
            We assembled a team of payroll experts, software engineers, and compliance specialists to
            build a solution that's powerful enough for large enterprises but simple enough for small
            business owners. The result is Lumyn — an all-in-one HR and payroll platform built
            specifically for the Kenyan market.
          </p>
          <p className="text-slate-600">
            Today, we serve over 500 businesses across Kenya, processing millions in payroll every
            month and ensuring our customers stay compliant with zero effort.
          </p>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => {
              const Icon = value.icon;
              return (
                <Card key={i} className="border-slate-200">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">{value.title}</h3>
                    <p className="text-sm text-slate-600">{value.text}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">Our Journey</h2>
          <div className="space-y-8">
            {milestones.map((milestone, i) => (
              <div key={i} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                    {milestone.year.slice(-2)}
                  </div>
                  {i < milestones.length - 1 && <div className="w-0.5 h-full bg-slate-300 my-2" />}
                </div>
                <div className="pb-8">
                  <p className="text-sm text-blue-600 font-medium">{milestone.year}</p>
                  <p className="text-slate-700">{milestone.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">Ready to work with us?</h2>
          <p className="text-blue-100 mb-6">Join hundreds of Kenyan businesses already using Lumyn.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/sign-up">
              <Button size="lg" variant="secondary">Start Free Trial</Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="ghost" className="text-white border-white hover:bg-white/10">Get in Touch</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
