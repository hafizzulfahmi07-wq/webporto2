import Deco from "./Deco";

const WA = "https://wa.me/6281364768438?text=Halo%20Zul%2C%20saya%20lihat%20portofolio%20kamu.";

// Ikon dari Lucide (lisensi ISC), ditanam langsung agar tidak butuh library tambahan.
const svgProps = { viewBox: "0 0 24 24", "aria-hidden": true, focusable: false } as const;

export default function Contact() {
  return (
    <section id="kontak">
      <Deco c="dg" s={{ width: 88, height: 44, left: "1rem", top: ".75rem" }} />
      <Deco c="st sg" s={{ width: 34, height: 34, right: "1.5rem", top: ".8rem" }} />
      <Deco c="c cy" s={{ width: 22, height: 22, right: "12%", bottom: "1.2rem" }} />
      <Deco c="st so" s={{ width: 30, height: 30, left: "12%", bottom: "1rem" }} />
      <div className="wrap">
        <div className="collab">
          <h2>Let’s Collaborate!</h2>
          <div className="cta-row">
            <a className="cta" href={WA} rel="noopener">
              Chat via WhatsApp
            </a>
            <a className="cta icon-btn" href="mailto:hafizdzulfahmi902@gmail.com" aria-label="Kirim email" title="Email">
              <svg {...svgProps}>
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </a>
            <a
              className="cta icon-btn"
              href="https://instagram.com/zoel_je"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram @zoel_je"
              title="Instagram"
            >
              <svg {...svgProps}>
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
