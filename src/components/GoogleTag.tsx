"use client";

import Script from "next/script";
import { useEffect } from "react";
import { ADS_ID, trackConversion } from "@/lib/gtag";

/** Nạp Google tag và đếm chuyển đổi "gọi hotline" khi bấm bất kỳ liên kết tel:. Không làm gì nếu chưa có ID. */
export function GoogleTag() {
  useEffect(() => {
    if (!ADS_ID) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href^="tel:"]');
      if (a) trackConversion("call");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!ADS_ID) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${ADS_ID}`} strategy="afterInteractive" />
      <Script id="google-tag" strategy="afterInteractive">{`
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${ADS_ID}');`}</Script>
    </>
  );
}
