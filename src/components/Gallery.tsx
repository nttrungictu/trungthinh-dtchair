"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { GALLERY, photo } from "@/content/site.vi";

export function Gallery() {
  const [active, setActive] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const n = GALLERY.length;
  const select = (i: number) => setActive((i + n) % n);
  const cur = GALLERY[active];
  const src = photo(cur.id);
  const counter = `${active + 1} / ${n}`;

  return (
    <div className="gallery reveal">
      <div className="gallery-stage">
        <button className="image-open" aria-label="Phóng to ảnh sản phẩm" onClick={() => dialog.current?.showModal()}>
          <Image src={src} alt={cur.alt} width={750} height={800} />
        </button>
        <span className="gallery-counter">{counter}</span>
        <span className="gallery-caption">Chạm vào ảnh để xem chi tiết</span>
      </div>
      <div className="gallery-thumbs" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }} role="group" aria-label="Chọn ảnh sản phẩm">
        {GALLERY.map((g, i) => (
          <button key={g.id} aria-label={`Ảnh ${i + 1}: ${g.label}`} aria-pressed={i === active} onClick={() => select(i)}>
            <Image src={photo(g.id)} alt="" width={80} height={80} />
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Ảnh chi tiết sản phẩm"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") select(active - 1);
          if (e.key === "ArrowRight") select(active + 1);
        }}
        onClick={(e) => { if (e.target === dialog.current) dialog.current?.close(); }}
      >
        <button type="button" className="dialog-close" aria-label="Đóng ảnh" onClick={() => dialog.current?.close()}>×</button>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={cur.alt} />
        <div className="lightbox-controls">
          <button type="button" aria-label="Ảnh trước" onClick={() => select(active - 1)}>Trước</button>
          <span>{counter}</span>
          <button type="button" aria-label="Ảnh tiếp theo" onClick={() => select(active + 1)}>Tiếp</button>
        </div>
      </dialog>
    </div>
  );
}
