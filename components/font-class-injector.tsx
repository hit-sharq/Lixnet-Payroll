"use client";

import { cn } from "@/lib/utils";
import { Geist } from "next/font/google";
import { useMemo, useEffect } from "react";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

export function FontClassInjector() {
  const className = useMemo(() => cn("font-sans", geist.variable), []);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.className = cn(
        document.documentElement.className,
        className
      );
    }
  }, [className]);

  return null;
}
