"use client";

import { useEffect } from "react";
import { trackConversion } from "@/components/analytics";

export function ConversionPing({ leadNo, category }: { leadNo: string; category: string }) {
  useEffect(() => {
    trackConversion(leadNo, category);
  }, [leadNo, category]);
  return null;
}
