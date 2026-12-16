/**
 * Đo lường Google Ads, hai cách (GTM được ưu tiên nếu đặt cả hai, tránh đếm trùng):
 *  - NEXT_PUBLIC_GTM_ID (GTM-XXXX): nạp container GTM, trang chỉ đẩy sự kiện vào dataLayer
 *    (`lead_submit`, `phone_click`); tag chuyển đổi cấu hình trong GTM.
 *  - NEXT_PUBLIC_GOOGLE_ADS_ID (AW-…): nạp gtag.js trực tiếp và gửi chuyển đổi theo nhãn.
 * Không gửi dữ liệu cá nhân (tên, SĐT, địa chỉ) — chỉ gửi mã đơn để chống đếm trùng.
 */
export const GTM_ID_PATTERN = /^GTM-[A-Z0-9]{4,}$/;
const rawGtm = process.env.NEXT_PUBLIC_GTM_ID ?? "";
export const GTM_ID = GTM_ID_PATTERN.test(rawGtm) ? rawGtm : "";

export const ADS_ID_PATTERN = /^AW-\d{6,}$/;

const rawId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ?? "";
export const ADS_ID = !GTM_ID && ADS_ID_PATTERN.test(rawId) ? rawId : "";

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

const GTM_EVENTS: Record<ConversionKind, string> = { lead: "lead_submit", call: "phone_click" };

export function trackConversion(kind: ConversionKind, extra: Record<string, unknown> = {}): void {
  if (typeof window === "undefined") return;
  if (GTM_ID) {
    (window.dataLayer ??= []).push({ event: GTM_EVENTS[kind], ...extra });
    return;
  }
  if (!window.gtag) return;
  const sendTo = sendToFor(ADS_ID, LABELS[kind]);
  if (!sendTo) return;
  window.gtag("event", "conversion", { send_to: sendTo, ...extra });
}
