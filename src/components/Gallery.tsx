"use client";

import { useRef, useState } from "react";
import { gallery } from "@/lib/content";

export default function Gallery() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<{ src: string; alt: string } | null>(null);

  function open(i: number) {
    setCurrent({ src: gallery[i].src, alt: gallery[i].alt });
    dialogRef.current?.showModal();
  }

  return (
    <>
      <div className="gallery">
        {gallery.map((g, i) => (
          <figure
            className="shot"
            key={g.src}
            tabIndex={0}
            role="button"
            aria-label={`Perbesar: ${g.caption}`}
            onClick={() => open(i)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                open(i);
              }
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={g.src} width={g.width} height={g.height} alt={g.alt} loading="lazy" />
            <figcaption>{g.caption}</figcaption>
          </figure>
        ))}
      </div>
      <dialog
        id="lb"
        ref={dialogRef}
        aria-label="Pratinjau karya"
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {current && <img src={current.src} alt={current.alt} />}
        <button type="button" aria-label="Tutup" onClick={() => dialogRef.current?.close()}>
          ×
        </button>
      </dialog>
    </>
  );
}
