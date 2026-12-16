/**
 * Google Tag Manager. Trang chỉ đẩy 2 sự kiện vào dataLayer, tag chuyển đổi cấu hình trong GTM:
 *  - lead_submit {transaction_id}: sau khi gửi đơn thành công, mỗi mã đơn đúng 1 lần
 *  - phone_click: khi bấm liên kết tel:
 * Không đẩy dữ liệu cá nhân (tên, SĐT, email, địa chỉ).
 * NEXT_PUBLIC_GTM_ID ghi đè mã mặc định; đặt giá trị rỗng hoặc sai định dạng để tắt hẳn.
 */
export const GTM_ID_PATTERN = /^GTM-[A-Z0-9]{4,}$/;
const DEFAULT_GTM_ID = "GTM-N22QFLSR";

const raw = process.env.NEXT_PUBLIC_GTM_ID ?? DEFAULT_GTM_ID;
export const GTM_ID = GTM_ID_PATTERN.test(raw) ? raw : "";

/** Snippet GTM chuẩn, có khai báo dataLayer ngay trước. `id` phải khớp GTM_ID_PATTERN. */
export function gtmSnippet(id: string): string {
  if (!GTM_ID_PATTERN.test(id)) throw new Error("GTM ID không hợp lệ");
  return (
    "window.dataLayer=window.dataLayer||[];" +
    "(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});" +
    "var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';" +
    "j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);" +
    `})(window,document,'script','dataLayer','${id}');`
  );
}

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

function push(event: Record<string, unknown>): void {
  if (!GTM_ID || typeof window === "undefined") return;
  (window.dataLayer ??= []).push(event);
}

const leadsSent = new Set<string>();

/** Mỗi mã đơn chỉ đẩy một lần. */
export function trackLead(orderId: string): void {
  if (!orderId || leadsSent.has(orderId)) return;
  leadsSent.add(orderId);
  push({ event: "lead_submit", transaction_id: orderId });
}

export function trackPhoneClick(): void {
  push({ event: "phone_click" });
}
