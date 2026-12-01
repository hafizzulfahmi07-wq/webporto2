"use client";

import { useEffect, useState } from "react";
import Deco from "./Deco";
import { experience } from "@/lib/content";

export default function Experience() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Tutup detail saat menyentuh/klik di luar area gambar.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest(".exp .media")) setOpenIndex(null);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const toggle = (i: number) => setOpenIndex((cur) => (cur === i ? null : i));

  return (
    <section id="pengalaman">
      <Deco c="dg" s={{ width: 110, height: 44, left: "1rem", bottom: ".75rem" }} />
      <Deco c="c cy" s={{ width: 22, height: 22, right: "1.5rem", top: "1.8rem" }} />
      <Deco c="st sg" s={{ width: 34, height: 34, right: 70, top: ".8rem" }} />
      <div className="wrap">
        <h2>Pengalaman Kerja</h2>
        <div className="cols">
          {experience.map((x, i) => (
            <article className="exp" key={x.title}>
              <div
                className={`media${openIndex === i ? " open" : ""}`}
                role="button"
                tabIndex={0}
                aria-expanded={openIndex === i}
                onClick={() => toggle(i)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggle(i);
                  }
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="thumb" src={x.src} alt={x.alt} loading="lazy" />
                <p className="exp-detail">
                  <span>{x.detail}</span>
                </p>
              </div>
              <h3>{x.title}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
