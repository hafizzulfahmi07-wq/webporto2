"use client";

import { useEffect } from "react";

const TARGETS =
  ".hero h1,.hero .chip,.hero .lead,.hero .arch,section .wrap>h2,#karya .wrap>p,.two>div,.wide,.skill,.exp,.shot,.proj,.collab";

// Animasi muncul saat di-scroll. Aktif hanya jika browser mendukung dan pengguna tidak memilih "reduce motion".
export default function Reveal() {
  useEffect(() => {
    if (!document.documentElement.classList.contains("js")) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>(TARGETS));
    els.forEach((el) => {
      el.classList.add("rv");
      const sibs = Array.from(el.parentElement?.children ?? []).filter((c) => c.classList.contains("rv"));
      el.style.setProperty("--d", Math.min(sibs.indexOf(el) % 4, 3) * 90 + "ms");
    });
    const arch = document.querySelector<HTMLElement>(".hero .arch");
    if (arch) arch.style.setProperty("--d", "240ms");

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          io.unobserve(el);
          el.classList.add("in");
          const delay = parseFloat(el.style.getPropertyValue("--d")) || 0;
          setTimeout(() => {
            el.classList.remove("rv", "in");
            el.style.removeProperty("--d");
          }, delay + 900);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      els.forEach((el) => {
        el.classList.remove("rv", "in");
        el.style.removeProperty("--d");
      });
    };
  }, []);
  return null;
}
