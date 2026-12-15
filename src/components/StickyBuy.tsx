"use client";

import { useEffect, useState } from "react";
import { HOTLINE, HOTLINE_DISPLAY, PRICE, formatVnd } from "@/lib/pricing";

export function StickyBuy() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => {
      const heroBottom = document.querySelector(".hero")!.getBoundingClientRect().bottom;
      const r = document.querySelector("#dat-hang")!.getBoundingClientRect();
      const inOrder = r.top < innerHeight * 0.7 && r.bottom > innerHeight * 0.3;
      setVisible(heroBottom < 0 && !inOrder);
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => { removeEventListener("scroll", update); removeEventListener("resize", update); };
  }, []);

  return (
    <aside className={`sticky-buy${visible ? " visible" : ""}`} aria-label="Đặt hàng nhanh">
      <div><span>DT Chair</span><strong>{formatVnd(PRICE)}</strong></div>
      <a className="button button-orange" href="#dat-hang">Mua ngay</a>
      <a className="sticky-call" href={`tel:${HOTLINE}`} aria-label={`Gọi hotline ${HOTLINE_DISPLAY}`}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 3 3 4-2 3c2 3 4 5 7 7l3-2 4 3-1 3C10 23 1 14 3 4z" /></svg>
      </a>
    </aside>
  );
}
