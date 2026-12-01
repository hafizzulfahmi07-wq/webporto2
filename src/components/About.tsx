import Deco from "./Deco";
import { img, tools } from "@/lib/content";

export default function About() {
  return (
    <section id="tentang">
      <Deco c="dg" s={{ width: 110, height: 44, right: "1rem", top: ".75rem" }} />
      <Deco c="st sg" s={{ width: 34, height: 34, left: "1rem", bottom: "1rem" }} />
      <Deco c="c cy" s={{ width: 22, height: 22, right: "6%", bottom: "1.5rem" }} />
      <div className="wrap two">
        <div>
          <h2>Perkenalan</h2>
          <p>
            Halo, saya Zul Fahmi Hafizd, seorang Graphic Designer dengan pengalaman sekitar 1 tahun di bidang desain
            grafis. Saya memiliki pengalaman mengerjakan berbagai kebutuhan visual, baik dalam industri clothing maupun
            sebagai freelance designer.
          </p>
          <p>
            Saya menguasai beberapa software desain dan saat ini terbuka untuk berbagai kesempatan freelance. Saya siap
            membantu menciptakan desain visual yang menarik, komunikatif, dan sesuai dengan kebutuhan klien.
          </p>
        </div>
        <div className="side">
          <div className="orb">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img.aboutPhoto.src} alt={img.aboutPhoto.alt} loading="lazy" />
            <span className="dots a" />
            <span className="dots b" />
            <span className="star g" />
            <span className="dot y" />
          </div>
          <h2 className="tools-title">Tools</h2>
          <ul className="tools" aria-label="Software desain">
            {tools.map((t) => (
              <li key={t.name} tabIndex={0}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={t.icon} alt={t.name} width={46} height={46} />
                <div className="tip">
                  <b>{t.name}</b>
                  <span>{t.desc}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
