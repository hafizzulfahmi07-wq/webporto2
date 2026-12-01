import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const description =
  "Portofolio Zul Fahmi Hafizd, graphic designer untuk flyer, konten sosial media, dan visual brand. Terbuka untuk proyek freelance.";

export const metadata: Metadata = {
  title: "Zul Fahmi Hafizd – Creative Portfolio",
  description,
  openGraph: {
    type: "website",
    locale: "id_ID",
    title: "Zul Fahmi Hafizd – Creative Portfolio",
    description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// Menandai dukungan JS sebelum render pertama (dipakai CSS untuk menu burger, detail pengalaman, dan animasi scroll).
const boot = `(function(){var d=document.documentElement;d.classList.add('nav-js','exp-js');if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window)d.classList.add('js')})()`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Barlow:wght@400;500;600&family=Basic&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
