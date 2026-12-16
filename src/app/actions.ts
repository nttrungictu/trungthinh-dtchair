"use server";

import { ATTRIBUTION_KEYS } from "@/lib/attribution";
import { APPS_SCRIPT_URL, HONEYPOT_ORDER_ID, normalizePhone, orderSchema } from "@/lib/order-schema";

export type OrderResult =
  | { ok: true; orderId: string }
  | { ok: false; code: "invalid" | "not-connected" | "upstream"; message: string };

/**
 * Nhận đơn. Chỉ gửi đi khi ORDER_ENDPOINT là URL Google Apps Script hợp lệ;
 * ngược lại trả `not-connected` và KHÔNG ghi dữ liệu cá nhân ra log.
 */
export async function submitOrder(input: unknown): Promise<OrderResult> {
  const parsed = orderSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, code: "invalid", message: "Thông tin đơn hàng không hợp lệ." };
  }
  const order = parsed.data;
  if (order.website) {
    // honeypot: giả vờ thành công để bot không dò được
    return { ok: true, orderId: HONEYPOT_ORDER_ID };
  }

  const endpoint = process.env.ORDER_ENDPOINT ?? "";
  if (!APPS_SCRIPT_URL.test(endpoint)) {
    return {
      ok: false,
      code: "not-connected",
      message: "Form đang chờ kết nối nhận đơn. Vui lòng gọi hotline để đặt hàng.",
    };
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      body: new URLSearchParams({
        name: order.name,
        phone: normalizePhone(order.phone),
        address: order.address,
        quantity: String(order.quantity),
        website: "",
        source: "DT Chair landing page",
        consent: "true",
        ...Object.fromEntries(ATTRIBUTION_KEYS.map((k) => [k, order.attribution[k] ?? ""])),
        requestId: crypto.randomUUID(),
      }),
      redirect: "follow",
      signal: AbortSignal.timeout(25_000),
    });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const json = (await res.json()) as { ok?: boolean; orderId?: string; message?: string };
    if (!json.ok || !json.orderId) throw new Error(json.message ?? "No confirmation");
    return { ok: true, orderId: json.orderId };
  } catch {
    return {
      ok: false,
      code: "upstream",
      message:
        "Chưa xác minh được kết quả gửi đơn. Thông tin vẫn được giữ trên trang; bạn có thể thử lại hoặc gọi hotline. Chưa có xác nhận đặt hàng.",
    };
  }
}
