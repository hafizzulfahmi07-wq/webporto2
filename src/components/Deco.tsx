import type { CSSProperties } from "react";

// Ornamen dekoratif (titik, bintang, lingkaran). Posisi diatur lewat prop `s`.
export default function Deco({ c, s }: { c: string; s: CSSProperties }) {
  return <span className={`deco ${c}`} style={s} aria-hidden="true" />;
}
