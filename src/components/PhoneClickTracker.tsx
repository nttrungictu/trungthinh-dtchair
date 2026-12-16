"use client";

import { useEffect } from "react";
import { GTM_ID, trackPhoneClick } from "@/lib/gtm";

/** Đẩy `phone_click` khi bấm bất kỳ liên kết tel: trên trang. */
export function PhoneClickTracker() {
  useEffect(() => {
    if (!GTM_ID) return;
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element | null)?.closest?.('a[href^="tel:"]')) trackPhoneClick();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
