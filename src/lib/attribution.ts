/**
 * Nguồn khách (gclid / UTM): đọc từ URL khi vào trang, giữ trong phiên, gửi kèm đơn để ghi vào Sheet.
 * Không phải dữ liệu cá nhân và KHÔNG được đẩy vào dataLayer.
 * Mọi giá trị được lọc chặt vì sẽ vào Google Sheet: bắt đầu bằng chữ/số (chặn công thức = + - @), chỉ ký tự an toàn, ≤ 100.
 */
export const ATTRIBUTION_KEYS = [
  "gclid",
  "gbraid",
  "wbraid",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
] as const;

export type AttributionKey = (typeof ATTRIBUTION_KEYS)[number];
export type Attribution = Partial<Record<AttributionKey, string>>;

const SAFE_VALUE = /^[A-Za-z0-9][A-Za-z0-9_\-.~ %+:|]{0,99}$/;
const STORAGE_KEY = "dt_attribution";

export function cleanValue(v: unknown): string | undefined {
  if (typeof v !== "string") return undefined;
  const t = v.trim();
  return SAFE_VALUE.test(t) ? t : undefined;
}

/** Lọc một object bất kỳ thành Attribution hợp lệ (bỏ khóa lạ, bỏ giá trị không an toàn). */
export function cleanAttribution(input: unknown): Attribution {
  const out: Attribution = {};
  if (!input || typeof input !== "object") return out;
  for (const k of ATTRIBUTION_KEYS) {
    const v = cleanValue((input as Record<string, unknown>)[k]);
    if (v) out[k] = v;
  }
  return out;
}

export function parseAttribution(search: string): Attribution {
  const params = new URLSearchParams(search);
  const out: Attribution = {};
  for (const k of ATTRIBUTION_KEYS) {
    const v = cleanValue(params.get(k));
    if (v) out[k] = v;
  }
  return out;
}

function store(): Storage | null {
  try {
    return globalThis.sessionStorage ?? null;
  } catch {
    return null;
  }
}

/** Gọi khi vào trang: URL có tham số thì thay bản đã lưu (lượt vào mới nhất), không có thì giữ bản cũ. */
export function captureAttribution(search: string): Attribution {
  const fresh = parseAttribution(search);
  const s = store();
  if (Object.keys(fresh).length === 0) return readAttribution();
  try { s?.setItem(STORAGE_KEY, JSON.stringify(fresh)); } catch { /* bỏ qua */ }
  return fresh;
}

export function readAttribution(): Attribution {
  const s = store();
  try {
    const raw = s?.getItem(STORAGE_KEY);
    return raw ? cleanAttribution(JSON.parse(raw)) : {};
  } catch {
    return {};
  }
}
