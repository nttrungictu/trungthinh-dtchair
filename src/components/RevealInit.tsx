"use client";

import { useEffect } from "react";

/** Hiệu ứng hiện dần khi cuộn; tắt nếu người dùng chọn giảm chuyển động. */
export function RevealInit() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    document.documentElement.classList.add("motion");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.remove("waiting"); io.unobserve(e.target); }
      }),
      { threshold: 0.06 },
    );
    document.querySelectorAll(".reveal").forEach((el) => {
      if (el.getBoundingClientRect().top > innerHeight) el.classList.add("waiting");
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return null;
}
