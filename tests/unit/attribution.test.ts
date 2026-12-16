import { afterEach, describe, expect, it, vi } from "vitest";
import { captureAttribution, cleanAttribution, parseAttribution, readAttribution } from "@/lib/attribution";
import { orderSchema } from "@/lib/order-schema";

const ok = { name: "Nguyễn Văn A", phone: "0967 970 111", address: "Số 82, Bắc Sơn, Thái Nguyên", quantity: 1, website: "", consent: true };

describe("parseAttribution", () => {
  it("lấy gclid và UTM, bỏ tham số lạ", () => {
    expect(parseAttribution("?gclid=Cj0KCQ_x-9&utm_source=youtube&utm_medium=paid_video&utm_content=VID123&foo=bar")).toEqual({
      gclid: "Cj0KCQ_x-9", utm_source: "youtube", utm_medium: "paid_video", utm_content: "VID123",
    });
  });
  it("chặn giá trị mở đầu bằng ký tự công thức Sheet", () => {
    expect(parseAttribution("?utm_source=%3DHYPERLINK(1)&utm_term=-1&utm_campaign=%2B5&utm_content=%40x")).toEqual({});
  });
  it("chặn ký tự nguy hiểm và giá trị quá dài", () => {
    expect(parseAttribution("?utm_term=a%3Cscript%3E")).toEqual({});
    expect(parseAttribution("?gclid=" + "a".repeat(101))).toEqual({});
    expect(parseAttribution("?gclid=" + "a".repeat(100))).toEqual({ gclid: "a".repeat(100) });
  });
  it("cho phép dấu cách và dấu cộng trong tên chiến dịch", () => {
    expect(parseAttribution("?utm_campaign=ghe+xep+thu+gian")).toEqual({ utm_campaign: "ghe xep thu gian" });
  });
});

describe("cleanAttribution", () => {
  it("bỏ khóa lạ và kiểu không phải chuỗi", () => {
    expect(cleanAttribution({ gclid: "abc", evil: "x", utm_term: 5, utm_source: "=1" })).toEqual({ gclid: "abc" });
    expect(cleanAttribution(null)).toEqual({});
    expect(cleanAttribution("gclid=abc")).toEqual({});
  });
});

describe("lưu theo phiên", () => {
  afterEach(() => vi.unstubAllGlobals());
  const fakeStorage = () => {
    const m = new Map<string, string>();
    return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) };
  };

  it("giữ nguồn khi tải lại không còn tham số, thay khi có lượt vào mới", () => {
    vi.stubGlobal("sessionStorage", fakeStorage());
    captureAttribution("?gclid=AAA&utm_content=VID1");
    expect(captureAttribution("")).toEqual({ gclid: "AAA", utm_content: "VID1" });
    expect(readAttribution()).toEqual({ gclid: "AAA", utm_content: "VID1" });
    captureAttribution("?gclid=BBB&utm_content=VID2");
    expect(readAttribution()).toEqual({ gclid: "BBB", utm_content: "VID2" });
  });
  it("không lỗi khi không có sessionStorage", () => {
    vi.stubGlobal("sessionStorage", undefined);
    expect(captureAttribution("?gclid=AAA")).toEqual({ gclid: "AAA" });
    expect(readAttribution()).toEqual({});
  });
});

describe("orderSchema.attribution", () => {
  it("không bắt buộc, mặc định rỗng", () => expect(orderSchema.parse(ok).attribution).toEqual({}));
  it("lọc giá trị xấu khi nhận từ client", () => {
    const d = orderSchema.parse({ ...ok, attribution: { gclid: "abc", utm_source: "=cmd", x: "y" } });
    expect(d.attribution).toEqual({ gclid: "abc" });
  });
});
