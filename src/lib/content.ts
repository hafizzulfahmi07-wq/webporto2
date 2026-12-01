// Konten gambar & data. Ubah teks/alt di sini; file gambar ada di public/images.
export type Img = { src: string; alt: string };

export const img: { heroCut: Img; aboutPhoto: Img; skillsWide: Img; project1: Img[]; project2: Img[] } = {
  "heroCut": {
    "src": "/images/hero-cut.webp",
    "alt": "Zul Fahmi Hafizd"
  },
  "aboutPhoto": {
    "src": "/images/about-photo.webp",
    "alt": "Foto Zul Fahmi Hafizd"
  },
  "skillsWide": {
    "src": "/images/skills-wide.webp",
    "alt": "Zul Fahmi Hafizd menengadah di antara gedung dan pepohonan"
  },
  "project1": [
    {
      "src": "/images/project1-a.webp",
      "alt": "Foto katalog kaos oranye dengan model"
    },
    {
      "src": "/images/project1-b.webp",
      "alt": "Detail kerah kaos oranye"
    }
  ],
  "project2": [
    {
      "src": "/images/project2-a.webp",
      "alt": "Flyer Hari Penglihatan Sedunia"
    },
    {
      "src": "/images/project2-b.webp",
      "alt": "Proses desain flyer di Canva"
    }
  ]
};

export const tools: { name: string; desc: string; icon: string }[] = [
  {
    "name": "Canva",
    "desc": "Membuat flyer, poster, dan konten media sosial dengan tata letak yang rapi dan siap dipublikasikan.",
    "icon": "/images/tools/canva.svg"
  },
  {
    "name": "Adobe Photoshop",
    "desc": "Retouching, manipulasi foto, dan penyusunan visual untuk kebutuhan publikasi dan pemasaran.",
    "icon": "/images/tools/photoshop.png"
  },
  {
    "name": "Adobe Illustrator",
    "desc": "Membuat logo, ilustrasi, dan desain baju dalam format vektor yang tajam di berbagai ukuran.",
    "icon": "/images/tools/illustrator.png"
  }
];

export const experience: { title: string; detail: string; src: string; alt: string }[] = [
  {
    "title": "Yayasan Indah Berbagi",
    "detail": "Menciptakan desain kreatif untuk mendukung branding, publikasi, dan berbagai kegiatan sosial yayasan.",
    "src": "/images/experience-1.webp",
    "alt": "Gedung Yayasan Indah Berbagi"
  },
  {
    "title": "Negrin Industry",
    "detail": "Mengerjakan berbagai kebutuhan foto dan desain visual seperti flyer, logo, dan desain baju perusahaan.",
    "src": "/images/experience-2.webp",
    "alt": "Proses sablon desain baju"
  },
  {
    "title": "PPPA Darul Qur’an",
    "detail": "Berperan dalam proses editing dan pengembangan konten visual untuk mendukung kebutuhan media.",
    "src": "/images/experience-3.webp",
    "alt": "Editing konten visual di laptop"
  }
];

export const gallery: { src: string; alt: string; caption: string; width: number; height: number }[] = [
  {
    "src": "/images/gallery-1.webp",
    "alt": "Desain “Weekend Ayo Sedekah!!!”",
    "caption": "Weekend Ayo Sedekah!!!",
    "width": 405,
    "height": 525
  },
  {
    "src": "/images/gallery-2.webp",
    "alt": "Desain “Jangan Sia-siakan Hartamu”",
    "caption": "Jangan Sia-siakan Hartamu",
    "width": 405,
    "height": 525
  },
  {
    "src": "/images/gallery-3.webp",
    "alt": "Desain “The Weeknd Aja Sedekah Pas Weekend”",
    "caption": "The Weeknd Aja Sedekah Pas Weekend",
    "width": 405,
    "height": 531
  },
  {
    "src": "/images/gallery-4.webp",
    "alt": "Desain “Yang Terlihat di Spion Itu Bisa Membantu Sesama”",
    "caption": "Yang Terlihat di Spion Itu Bisa Membantu Sesama",
    "width": 405,
    "height": 531
  },
  {
    "src": "/images/gallery-5.webp",
    "alt": "Desain Hari Ulang Tahun TNI Ke-81",
    "caption": "Hari Ulang Tahun TNI Ke-81",
    "width": 405,
    "height": 531
  },
  {
    "src": "/images/gallery-6.webp",
    "alt": "Desain konten sedekah dengan ember dan uang",
    "caption": "konten sedekah dengan ember dan uang",
    "width": 405,
    "height": 525
  },
  {
    "src": "/images/gallery-7.webp",
    "alt": "Desain “Pusing Mau Sedekah Dimana???”",
    "caption": "Pusing Mau Sedekah Dimana???",
    "width": 405,
    "height": 525
  }
];
