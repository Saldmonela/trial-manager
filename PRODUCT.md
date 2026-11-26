# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Owner / Admin Pribadi (pengguna tunggal):** mengelola kumpulan akun Google AI Family PRO, member (pribadi & pembeli), koneksi kuota Google Drive, pemetaan akun Cockpit Tools, dan proteksi cooldown pindah Google Family 12 bulan. Mengakses aplikasi dari dua situasi nyata: **browser HP** saat sedang di luar rumah atau butuh cek cepat tanpa membuka laptop, dan **browser desktop/monitor luas** saat bekerja di meja.
- **Akses Perangkat Tambahan ber-PIN (`/connect`):** Owner sendiri (atau sesi di profil browser lain) saat ingin menautkan akun Google Drive tanpa harus login akun Google admin utama di perangkat tersebut.

## Product Purpose

Trial Manager adalah pusat kendali operasional pribadi untuk melacak masa aktif dan slot Google AI Family PRO, memantau kapasitas penyimpanan Google Drive per pool, menyinkronkan status akun pribadi dari Cockpit Tools (termasuk deteksi konflik Family ganda & status Argon), serta menjaga agar perpindahan akun pribadi tidak memicu kunci cooldown Google Family 12 bulan.

Keberhasilan redesain terukur ketika Owner dapat menyelesaikan pengecekan cepat dan aksi operasional rutin dengan nyaman, rapi, dan akurat langsung dari **browser HP** tanpa terhalang kotak raksasa, filter bertabrakan, atau tabel yang terpotong menyamping—sambil tetap bersih dan efisien di desktop.

## Positioning

- **Satu pusat kendali terpadu untuk 4 domain yang saling terkait:** menggabungkan data Family PRO, kuota Google Drive asli, daftar akun Cockpit Tools, dan riwayat cooldown 12 bulan dalam satu antarmuka pribadi.
- **Alat internal tunggal, bukan toko publik:** halaman toko publik/storefront sudah dipensiunkan permanen; seluruh layar fokus murni pada kecepatan pindai dan akurasi operasi harian Owner.

## Operating Context

- **Mode kerja:** Operate (alat kerja harian yang dibuka berulang kali untuk cek cepat dan eksekusi aksi rutin).
- **Perangkat utama redesain:** Mobile-first browser web (`360px–430px`, Chrome Android & Safari iOS, pengoperasian satu tangan/ibu jari) yang sekaligus beradaptasi bersih ke browser desktop (`≥ 1024px`).
- **Siklus data:** Data Family menyegarkan otomatis tiap 15 detik; kuota Google Drive tersinkron otomatis tiap 5 menit atau manual per akun/semua akun; data akun Cockpit diimpor manual via snapshot JSON (dengan `refresh_token` dibuang di browser sebelum dikirim).
- **Skala data saat ini:** ~11 Family aktif, ~26 Member, ~17 Akun Cockpit, ~11 Akun Google Drive (proyeksi 12 bulan: hingga ~100 Family & ~150 Akun Cockpit).

## Capabilities and Constraints

- **5 route aktif:** `/admin` (daftar Family PRO), `/cockpit` (akun Cockpit, konflik ganda & cooldown), `/storage` (ringkasan pool & akun Google Drive), `/login` (gerbang masuk Google admin), dan `/connect` (koneksi langsung Drive ber-PIN).
- **Zero DB Migration & Zero Regression:** redesain tidak mengubah skema database, aturan enkripsi sandi AES-256-GCM server-side, pembuangan `refresh_token` di browser, aturan konflik Family ganda, maupun peringatan bertingkat Cooldown 12 bulan.
- **Sandi dan privasi:** sandi Family tidak pernah dimuat dalam list query dan hanya didekripsi saat Owner menekan `Lihat` atau `Salin`.
- **Pengurangan beban lama:** `TutorialModal` dan tombol bantuan onboarding dihapus; seluruh sisa elemen toko publik (`Buy Account`, `Order Sharing`, harga publik) dibersihkan.

## Brand Commitments

- **Nama produk:** Trial Manager.
- **Bahasa antarmuka (v1.0):** Bahasa Indonesia penuh (lugas, santai-rapi, bebas campur aduk EN/ID; istilah teknis/merek universal tetap: `Google Drive`, `Family PRO`, `FREE`, `Cockpit`, `Argon`, `Cooldown`, `PIN`, `Sync`).
- **Tema (v1.0):** 1 tema saja dulu — **Light Mode** penuh (fokus ketajaman & kenyamanan baca di HP maupun desktop; Dark Mode ditunda ke v1.1).
- **Pemilihan arah visual:** Menggunakan galeri interaktif **6 kerangka layout × 8 tema Light Mode** yang ditarik dari referensi `DESIGN.md` produk nyata, lalu dikunci ke `DESIGN.md` setelah Owner memilih.

## Evidence on Hand

- PRD Redesain UI & Mobile: `docs/prd/prd-redesign-ui-mobile.md`
- PRD Cockpit Sync: `docs/prd/prd-cockpit-quota-family-sync.md`
- PRD Cooldown Guard 12 Bulan: `docs/prd/prd-google-family-cooldown-guard.md`
- Arsitektur teknis: `docs/architecture.md`
- Bukti observasi visual sebelum redesain: screenshot desktop dan rekaman browser HP (`390px`) pada 20 Nov 2026 yang menunjukkan kotak KPI raksasa menghabiskan layar awal HP, tabrakan header–filter saat digulir, dan tabel Cockpit terpotong menyamping.

## Product Principles

1. **Data penting tampil sejak layar pertama HP:** tidak ada kotak ringkasan raksasa atau header berlapis yang mendorong daftar Family keluar dari layar awal.
2. **Satu layar, nol geser menyamping:** di browser HP, identitas (nama Family / email akun) dan tombol aksi utamanya selalu terlihat bersamaan.
3. **Aman untuk ibu jari dan aksi sensitif:** navigasi mudah dijangkau, target sentuh lega, dan aksi berbahaya (hapus/keluarkan/putus) terpisah jelas dari aksi baca/salin.
4. **Satu sumber kebenaran visual:** setelah Owner memilih arah dari galeri prototype, seluruh halaman mengikuti `DESIGN.md` yang terkunci tanpa tambalan gaya lokal.

## Accessibility & Inclusion

Heading semantik, kontrol berlabel teks jelas, rasio kontras minimal WCAG 2.1 AA (`≥ 4,5:1` teks normal, `≥ 3:1` teks besar/komponen), target sentuh `≥ 44 × 44 px` pada layar HP, ukuran font input/select `≥ 16 px` agar browser HP tidak auto-zoom, status selalu menggabungkan teks/ikon (tidak hanya warna), dan menghormati `prefers-reduced-motion`.
