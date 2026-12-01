import Deco from "./Deco";
import { img } from "@/lib/content";

const skills = [
  {
    title: "Graphic Designer",
    text: "Kemampuan dalam desain grafis, mulai dari pembuatan flyer, poster, banner, logo, hingga editing foto. Mampu mengembangkan ide kreatif menjadi desain visual yang menarik, komunikatif, dan sesuai kebutuhan, dengan Canva, Adobe Photoshop, dan Adobe Illustrator.",
  },
  {
    title: "Prompt Designer",
    text: "Kemampuan membuat dan mengembangkan prompt desain untuk menghasilkan konsep visual yang sesuai kebutuhan. Mampu menerjemahkan ide menjadi arahan kreatif yang detail, mulai dari gaya visual, komposisi, warna, hingga suasana desain.",
  },
  {
    title: "Photography",
    text: "Kemampuan mengambil foto dengan memperhatikan komposisi, pencahayaan, sudut pengambilan gambar, dan detail objek untuk menghasilkan visual yang menarik, estetik, serta sesuai dengan kebutuhan proyek.",
  },
];

export default function Skills() {
  return (
    <section id="skills">
      <Deco c="dg" s={{ width: 110, height: 44, right: "1rem", top: ".75rem" }} />
      <Deco c="st so" s={{ width: 34, height: 34, right: 150, top: "1rem" }} />
      <Deco c="c cn" s={{ width: 20, height: 20, left: "1rem", bottom: "1.5rem" }} />
      <div className="wrap">
        <h2>Personal Skills</h2>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="wide" src={img.skillsWide.src} alt={img.skillsWide.alt} loading="lazy" />
        {skills.map((s) => (
          <div className="skill" key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
