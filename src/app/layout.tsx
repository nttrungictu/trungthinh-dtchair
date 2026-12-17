import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AttributionInit } from "@/components/AttributionInit";
import { PhoneClickTracker } from "@/components/PhoneClickTracker";
import { GTM_ID, gtmSnippet } from "@/lib/gtm";

const live = process.env.NEXT_PUBLIC_SITE_LIVE === "true";

export const metadata: Metadata = {
  title: "DT Chair — Ghế xếp thư giãn đệm hạt trúc tự nhiên",
  description:
    "Ghế xếp thư giãn DT Chair đệm hạt trúc (hạt tre) tự nhiên: nằm mát lưng không hầm hơi, mở ra dùng ngay không cần lắp đặt, gấp gọn tiện lợi. Giảm ngay 800.000đ (giá gốc 2.090.000đ — chỉ còn 1.290.000đ), freeship, bảo hành 12 tháng.",
  robots: live ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: {
    title: "DT Chair — Quà tặng yêu thương cho gia đình",
    description: "Ghế xếp thư giãn đệm hạt trúc tự nhiên. Nằm mát lưng không hầm hơi, mở ra dùng ngay, gấp gọn tiện lợi.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#183e36" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <head>
        {GTM_ID && <script dangerouslySetInnerHTML={{ __html: gtmSnippet(GTM_ID) }} />}
      </head>
      <body>
        {GTM_ID && (
          <noscript>
            <iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} />
          </noscript>
        )}
        {children}
        <AttributionInit />
        <PhoneClickTracker />
      </body>
    </html>
  );
}
