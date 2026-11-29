# ADR 0010 — Etalase biru, nota tetap kertas

- Status: **Accepted** (menggantikan [ADR 0009](0009-one-sheet.md))
- Tanggal: 2026-11-28
- Konsekuensi: `src/styles/global.css`, `src/lib/ui/classes.ts`,
  `src/pages/index.astro`, `src/pages/pricing.astro`,
  `src/components/react/landing/*`, `e2e/landing.spec.ts`

## Konteks

ADR 0009 berhasil memendekkan halaman, tetapi membuat semuanya satu warna:
halaman kertas hangat, semua bagian dipisah hairline yang sama, dan satu-satunya
benda yang terlihat seperti produk adalah nota di hero. Sisanya terbaca seperti
dokumen teks — tidak ada permukaan yang menjadi latar brand, tidak ada bagian
yang berani, dan tidak ada alasan untuk berhenti di bagian mana pun. Keluhan
pemiliknya jelas: halaman depan terlihat jelek.

Dua hal juga tidak pernah dijawab halaman itu: **kenapa** memakai Notain, dan
**kapan** nota benar-benar dibutuhkan. Halaman lama hanya menjelaskan fitur, dan
satu-satunya bukti sosial justru hilang saat `testimonials.tsx` dihapus.

## Keputusan

Halaman publik adalah **etalase toko**: satu bidang biru tempat nota dipajang,
dan satu halaman putih tempat isinya dibaca.

1. **Satu bidang, bukan seluruh halaman berwarna.** Hero dan ajakan terakhir
   berdiri di `--color-mkt-field` (#1d4ed8), biru yang sama dengan maskot tetapi
   satu langkah lebih pekat. Halaman di antaranya putih bersih. Biru menjadi
   *tanah* brand, bukan garis aksen 1px.
2. **Garis halaman dingin, kertas nota hangat.** Pemisah antar bagian memakai
   `border` netral (#e5e5e5). `rule` hangat (#e6e1d6) hanya dipakai di dalam
   nota: contoh di hero, panel demo, dan kutipan testimoni. Jadi kontras antara
   "layar" dan "kertas" terbaca, bukan sekadar warna.
3. **Satu tinta hangat: penanda.** `--color-mkt-signal` (#ffe066) hanya muncul
   sebagai aksi utama di atas bidang, cap di hero, dan sorotan harga Pro. Tidak
   ada kuning di halaman putih yang bukan harga.
4. **Empat bagian yang diminta, empat bagian yang sudah ada.** `why.tsx`
   (`#kenapa`) membandingkan lima pekerjaan "cara lama" dan "dengan Notain";
   `moments.tsx` (`#kapan`) menaruh empat momen di kisi bergaris; `testimonials.tsx`
   (`#testimoni`) tiga kutipan di atas garis putus-putus; `finale-cta.tsx`
   menutup di bidang yang sama dengan hero. Fitur, harga, dan FAQ tetap.
5. **Tiga gerak, semuanya bermakna.** Kata judul naik dari balik mask, kertas
   tercetak turun lalu dicap di hero, dan kertas itu sedikit miring mengikuti
   gulir. Semua gerak lain adalah jawaban atas tindakan: tab, stepper, pesan yang
   mengetik dirinya, cap status yang jatuh. Tidak ada fade per bagian.
6. **Tanpa dekorasi yang bukan dari subjeknya.** Pola `mkt-grid` adalah garis
   buku kas 32px, bukan gradien hiasan. Tidak ada blur, tidak ada glow, tidak ada
   kartu dengan border **dan** bayangan sekaligus.

Header menjadi satu batang putih dengan garis bawah di semua halaman marketing:
ia tidak lagi memudar masuk saat digulir, karena bidang biru di bawahnya adalah
isi, bukan chrome.

## Konsekuensi

- `--color-mkt-field`, `--color-mkt-signal`, `--color-mkt-wash`, utility
  `mkt-grid` dan `mkt-marker` ditambahkan; token aplikasi tidak berubah.
- `hero.tsx` ditulis ulang (dua kolom, bidang penuh, kertas miring mengikuti
  gulir); `sections.tsx` menggabungkan tiga langkah dan bangku demo dalam satu
  bagian; `site-header.tsx` kehilangan dua motion value.
- `testimonials.tsx` baru; `why.tsx` dan `moments.tsx` baru;
  `support-section.tsx` dihapus dari landing (form yang sama tetap ada di
  `/contact`), jadi Turnstile tidak lagi dimuat di halaman depan.
- Tab bangku berganti dari `#kenapa` ke `#lunas`; `#kenapa` sekarang menunjuk
  bagian "Kenapa pakai Notain". Footer tetap menautkan `#kenapa`, `#kirim`,
  `#hitung` — `tests/landing-anchors.test.ts` menjaga setiap tautan punya id.
- Kutipan di `testimonials.tsx` masih contoh: harus diganti kutipan asli
  (nama, usaha, kota) sebelum halaman dipromosikan.
- Verifikasi tetap lewat CI (`lint` + `build`); tampilan akhirnya dilihat di
  `notain.pages.dev`.
