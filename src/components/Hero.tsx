import Deco from "./Deco";
import { img } from "@/lib/content";

export default function Hero() {
  return (
    <header className="hero">
      <Deco c="c cy" s={{ width: 22, height: 22, left: "6%", top: "2.2rem" }} />
      <Deco c="st sg" s={{ width: 34, height: 34, left: "42%", top: "2.4rem" }} />
      <Deco c="dg" s={{ width: 110, height: 66, left: "2%", bottom: "1rem" }} />
      <Deco c="st so" s={{ width: 30, height: 30, left: "24%", bottom: "1.4rem" }} />
      <div className="wrap">
        <div>
          <h1>
            Creative
            <br />
            Portfolio
          </h1>
          <span className="chip">ZUL FAHMI HAFIZD</span>
          <p className="lead">
            Graphic designer untuk flyer, konten sosial media, dan visual brand. Terbuka untuk proyek freelance.
          </p>
        </div>
        <div className="arch" aria-hidden="true">
          <span className="dot y" />
          <span className="star o" />
          <span className="star g" />
          <span className="dots a" />
          <span className="dots b" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="cut" src={img.heroCut.src} alt={img.heroCut.alt} />
        </div>
      </div>
    </header>
  );
}
