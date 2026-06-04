
import type { Metadata } from "next";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { ErrorBoundary } from "@/lib/error-boundary";
import { Providers } from "@/providers";
import { FontClassInjector } from "@/components/font-class-injector";

export const metadata: Metadata = {
  icons: {
    icon: "/favicon.ico",
  },
  title: "Lumyn Payroll - HR & Payroll Management",
  description: "Modern HR and Payroll Management Platform for Kenyan SMBs",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <FontClassInjector />
        <ClerkProvider>
          <Providers>
            <ErrorBoundary
              fallback={
                <div className="min-h-screen flex items-center justify-center">
                  Something went wrong.{" "}
                  <a href="/sign-in" className="underline">
                    Go to login
                  </a>
                </div>
              }
            >
              {children}
            </ErrorBoundary>
          </Providers>
        </ClerkProvider>
      </body>
    </html>
  );
}