import Deco from "./Deco";
import Gallery from "./Gallery";
import { img } from "@/lib/content";

const projects = [
  {
    title: "Project 01",
    by: "Negrin Industry",
    images: img.project1,
    text: "Pembuatan foto katalog. Melalui pengaturan pencahayaan, latar belakang putih, dan visual model yang proporsional, proyek ini bertujuan menampilkan detail produk secara jelas, menarik, dan profesional untuk kebutuhan pemasaran fashion.",
  },
  {
    title: "Project 02",
    by: "Salford & Co.",
    images: img.project2,
    text: "Pembuatan desain flyer untuk memperingati hari-hari penting dan berbagai acara. Dengan mengutamakan kreativitas, pemilihan warna, tipografi, dan tata letak yang menarik, desain dibuat agar informatif, komunikatif, dan menyampaikan pesan secara visual dengan efektif.",
  },
];

export default function Portfolio() {
  return (
    <section id="karya">
      <Deco c="dg" s={{ width: 110, height: 44, right: "1rem", top: ".75rem" }} />
      <Deco c="st so" s={{ width: 34, height: 34, right: 150, top: "1rem" }} />
      <Deco c="c cn" s={{ width: 20, height: 20, left: "1rem", bottom: "1.2rem" }} />
      <div className="wrap">
        <h2>Portfolio</h2>
        <p>
          Beberapa hasil desain sebagai bentuk eksplorasi kreativitas dan pengalaman saya di bidang desain grafis.
          Setiap karya dibuat dengan memperhatikan konsep, kebutuhan visual, serta penyampaian pesan agar menarik dan
          komunikatif.
        </p>
        <Gallery />
        {projects.map((p, i) => (
          <div className="proj" key={p.title} style={i === 0 ? { marginTop: "3rem" } : undefined}>
            <div className="pair">
              {p.images.map((m) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={m.src} src={m.src} alt={m.alt} loading="lazy" />
              ))}
            </div>
            <div>
              <h3>{p.title}</h3>
              <div className="by">{p.by}</div>
              <p>{p.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
