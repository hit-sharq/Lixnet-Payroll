"use client";

import { useState } from "react";
import { Send, MapPin, Phone, Mail, Clock, CheckCircle } from "lucide-react";
import { Card, CardContent } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Textarea } from "@/app/components/ui/textarea";
import { Label } from "@/app/components/ui/label";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await new Promise((r) => setTimeout(r, 500));
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">Get in touch</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Have a question about Lumyn? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
            <Card className="border-slate-200">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center shrink-0"><MapPin className="w-5 h-5 text-blue-600" /></div>
                  <div>
                    <h3 className="font-semibold text-slate-900">Office</h3>
                    <p className="text-sm text-slate-600 mt-1">
                      Lumyn Technologies<br />
                      4th Floor, Delta Corner<br />
                      Upper Hill, Nairobi, Kenya
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-slate-200">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center shrink-0"><Phone className="w-5 h-5 text-blue-600" /></div>
                  <div>
                    <h3 className="font-semibold text-slate-900">Phone</h3>
                    <p className="text-sm text-slate-600 mt-1">+254 700 000 000</p>
                    <p className="text-sm text-slate-600">Mon–Fri, 9am–5pm EAT</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-slate-200">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center shrink-0"><Mail className="w-5 h-5 text-blue-600" /></div>
                  <div>
                    <h3 className="font-semibold text-slate-900">Email</h3>
                    <p className="text-sm text-slate-600 mt-1">support@lumyn.co.ke</p>
                    <p className="text-sm text-slate-600">sales@lumyn.co.ke</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-2">
            <Card className="border-slate-200">
              <CardContent className="p-6 sm:p-8">
                {submitted ? (
                  <div className="text-center py-12">
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">Thank you!</h3>
                    <p className="text-slate-600">We've received your message and will get back to you shortly.</p>
                    <Button variant="outline" className="mt-6" onClick={() => setSubmitted(false)}>Send another message</Button>
                  </div>
                ) : (
                  <>
                    <h2 className="text-2xl font-bold text-slate-900 mb-6">Send us a message</h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <Label htmlFor="name">Full name</Label>
                          <Input id="name" name="name" required placeholder="joshua" />
                        </div>
                        <div>
                          <Label htmlFor="email">Email</Label>
                          <Input id="email" name="email" type="email" required placeholder="joshua@company.co.ke" />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="company">Company (optional)</Label>
                        <Input id="company" name="company" placeholder="Your Company Ltd" />
                      </div>
                      <div>
                        <Label htmlFor="subject">Subject</Label>
                        <Input id="subject" name="subject" required placeholder="How can we help?" />
                      </div>
                      <div>
                        <Label htmlFor="message">Message</Label>
                        <Textarea id="message" name="message" required rows={6} placeholder="Tell us about your needs..." />
                      </div>
                      <Button type="submit" size="lg" className="w-full sm:w-auto">
                        <Send className="w-4 h-4 mr-2" /> Send Message
                      </Button>
                    </form>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
