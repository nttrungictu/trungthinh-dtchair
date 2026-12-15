/**
 * Google tag (gtag.js) cho Google Ads. Chỉ hoạt động khi đặt NEXT_PUBLIC_GOOGLE_ADS_ID.
 * Không gửi dữ liệu cá nhân (tên, SĐT, địa chỉ) — chỉ gửi mã đơn để chống đếm trùng.
 */
export const ADS_ID_PATTERN = /^AW-\d{6,}$/;

const rawId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ?? "";
export const ADS_ID = ADS_ID_PATTERN.test(rawId) ? rawId : "";

type ConversionKind = "lead" | "call";

const LABELS: Record<ConversionKind, string | undefined> = {
  lead: process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL,
  call: process.env.NEXT_PUBLIC_GOOGLE_ADS_CALL_LABEL,
};

/** `AW-123456789/AbCdEf` hoặc null nếu chưa cấu hình. */
export function sendToFor(adsId: string, label: string | undefined): string | null {
  const clean = label?.trim();
  return adsId && clean && /^[\w-]+$/.test(clean) ? `${adsId}/${clean}` : null;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackConversion(kind: ConversionKind, extra: Record<string, unknown> = {}): void {
  if (typeof window === "undefined" || !window.gtag) return;
  const sendTo = sendToFor(ADS_ID, LABELS[kind]);
  if (!sendTo) return;
  window.gtag("event", "conversion", { send_to: sendTo, ...extra });
}
