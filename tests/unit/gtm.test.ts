import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GTM_ID, GTM_ID_PATTERN, gtmSnippet, trackLead, trackPhoneClick } from "@/lib/gtm";

describe("GTM", () => {
  it("mặc định GTM-N22QFLSR", () => expect(GTM_ID).toBe("GTM-N22QFLSR"));
  it("chỉ nhận GTM-XXXX", () => {
    expect(GTM_ID_PATTERN.test("GTM-N22QFLSR")).toBe(true);
    expect(GTM_ID_PATTERN.test("GTM-1'<")).toBe(false);
    expect(GTM_ID_PATTERN.test("AW-123456789")).toBe(false);
  });
  it("snippet khai báo dataLayer trước và chứa đúng ID", () => {
    const s = gtmSnippet("GTM-N22QFLSR");
    expect(s.indexOf("window.dataLayer=window.dataLayer||[]")).toBe(0);
    expect(s).toContain("'GTM-N22QFLSR'");
    expect(() => gtmSnippet("x');alert(1);//")).toThrow();
  });
});

describe("sự kiện dataLayer", () => {
  let layer: unknown[];
  beforeEach(() => { layer = []; vi.stubGlobal("window", { dataLayer: layer }); });
  afterEach(() => vi.unstubAllGlobals());

  it("lead_submit chỉ gồm event và transaction_id, mỗi mã một lần", () => {
    trackLead("DT-001");
    trackLead("DT-001");
    trackLead("DT-002");
    expect(layer).toEqual([
      { event: "lead_submit", transaction_id: "DT-001" },
      { event: "lead_submit", transaction_id: "DT-002" },
    ]);
  });
  it("bỏ qua mã đơn rỗng", () => { trackLead(""); expect(layer).toEqual([]); });
  it("phone_click không kèm dữ liệu", () => {
    trackPhoneClick();
    expect(layer).toEqual([{ event: "phone_click" }]);
  });
});
