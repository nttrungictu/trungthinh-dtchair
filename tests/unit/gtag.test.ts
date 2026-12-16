import { describe, expect, it } from "vitest";
import { ADS_ID_PATTERN, sendToFor } from "@/lib/gtag";

describe("sendToFor", () => {
  it("ghép ID và nhãn", () => expect(sendToFor("AW-123456789", "AbC_d-1")).toBe("AW-123456789/AbC_d-1"));
  it("null khi thiếu ID hoặc nhãn", () => {
    expect(sendToFor("", "abc")).toBeNull();
    expect(sendToFor("AW-123456789", undefined)).toBeNull();
    expect(sendToFor("AW-123456789", "  ")).toBeNull();
  });
  it("từ chối nhãn có ký tự lạ", () => expect(sendToFor("AW-123456789", "a'b")).toBeNull());
});

describe("ADS_ID_PATTERN", () => {
  it("chỉ nhận AW-<số>", () => {
    expect(ADS_ID_PATTERN.test("AW-123456789")).toBe(true);
    expect(ADS_ID_PATTERN.test("G-ABC123")).toBe(false);
    expect(ADS_ID_PATTERN.test("AW-1'; alert(1)")).toBe(false);
  });
});

import { GTM_ID_PATTERN } from "@/lib/gtag";
describe("GTM_ID_PATTERN", () => {
  it("chỉ nhận GTM-XXXX", () => {
    expect(GTM_ID_PATTERN.test("GTM-5PQR2TRL")).toBe(true);
    expect(GTM_ID_PATTERN.test("GTM-1'<")).toBe(false);
    expect(GTM_ID_PATTERN.test("AW-123456789")).toBe(false);
  });
});
