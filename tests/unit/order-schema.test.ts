import { describe, expect, it } from "vitest";
import { normalizePhone, orderSchema } from "@/lib/order-schema";
import { PRICE, formatVnd, orderDiscount, orderTotal } from "@/lib/pricing";

const ok = { name: "Nguyễn Văn A", phone: "0967 970 111", address: "Số 82, Bắc Sơn, Thái Nguyên", quantity: 2, website: "", consent: true };

describe("normalizePhone", () => {
  it("bỏ phân cách và đổi +84 thành 0", () => {
    expect(normalizePhone("+84 967.970.111")).toBe("0967970111");
    expect(normalizePhone("(0967) 970-111")).toBe("0967970111");
  });
});

describe("orderSchema", () => {
  it("chấp nhận đơn hợp lệ", () => expect(orderSchema.safeParse(ok).success).toBe(true));
  it("từ chối SĐT không phải di động VN", () => expect(orderSchema.safeParse({ ...ok, phone: "0123456789" }).success).toBe(false));
  it("từ chối địa chỉ quá ngắn", () => expect(orderSchema.safeParse({ ...ok, address: "Hà Nội" }).success).toBe(false));
  it("giới hạn số lượng 1–20", () => {
    expect(orderSchema.safeParse({ ...ok, quantity: 0 }).success).toBe(false);
    expect(orderSchema.safeParse({ ...ok, quantity: 21 }).success).toBe(false);
    expect(orderSchema.safeParse({ ...ok, quantity: "3" }).success).toBe(true);
  });
  it("từ chối khi chưa đồng ý", () => expect(orderSchema.safeParse({ ...ok, consent: false }).success).toBe(false));
  it("honeypot có nội dung vẫn bị từ chối ở schema", () => expect(orderSchema.safeParse({ ...ok, website: "x" }).success).toBe(false));
});

describe("pricing", () => {
  it("tính tổng và định dạng VND", () => {
    expect(orderTotal(1)).toBe(PRICE);
    expect(orderDiscount(1)).toBe(0);
    expect(formatVnd(1290000)).toMatch(/^1[.  ]290[.  ]000đ$/);
  });
  it("mua 2 ghế: mỗi ghế giảm 100.000đ", () => {
    expect(orderDiscount(2)).toBe(200_000);
    expect(orderTotal(2)).toBe(2_380_000);
  });
  it("mua từ 3 ghế: mỗi ghế giảm 140.000đ", () => {
    expect(orderDiscount(3)).toBe(420_000);
    expect(orderTotal(3)).toBe(3_450_000);
    expect(orderTotal(5)).toBe(PRICE * 5 - 700_000);
  });
});
