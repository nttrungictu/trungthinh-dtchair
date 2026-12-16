import { z } from "zod";
import { cleanAttribution } from "./attribution";
import { MAX_QUANTITY } from "./pricing";

/** Chuẩn hoá số điện thoại VN: bỏ ký tự phân cách, +84 → 0. */
export function normalizePhone(raw: string): string {
  return raw.replace(/[\s.()-]/g, "").replace(/^\+84/, "0");
}

export const PHONE_REGEX = /^0[35789]\d{8}$/;

export const orderSchema = z.object({
  name: z.string().trim().min(2, "Vui lòng nhập họ và tên.").max(100),
  phone: z
    .string()
    .trim()
    .max(20)
    .refine((v) => PHONE_REGEX.test(normalizePhone(v)), {
      message: "Vui lòng nhập số di động Việt Nam hợp lệ (10 số hoặc +84).",
    }),
  address: z
    .string()
    .trim()
    .min(10, "Vui lòng nhập địa chỉ nhận hàng đầy đủ.")
    .max(500),
  quantity: z.coerce.number().int().min(1).max(MAX_QUANTITY),
  website: z.string().max(0).optional().default(""), // honeypot
  attribution: z.unknown().optional().transform(cleanAttribution), // gclid/UTM, đã lọc
  consent: z.literal(true, { error: "Vui lòng đồng ý để cửa hàng liên hệ." }),
});

export type OrderInput = z.input<typeof orderSchema>;
export type OrderData = z.output<typeof orderSchema>;

export const APPS_SCRIPT_URL = /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/;

/** Mã trả về khi honeypot bị chạm: giả vờ thành công cho bot, không được tính chuyển đổi. */
export const HONEYPOT_ORDER_ID = "OK";
