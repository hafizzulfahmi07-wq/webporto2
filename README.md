# Zul Fahmi Hafizd – Creative Portfolio (Next.js)

Next.js (App Router, TypeScript) dengan **static export**, siap di-deploy ke **Cloudflare Workers (Static Assets)**.

## Struktur
- `src/app/` – layout, halaman, `globals.css` (seluruh gaya situs)
- `src/components/` – Nav, Hero, About, Skills, Experience, Portfolio, Gallery, Contact, Footer
- `src/lib/content.ts` – data gambar, alt, caption galeri, daftar tools, kartu pengalaman
- `public/images/` – semua gambar (ganti file di sini; nama dipakai di `content.ts`)
- `wrangler.jsonc` – konfigurasi Cloudflare (folder yang diupload: `./out`)

## Jalankan lokal
```bash
npm install
npm run dev        # http://localhost:3000
```

## Deploy ke Cloudflare
**Cara 1 – dari terminal**
```bash
npm install
npx wrangler login
npm run deploy     # = next build && wrangler deploy
```

**Cara 2 – otomatis dari GitHub (Workers Builds)**
1. Push proyek ini ke repository GitHub/GitLab.
2. Cloudflare Dashboard → Workers & Pages → Create → Import a repository.
3. Build command: `npm run build` · Deploy command: `npx wrangler deploy`.

Ganti `name` di `wrangler.jsonc` jika ingin nama Worker lain.

## Catatan
- Butuh Node.js 20.9 atau lebih baru.
- Font memakai Google Fonts lewat `<link>` di `src/app/layout.tsx`.
- Tambahkan `og:image` untuk preview link setelah domain aktif (di `metadata` pada `layout.tsx`).
