"use client";

import { useEffect } from "react";
import { captureAttribution } from "@/lib/attribution";

/** Lưu gclid/UTM từ URL ngay khi vào trang để gửi kèm đơn. */
export function AttributionInit() {
  useEffect(() => {
    captureAttribution(window.location.search);
  }, []);
  return null;
}
