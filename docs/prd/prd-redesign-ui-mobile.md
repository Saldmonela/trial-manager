# PRD — Redesain Antarmuka, Sistem Desain & Pengalaman Browser Mobile Trial Manager

- **Penulis / Pemilik Produk:** Owner / Admin Pribadi (`trial-manager`)
- **Tanggal:** 2026-11-20
- **Versi:** 1.0
- **Status:** Final — Keputusan Lingkup Terkunci (`OQ-02..05` Disetujui Owner pada 2026-11-20; `OQ-01` Pemilihan Layout × Tema via Galeri Referensi `DESIGN.md` Nyata)
- **Mode:** Full PRD
- **Repositori Terkait:** `trial-manager`
- **PRD Terkait (Logika Bisnis Eksisting — Tidak Diubah):**
  - [prd-cockpit-quota-family-sync.md](./prd-cockpit-quota-family-sync.md)
  - [prd-google-family-cooldown-guard.md](./prd-google-family-cooldown-guard.md)

> **Ringkasan Keputusan Terkunci (2026-11-20) & Keputusan Terbuka:**
> - **Arah Visual (`OQ-01` — Terbuka):** Dipilih oleh Owner melalui galeri interaktif **6 Kerangka Layout × 8 Tema Light Mode** berbasis referensi `DESIGN.md` nyata (`Things 3`, `Dropbox`, `Todoist`, `Wise`, `Monzo`, `Airtable`, `PostHog`, `Coinbase`) di `prototype/galeri-redesign/index.html`, sebelum mengunci `DESIGN.md` final di root repo.
> - **Bahasa UI (`OQ-02` — Terkunci):** **Bahasa Indonesia saja dulu** — seluruh label, status, empty state, dan pesan sistem diseragamkan ke Bahasa Indonesia; toggle bilingual EN/ID dihapus sementara agar antarmuka & pemeliharaan copy bersih.
> - **Tema (`OQ-03` — Terkunci):** **1 Tema dulu — Light Mode saja** di v1.0 agar kualitas kontras, keterbacaan di luar ruangan (HP), dan kerapian visual matang maksimal; dukungan Dark Mode dipindahkan ke **v1.1**.
> - **Implementasi Sheet/Dialog (`OQ-04` — Terkunci Engineering):** Diputuskan internal oleh tim engineering menggunakan pola Bottom Sheet/Dialog standar yang ringan, fokus-aman, dan lolos NFR tanpa membebani Owner.
> - **Tutorial Onboarding (`OQ-05` — Terkunci):** **`TutorialModal` dan tombol `Help` dihapus** karena sebelumnya ditujukan untuk mengajari pengguna eksternal, sedangkan aplikasi kini khusus alat pribadi Owner.

---

# Phase 1: Why & Who

### Glosarium Singkat
| Istilah | Definisi dalam Konteks PRD Ini |
| :--- | :--- |
| **Browser Mobile** | Akses aplikasi web `trial-manager` melalui peramban ponsel (seperti Chrome Android atau Safari iOS) pada lebar layar sempit (`360px–430px`), dioperasikan dengan satu tangan/ibu jari. |
| **App Shell Terpadu** | Kerangka navigasi yang konsisten di seluruh halaman utama (`Families`, `Cockpit`, `Storage`, `Pengaturan`) sehingga Owner selalu tahu sedang berada di halaman mana dan dapat berpindah halaman dalam 1 ketukan. |
| **Bottom Sheet** | Panel geser dari bawah layar ponsel untuk filter, pengurutan, detail riwayat, atau formulir cepat agar mudah dijangkau ibu jari dan aman dari papan ketik virtual ponsel. |
| **Alur Cek Cepat (*Quick Check*)** | Aktivitas membuka `trial-manager` dari HP saat berada di luar rumah untuk langsung melihat status slot Family, akun Cockpit siap pakai/konflik, cooldown 12 bulan, atau kuota Drive dalam hitungan detik tanpa membuka laptop. |
| **Tampilan Operasional (*Operate Mode*)** | Pendekatan desain untuk alat kerja harian yang memprioritaskan keterbacaan cepat, kepadatan informasi proporsional, konsistensi kontrol standar, dan kejelasan status data dibanding hiasan dekoratif. |
| **Status Parsial (*Partial State*)** | Kondisi ketika data utama suatu halaman berhasil dimuat, tetapi sebagian data pendukung (misalnya riwayat cooldown atau status tautan Google Drive) gagal dimuat sehingga antarmuka tetap bisa dibaca sambil menampilkan peringatan aman. |
| **Target Sentuh Ergonomis** | Area ketuk tombol atau kontrol interaktif di layar sentuh berukuran minimal `44 × 44 px` dengan jarak aman minimal `8 px` untuk mencegah salah tekan. |

---

## 1.1 Masalah & Konteks (Context)

### As-Is / To-Be
- **Kondisi Saat Ini (As-Is):**
  Saat Owner membuka `trial-manager` melalui browser HP (misalnya ketika sedang berada di luar rumah atau ingin mengecek cepat tanpa menyalakan laptop), tampilan terasa tidak optimal, penuh oleh kotak-kotak berukuran terlalu besar, tidak enak dipandang, dan sulit dioperasikan. Berdasarkan observasi langsung dari pemakaian Owner:
  1. Di layar awal halaman utama `Families` di HP, bagian atas layar dua baris, kolom cari, tombol cari selebar layar, dan empat kotak ringkasan besar menghabiskan **100% tinggi layar awal** sehingga tidak ada satu pun kartu Family yang langsung terlihat sebelum digulir.
  2. Saat halaman `Families` digulir di HP, panel filter dan pengurutan bertabrakan dengan bagian atas layar (sebagian label terpotong) dan bersama-sama memakan hampir setengah bidang pandang, menyisakan celah sempit untuk melihat kartu Family yang terlalu tinggi.
  3. Di halaman `Cockpit` di HP, 11 tombol filter menumpuk empat baris dan daftar akun terpotong ke samping—sehingga ketika layar digeser ke kanan untuk menekan tombol `Cari Family PRO`, kolom alamat email di kiri hilang dari pandangan dan Owner tidak tahu tombol tersebut milik akun yang mana.
  4. Navigasi antar halaman utama hanya berupa ikon bulat tanpa label di bagian atas, aksi sinkronisasi semua Drive tersembunyi di HP, tombol aksi edit/hapus/downgrade bertumpuk kecil di pojok kartu, dan bahasa antarmuka bercampur antara Inggris dan Indonesia.
  5. Di monitor laptop/desktop aplikasi masih tertolong layar luas, tetapi kotak ringkasan besar yang dominan ruang kosong dan gaya visual editorial lama tetap membuat alat kerja terasa kurang rapi.
- **Kondisi yang Diinginkan (To-Be):**
  `trial-manager` tampil sebagai alat kerja operasional yang rapi, padat secara terukur, enak dilihat, dan nyaman dioperasikan baik di browser HP maupun desktop. Begitu dibuka di browser HP, ringkasan status tampil ringkas dalam satu baris sehingga daftar Family atau akun langsung terbaca di layar pertama tanpa menggulir panjang; navigasi antar halaman (`Families`, `Cockpit`, `Storage`, `Pengaturan`) berada di bagian bawah layar dalam jangkauan ibu jari lengkap dengan label teks; daftar akun Cockpit dan tombol aksinya tampil utuh secara vertikal tanpa geser menyamping; serta seluruh aksi rutin (salin email/sandi, cek member, cari rekomendasi Family PRO, cek cooldown 12 bulan, dan sinkronisasi Drive) terasa ringan, jelas, dan aman dari salah ketuk.

### Kenapa Sekarang? (Why Now?)
Desain lama sudah terlalu lama dipakai dalam kondisi kurang nyaman, sementara cakupan operasional harian di dalam `trial-manager` terus bertambah dengan masuknya pemantauan kuota Google Drive, integrasi akun Cockpit, dan proteksi cooldown pindah Family 12 bulan. Bertambahnya informasi penting di atas kerangka tampilan lama membuat layar HP makin sesak dan menyulitkan pengecekan cepat saat Owner di luar rumah—sehingga redesain menyeluruh sekaligus penetapan pedoman sistem desain menjadi prioritas sekarang sebelum aplikasi makin sulit dirawat.

### Proposisi Nilai / Why Us?
Seluruh data operasional pribadi Owner (Family PRO, member, kuota Drive, status Cockpit, dan riwayat cooldown 12 bulan) sudah tersimpan terpusat di `trial-manager`. Dengan merancang ulang antarmuka agar optimal untuk alur cek cepat satu tangan di browser HP sekaligus lebih rapi di desktop—dan mengunci pedoman visualnya secara terstruktur—`trial-manager` bertransformasi dari alat yang hanya nyaman dibuka di monitor besar menjadi pusat kendali saku yang siap diandalkan kapan saja.

---

## 1.2 Persona & Stakeholders

**Prioritas Persona:** Pengguna tunggal (*Owner / Admin Pribadi*) memegang seluruh kepemilikan risiko, keputusan, dan frekuensi penggunaan. Akses toko publik pada aplikasi ini sudah dinonaktifkan; pengunjung tanpa sesi admin hanya berinteraksi dengan gerbang masuk (`/login`) atau halaman koneksi Drive ber-PIN (`/connect`).

### Persona & Kebutuhan
| Role | JTBD (When / Want / So I can) | Internal (Mindset / Beban Kognitif) | External (Dinamika / Batasan) | Result (Tanggung Jawab / Risiko) |
| :--- | :--- | :--- | :--- | :--- |
| **Owner / Admin Pribadi** *(Primary · Pengguna Tunggal)* | **Ketika** sedang berada di luar rumah atau ingin melakukan pengecekan dan pengelolaan cepat lewat browser HP tanpa harus membuka laptop, **saya ingin** melihat status Family, slot kosong, akun Cockpit, konflik, cooldown, dan kuota Drive dalam tampilan yang rapi, proporsional, dan mudah dioperasikan satu tangan, **sehingga saya bisa** mengambil keputusan dan menyelesaikan aksi rutin dengan cepat, nyaman, dan tanpa salah tekan. | Merasa lelah dan terganggu oleh kotak-kotak terlalu besar, filter yang menumpuk/bertabrakan, dan tabel terpotong di HP; menginginkan alat kerja harian yang tenang, bersih, dan langsung menunjukkan informasi inti. | Mengakses aplikasi dari dua konteks layar yang kontras: layar ponsel sempit dengan kontrol sentuh (saat mobilitas tinggi/di luar ruangan) dan layar monitor luas (saat bekerja di meja). | Bertanggung jawab penuh atas akurasi pengelolaan akun & Family. Risiko jika antarmuka tidak optimal di HP: menunda pengecekan sampai buka laptop, salah memilih akun saat menggeser tabel, atau salah menekan aksi destruktif (hapus/keluarkan member yang sedang cooldown). |
| **Operator Perangkat Tambahan (Akses PIN Drive)** *(Secondary · Kondisional)* | **Ketika** Owner ingin menghubungkan akun Google Drive dari profil browser atau perangkat lain tanpa login akun admin utama, **saya ingin** memasukkan PIN dan menyelesaikan koneksi Drive dari layar HP/desktop yang jelas dan tidak sempit, **sehingga saya bisa** menautkan kuota Drive dengan cepat tanpa gagal atau salah input. | Ingin alur super singkat tanpa kebingungan navigasi lain. | Dibatasi hanya boleh mengakses halaman `/connect` dengan validasi PIN rahasia; tidak boleh melihat data Family, Cockpit, maupun Storage lain. | Risiko jika layar tidak nyaman di HP: salah ketik PIN, gagal memahami status berhasil/bermasalah, atau menutup halaman sebelum koneksi selesai. |

---

## 1.3 Nilai Bisnis (Business Value)

### Usage Value / Time-to-Value (TTV)
- **Momen Aktivasi:** Pertama kali Owner membuka `trial-manager` di browser HP pasca redesain, daftar Family/akun beserta status pentingnya langsung terlihat di layar pertama tanpa terhalang kotak raksasa, dan perpindahan antara `Families`, `Cockpit`, dan `Storage` berlangsung dalam 1 ketukan ibu jari.
- **Nilai Langsung:** Menghilangkan hambatan cek cepat saat di luar rumah, mempercepat penyelesaian tugas rutin di HP tanpa harus membuka laptop, serta menurunkan beban visual dan risiko salah ketuk di HP maupun desktop.

### Packaging / Pricing & Monetization
- **N/A** — Alat operasional internal milik pribadi (bukan produk komersial untuk publik).

### Opportunity Cost / Switching Cost
- **Opportunity Cost jika tidak dibangun:** Owner terus menunda pengecekan/tindakan sampai membuka laptop, tetap menghadapi risiko salah memilih akun pada tabel terpotong di HP, dan setiap penambahan fitur di masa depan makin memperparah kekacauan tata letak karena belum adanya sistem desain terkunci.
- **Switching Cost:** Nol untuk migrasi data karena seluruh data dan alur bisnis tetap berjalan di `trial-manager` yang sama; penyesuaian kebiasaan navigasi sangat rendah karena mengikuti pola navigasi standar web/mobile.

---

## 1.4 Metrik Keberhasilan (Success Metrics)

### Arah NSM (Problem-First)
- **Masalah yang diselesaikan:** Tata letak yang terlalu besar, tumpang tindih, dan terpotong di browser HP membuat Owner tidak nyaman melakukan cek cepat dan aksi operasional langsung dari ponsel.
- **Perubahan perilaku yang diharapkan pertama kali:** Owner secara rutin menuntaskan pengecekan dan aksi operasional harian langsung dari browser HP saat di luar rumah atau butuh cek cepat, tanpa harus berpindah ke laptop.
- **North Star Metric (tepat 1):** **Tingkat Penyelesaian Tugas Rutin dari Browser Mobile (*Mobile Task Completion Rate*)**.
- **Kenapa NSM ini (bukan *vanity metric*):** Sekadar tampilan terlihat lebih menarik atau jumlah halaman dibuka tidak membuktikan masalah operasional selesai. Tingkat penyelesaian tugas di HP langsung mengukur apakah Owner benar-benar bisa menyelesaikan pekerjaan nyata (cek Family/slot, salin email/sandi, kelola member, cek konflik Cockpit & cooldown, cek Drive) secara tuntas dari ponsel.

### Kontrak Metrik Wajib (Required Metric Contract)
| Type | Metric | Definition | Denominator | Baseline Window | Target | Owner |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **NSM** *(wajib, tepat 1)* | Tingkat Penyelesaian Tugas Rutin dari Browser Mobile | `(Jumlah sesi operasional di browser HP yang selesai tuntas tanpa hambatan tampilan atau terpaksa pindah ke laptop) / (Total sesi operasional yang dimulai di browser HP)` × 100% | Seluruh sesi operasional Owner di browser HP | Observasi sebelum redesain *(sering tidak optimal / harus buka laptop)* `[Asumsi]` | **≥ 95%** dalam 14 hari pasca rilis `[Asumsi — disetujui di Phase 1]` | Owner |

### Metrik Opsional (Pendukung & Guardrail)
| Type | Metric | Definition | Denominator | Baseline Window | Target | Owner |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Leading** | Waktu Cek Cepat di Browser HP (*Time-to-First-Answer*) | Durasi sejak halaman dibuka di browser HP hingga Owner menemukan Family atau akun target beserta status slot/cooldown/aksinya tanpa geser menyamping | Setiap sesi cek cepat di browser HP | Sebelum redesain *(harus gulir layar penuh & geser tabel)* `[Asumsi]` | **≤ 10 detik** `[Asumsi — disetujui di Phase 1]` | Owner |
| **Counter (Guardrail)** | Insiden Regresi Fungsi & Salah Tekan Aksi Sensitif | Jumlah (a) fungsi operasional eksisting di desktop/mobile yang hilang atau rusak setelah redesain, ditambah (b) insiden salah ketuk aksi sensitif (hapus/keluarkan member tanpa sengaja) di HP | Seluruh sesi operasional harian (desktop & mobile) | 28 hari pasca rilis | **0 regresi fungsi & 0 insiden salah ketuk** `[Asumsi — disetujui di Phase 1]` | Owner |

### Validasi Hipotesis
| Field | Content |
| :--- | :--- |
| **Hypothesis** | Jika kita merancang ulang antarmuka dan sistem desain `trial-manager` agar proporsional, ringkas, bebas tumpukan/scroll menyamping, dan ramah pengoperasian satu tangan di browser HP (sekaligus rapi di desktop), maka tingkat penyelesaian tugas rutin dari browser HP akan mencapai ≥ 95% dan waktu cek cepat turun menjadi ≤ 10 detik, karena Owner langsung melihat data inti di layar pertama dan dapat mengeksekusi aksi tanpa terhalang kotak besar atau elemen terpotong. |
| **In Scope** | Redesain menyeluruh sistem visual (*Operate Mode* anti-AI slop), App Shell & navigasi terpadu, tata letak responsif (mobile-first & desktop), kartu/daftar/filter/bottom sheet/dialog, konsistensi copy antarmuka di seluruh 5 halaman aktif, serta dokumentasi `PRODUCT.md` & `DESIGN.md`. |
| **Out of Scope** | Perubahan logika bisnis inti (aturan cooldown 12 bulan, pencocokan Cockpit, enkripsi sandi, alur OAuth Drive), pembangunan aplikasi native Android/iOS, penambahan fitur bisnis baru di luar antarmuka yang ada, serta menghidupkan kembali halaman toko publik. |
| **Success Signal** | Owner nyaman menuntaskan cek cepat dan aksi rutin langsung dari browser HP saat di luar rumah tanpa harus membuka laptop, serta antarmuka desktop terasa lebih bersih, padat terukur, dan seragam antar halaman. |
| **Failure Signal** | Owner masih kesulitan membaca informasi di layar HP, masih sering salah ketuk, atau kembali harus membuka laptop karena ada data/aksi penting yang sulit dijangkau atau tersembunyi di layar mobile. |

---

# Phase 2: What & If

## 2.1 User Story Inti
```text
Sebagai Owner / Admin Pribadi,
Saya ingin seluruh halaman operasional Trial Manager (Families, Cockpit, Storage, Login, dan Connect Drive) dirancang ulang dengan sistem visual yang rapi, proporsional, dan optimal untuk browser HP maupun desktop,
Sehingga saya bisa langsung melihat data penting sejak layar pertama, berpindah halaman dengan satu ibu jari, dan menuntaskan cek cepat maupun aksi harian dengan nyaman tanpa harus membuka laptop.
Karena jika tidak, layar HP akan terus dipenuhi kotak raksasa, filter yang bertabrakan, dan tabel terpotong yang memperlambat kerja serta meningkatkan risiko salah tekan.
```

---

## 2.2 MoSCoW User Stories & Acceptance Criteria

### Must Have — P0

#### `[US-01]` Kerangka Navigasi Terpadu (App Shell) & Konsistensi Sistem Visual di HP dan Desktop
- **Sebagai** Owner / Admin Pribadi, **saya ingin** kerangka navigasi yang seragam dan jelas di seluruh halaman utama (`Families`, `Cockpit`, `Storage`, `Pengaturan`) dengan navigasi bawah di browser HP dan panel samping di desktop, menggunakan sistem visual kerja yang rapi dan konsisten, **sehingga** saya selalu tahu sedang di halaman mana dan dapat berpindah halaman dalam 1 ketukan. **Karena jika tidak**, saya harus menebak arti ikon tanpa label di bagian atas layar dan berpindah bolak-balik lewat tombol kembali.
- **Acceptance Criteria:**
  - [ ] **AC-01-01 (Happy Path — Navigasi 1 Ketukan, Penanda Aktif & Sistem Visual Light Mode Konsisten)**
    - **Given** Owner sudah masuk sebagai admin dan membuka salah satu halaman utama (`/admin`, `/cockpit`, atau `/storage`) di browser HP (`360px–430px`) maupun desktop (`≥ 1024px`),
    - **When** Owner melihat layar dan mengetuk salah satu tujuan navigasi (`Families`, `Cockpit`, `Storage`, atau `Pengaturan`),
    - **Then** pada browser HP tampil **Header 1 baris ringkas** dan navigasi utama ramah ibu jari (sesuai kerangka layout terpilih di `OQ-01`, berlabel teks jelas: `Families`, `Cockpit`, `Storage`, `Pengaturan`) yang menyisakan ruang aman dari bilah gestur ponsel; pada desktop tampil navigasi konsisten (rel samping atau bar atas sesuai layout terpilih); item halaman aktif terlihat jelas secara visual; lencana jumlah konflik muncul pada item `Cockpit` jika jumlah konflik ganda `> 0`; seluruh halaman memakai **Light Mode** yang konsisten sesuai `DESIGN.md` terpilih tanpa tombol `TutorialModal`/`Help` lama,
    - **And** `BR-01`, `BR-04`, `BR-05`, dan `BR-09` terpenuhi (tanpa huruf serif dekoratif pada label/tombol/angka, seluruh angka sejajar vertikal, target sentuh item navigasi minimal `44 × 44 px`).
    - **Field Definitions:**
      - `active_route`: enum (`families`, `cockpit`, `storage`), computed dari URL aktif, required, contoh: `"families"`.
      - `nav_label`: string, required, max 14 karakter per item agar tidak terpotong di layar `360px`, nilai tetap: `"Families"`, `"Cockpit"`, `"Storage"`, `"Pengaturan"`.
      - `cockpit_alert_count`: integer, computed, `>= 0`, default `0`; badge angka tampil hanya bila `> 0`, cap tampilan `"99+"`.
      - `theme_mode`: enum (`light`), terkunci di v1.0 pada `"light"` (dukungan `"dark"` dipindahkan ke v1.1).
    - **Verification:** Buka `/admin` pada lebar `390×844` dan `1280×800`. Ketuk `Cockpit` → pindah langsung ke `/cockpit`; ketuk `Storage` → pindah langsung ke `/storage` tanpa harus kembali ke `/admin`. Verifikasi seluruh halaman memakai Light Mode yang seragam dan tidak ada tombol `Help` / `TutorialModal`.
  - [ ] **AC-01-02 (Reverse Flow — Tombol Kembali Browser & Batal Pengaturan)**
    - **Given** Owner berpindah dari `Families` ke `Cockpit` lalu membuka panel `Pengaturan`,
    - **When** Owner menekan tombol `Tutup` pada panel `Pengaturan` atau menekan tombol kembali bawaan browser,
    - **Then** panel `Pengaturan` tertutup tanpa mengubah pengaturan apa pun, dan tombol kembali browser mengembalikan Owner ke halaman sebelumnya dengan penanda tab aktif yang ikut sinkron,
    - **And** tidak ada state navigasi yang tersangkut atau halaman kosong.
    - **Field Definitions:** `settings_open`: boolean, required, default `false`.
    - **Verification:** Navigasi `Families → Cockpit → buka Pengaturan → Tutup → tekan Back browser` → kembali ke `Families` dengan tab `Families` aktif.
  - [ ] **AC-01-03 (Error Handling — Akses Non-Admin, Sesi Habis, atau Penyimpanan Preferensi Diblokir)**
    - **Given** pengunjung belum login atau berstatus non-admin mencoba membuka `/admin`, `/cockpit`, atau `/storage`; ATAU sesi admin kedaluwarsa saat berpindah tab; ATAU browser memblokir penyimpanan lokal (mode privat ketat),
    - **When** halaman dimuat atau tema diubah,
    - **Then** untuk non-admin/belum login: App Shell admin **tidak pernah dirender** (`no-permission`), pengguna diarahkan ke `/login` atau layar akses ditolak dengan pesan `"Akses terbatas. Masuk dengan akun admin untuk membuka halaman ini."`; untuk sesi habis: diarahkan ke `/login` dengan pesan `"Sesi login kamu sudah berakhir. Silakan masuk ulang untuk melanjutkan."`; untuk penyimpanan lokal diblokir: perubahan tema tetap bekerja selama sesi aktif tanpa crash dan menampilkan pesan info `"Preferensi tema hanya berlaku untuk sesi ini karena penyimpanan browser dibatasi."`,
    - **And** `BR-06` dan `BR-09` terpenuhi.
    - **Field Definitions:** `user_role`: enum (`admin`, `public`, `anonymous`), required.
    - **Verification:** Buka `/cockpit` tanpa login → diarahkan ke `/login`, tidak ada Bilah Navigasi Bawah/Samping admin muncul di layar. Simulasikan error penyimpanan lokal saat klik ganti tema → tema tetap berganti tanpa layar error.

---

#### `[US-02]` Halaman Families (`/admin`) Ringkas yang Langsung Menampilkan Data di Layar Pertama HP
- **Sebagai** Owner / Admin Pribadi, **saya ingin** halaman `Families` menampilkan ringkasan angka yang padat, pencarian instan, dan kontrol filter/urut yang tidak menabrak header saat digulir, **sehingga** begitu membuka aplikasi di HP saya langsung melihat daftar Family tanpa harus menggulir panjang. **Karena jika tidak**, layar pertama HP habis oleh kotak raksasa dan pengguliran terganggu oleh panel filter yang menumpuk.
- **Acceptance Criteria:**
  - [ ] **AC-02-01 (Happy Path — Layar Pertama HP & Pencarian/Filter/Urut Bebas Tabrakan)**
    - **Given** Owner login sebagai admin dan memiliki minimal 2 data Family aktif di sistem,
    - **When** Owner membuka `/admin` di browser HP (`390×844`) maupun desktop (`1280×800`), menggulir halaman ke bawah, mengetik kata kunci pencarian, memilih chip filter (`Semua`, `Tersedia`, `Penuh`, `Segera Habis`, `Bermasalah`), atau memilih urutan melalui Bottom Sheet `Urut & Filter`,
    - **Then** (1) 4 metrik ringkasan (`Family`, `Penuh`, `Slot`, `Member`) tampil padat dalam **1 baris ringkas**; (2) **minimal 2 kartu/baris Family langsung terlihat di layar pertama HP tanpa digulir**; (3) pencarian menyaring hasil secara instan saat mengetik (tanpa tombol `SEARCH` besar penuh selebar layar di HP); (4) chip filter tampil dalam **1 baris geser mendatar** dan tidak menabrak header saat digulir; (5) opsi `Tampilkan Bermasalah`, `Tampilkan Banned`, dan `Urutkan` (Terbaru, Masa Aktif Terdekat, Storage Terkecil) dapat diakses rapi lewat Bottom Sheet di HP (dan bar kontrol sebaris di desktop) serta langsung memperbarui daftar; (6) elemen toko publik usang (harga publik, badge `Buy Account`/`Order Sharing`) tidak lagi tampil,
    - **And** `BR-02`, `BR-03`, `BR-04`, dan `BR-05` terpenuhi.
    - **Field Definitions:**
      - `search_query`: string, optional, default `""`, max 100 karakter, trim saat evaluasi, contoh: `"qulhu969@gmail.com"`.
      - `status_filter`: enum (`all`, `available`, `full`, `expiring`, `issues`), required, default `"all"`.
      - `show_issues`: boolean, required, default `false`.
      - `show_banned`: boolean, required, default `false`.
      - `sort_by`: enum (`created`, `expiry`, `storage`), required, default `"created"`.
      - `sort_direction`: enum (`asc`, `desc`), required, default `"desc"`.
    - **Verification:** Uji pada lebar `390×844` dengan 11 Family: ukur posisi atas layar pertama → pastikan minimal 2 kartu Family terlihat. Gulir halaman 500px ke bawah → pastikan tidak ada teks filter terpotong atau tumpang tindih dengan header. Ketik email member yang ada → hasil pencarian muncul dan menyorot Family tujuan.
  - [ ] **AC-02-02 (Reverse Flow — Hapus Pencarian & Reset Filter)**
    - **Given** Owner telah mengaktifkan filter tertentu (mis. `Bermasalah`) dan/atau mengetik kata kunci di kolom pencarian,
    - **When** Owner menekan tombol hapus `×` di kolom pencarian atau tombol `Reset Filter`,
    - **Then** kata kunci pencarian kosong, filter kembali ke `Semua`, opsi `show_issues` dan `show_banned` kembali ke nilai default (`false`), dan seluruh daftar Family aktif kembali tampil utuh,
    - **And** posisi gulir tidak melompat ke state kosong secara keliru.
    - **Field Definitions:** `has_active_filters`: boolean, computed (`status_filter !== "all" || show_issues || show_banned || search_query.trim() !== ""`).
    - **Verification:** Aktifkan filter `Penuh` + ketik `"xyz-tidak-ada"` → layar menampilkan keadaan tidak ada hasil cocok + tombol `Reset Filter`. Klik `Reset Filter` → seluruh Family kembali tampil.
  - [ ] **AC-02-03 (Error Handling — Gagal Muat, Data Parsial, Kosong, & Input Batas Maksimum)**
    - **Given** koneksi terputus saat memuat daftar Family; ATAU daftar Family berhasil dimuat tetapi data kuota Drive / riwayat cooldown gagal dimuat (`partial state`); ATAU belum ada Family sama sekali (`empty state`); ATAU Owner mengetik lebih dari 100 karakter di kolom pencarian,
    - **When** halaman dirender atau pencarian dijalankan,
    - **Then** (1) saat gagal muat total: tampil pesan error `"Gagal memuat daftar Family. Periksa koneksi lalu coba lagi."` beserta tombol `Muat Ulang`; (2) saat *partial state*: daftar Family tetap dapat dilihat, dengan banner peringatan ringkas `"Sebagian data pendukung (Drive / riwayat cooldown) gagal dimuat."` + tombol `Muat Ulang`; (3) saat belum ada Family: tampil *empty state* lugas `"Belum ada Family tercatat. Tambahkan Family pertama untuk mulai memantau slot dan masa aktif."` + tombol `+ Tambah Family` (tanpa copy marketing/mahkota); (4) saat pencarian tidak cocok: tampil pesan `"Tidak ada Family yang cocok dengan pencarian atau filter ini."` + tombol `Reset Filter`; (5) kolom pencarian membatasi input pada 100 karakter,
    - **And** `BR-07` terpenuhi.
    - **Field Definitions:** `load_error_message`: string/nullable; `partial_error_message`: string/nullable.
    - **Verification:** Simulasikan jaringan offline saat buka `/admin` → pesan error & tombol `Muat Ulang` tampil. Simulasikan gagal muat riwayat saja → daftar Family tetap tampil dengan banner parsial. Input 120 karakter di pencarian → terpotong aman di 100 karakter.

---

#### `[US-03]` Kartu/Baris Family Proporsional, Aksi Cepat Ramah Sentuh & Proteksi Aksi Sensitif
- **Sebagai** Owner / Admin Pribadi, **saya ingin** setiap kartu/baris Family tampil proporsional dengan informasi kunci yang mudah dipindai, daftar member yang bisa dibuka-tutup rapi, dan tombol aksi yang besar serta terpisah dari aksi hapus, **sehingga** saya bisa menyalin kredensial, mengecek member/cooldown, atau menyinkronkan Drive dari HP tanpa salah ketuk. **Karena jika tidak**, kartu terlalu tinggi untuk dilihat utuh dan tombol kecil yang berdempetan rawan memicu hapus atau perubahan status secara tidak sengaja.
- **Acceptance Criteria:**
  - [ ] **AC-03-01 (Happy Path — Pindai Cepat, Salin Kredensial, Expand Member & Menu Aksi)**
    - **Given** daftar Family tampil di `/admin` pada browser HP maupun desktop,
    - **When** Owner melihat kartu Family, mengetuk email/sandi untuk melihat atau menyalin, mengetuk tombol daftar member untuk membuka rincian anggota, atau mengetuk tombol menu `⋯` (aksi Family),
    - **Then** (1) setiap kartu menampilkan secara ringkas dan tanpa animasi berkedip: nama Family, status masa aktif/badge masalah (`BANNED`, `PRO HILANG (FREE)`, `Storage 15 GB` bila berlaku), indikator slot (`x/5`), pemakaian Drive pool (`GB/TB`), dan email owner (tersembunyi default); (2) mengetuk `Salin` menyalin email/sandi dan menampilkan pesan `"Email owner disalin."` / `"Sandi Family disalin."`; (3) mengetuk bagian member membuka daftar member lengkap dengan tipe (`Pribadi`/`Pembeli`), badge status Cooldown 12 bulan untuk akun pribadi, tombol `Lihat Riwayat`, serta tombol `+ Tambah Member`; (4) aksi `Edit Family`, `Sync Drive`, `Tandai PRO Hilang / Pulihkan PRO`, `Batalkan Penjualan` (bila berstatus terjual), dan `Hapus Family` berada di dalam menu aksi `⋯` (Bottom Sheet di HP, menu dropdown di desktop) dengan aksi `Hapus Family` terpisah jelas di bagian bawah berwarna bahaya; (5) aksi `Sync Semua Drive` tersedia di HP melalui menu aksi cepat halaman,
    - **And** `BR-01`, `BR-04`, `BR-05`, `BR-06`, dan `BR-10` terpenuhi (semua tombol interaktif minimal `44 × 44 px` atau tinggi baris tap minimal `44 px` di HP, tanpa fitur yang hanya muncul saat hover).
    - **Field Definitions:**
      - `is_expanded`: boolean, required, default `false` (otomatis `true` bila kartu disorot dari hasil pencarian member).
      - `is_email_revealed`: boolean, required, default `false`.
      - `is_password_revealed`: boolean, required, default `false`.
      - `slots_used`: integer, computed, range `0..5`, format tampil `"{used}/5"`.
      - `drive_pool_label`: string, computed, contoh: `"20.2 GB / 5.0 TB"` atau `"Drive belum terhubung"`.
    - **Verification:** Pada layar `390×844`, buka 1 kartu Family → verifikasi tidak ada badge berkedip, buka menu `⋯` → verifikasi `Hapus Family` terpisah di bawah dengan pemisah visual, ketuk `Salin` pada email & sandi → toast sukses tampil dan isi clipboard sesuai. Verifikasi `Sync Semua Drive` bisa dipicu di layar `390×844`.
  - [ ] **AC-03-02 (Reverse Flow — Tutup Member, Sembunyikan Kredensial & Batal Hapus)**
    - **Given** Owner telah membuka daftar member, menampilkan sandi, atau membuka dialog konfirmasi hapus Family/member,
    - **When** Owner mengetuk ulang tombol member, menekan `Sembunyikan`, atau menekan `Batal` pada konfirmasi hapus/downgrade,
    - **Then** daftar member menutup rapi, sandi langsung dihapus dari tampilan layar (kembali bertanda titik), dan aksi hapus/downgrade dibatalkan tanpa mengubah data apa pun,
    - **And** fokus kembali ke elemen pemicu secara bersih.
    - **Field Definitions:** `is_password_revealed`: kembali ke `false`, nilai sandi di memori UI dikosongkan.
    - **Verification:** Tampilkan sandi → klik `Sembunyikan` → teks sandi tidak ada di tampilan. Klik `Hapus Family` → klik `Batal` → Family tetap ada di daftar.
  - [ ] **AC-03-03 (Error Handling — Gagal Buka Sandi, Gagal Salin, Klik Ganda & Offline)**
    - **Given** Owner mengetuk `Lihat/Salin Sandi` atau `Sync Drive` atau `Tandai PRO Hilang` saat koneksi terputus, sandi belum diisi di server, atau Owner mengetuk tombol 2 kali dengan cepat (*double click*),
    - **When** aksi diproses,
    - **Then** (1) tombol aksi masuk ke status memuat (`disabled`) selama proses berlangsung sehingga klik ganda tidak memicu permintaan berulang; (2) jika sandi tidak tersedia/gagal didekripsi, tampil pesan `"Sandi belum tersedia atau gagal dimuat. Coba lagi atau isi lewat Edit Family."`; (3) jika clipboard diblokir browser, sistem mencoba metode salin cadangan dan bila tetap gagal tampil pesan `"Gagal menyalin ke clipboard. Silakan salin teks secara manual."`; (4) jika offline saat `Sync Drive` atau ubah status PRO/FREE, tampil pesan `"Koneksi terputus. Perubahan belum tersimpan, silakan coba lagi."` dan status kartu tidak berubah secara palsu,
    - **And** `BR-08` terpenuhi.
    - **Field Definitions:** `action_busy`: boolean, required, default `false`; `action_error`: string/nullable.
    - **Verification:** Klik `Tandai PRO Hilang` 2x cepat saat koneksi lambat → hanya 1 permintaan terkirim. Simulasikan offline lalu klik `Sync Drive` → pesan error tampil dan tombol kembali aktif.

---

#### `[US-04]` Halaman Akun Cockpit (`/cockpit`) Bebas Scroll Menyamping di Browser HP
- **Sebagai** Owner / Admin Pribadi, **saya ingin** daftar akun Cockpit di browser HP ditampilkan sebagai kartu vertikal yang utuh tanpa geser menyamping dan dengan filter yang rapi dalam satu baris + Bottom Sheet, **sehingga** saya bisa langsung mencocokkan alamat email, status PRO/Argon/Cooldown, dan menekan tombol `Cari Family PRO` atau `Riwayat` dengan yakin. **Karena jika tidak**, daftar akun terpotong ke samping dan saya kehilangan konteks alamat email saat hendak menekan tombol aksi.
- **Acceptance Criteria:**
  - [ ] **AC-04-01 (Happy Path — Kartu Vertikal Utuh di HP & Tabel Padat di Desktop)**
    - **Given** Owner membuka `/cockpit` dengan data akun Cockpit tersedia,
    - **When** layar dilihat pada browser HP (`360px–430px`) dan desktop (`≥ 768px`), serta Owner menyaring, mencari, atau mengetuk tombol aksi pada sebuah akun,
    - **Then** (1) ringkasan status tampil dalam **1 strip padat** (bisa diketuk untuk menyaring); (2) filter tampil sebagai **1 baris chip geser mendatar** berisi filter prioritas (`Semua`, `Konflik`, `Siap PRO`, `Cooldown`, `Turun FREE`) + tombol `+ Filter` yang membuka Bottom Sheet berisi seluruh 11 kategori filter dan pilihan urutan; (3) di browser HP (`< 768px`), **tidak ada tabel yang terpotong ke samping** — setiap akun dirender sebagai **kartu akun vertikal utuh** yang menampilkan bersamaan: email penuh, info Family/konflik, badge Kelayakan, badge Paket (`PRO`/`FREE`), status `Argon`, badge `Cooldown 12 Bulan`, serta tombol aksi langsung (`Cari Family PRO` / `Pindahkan`, tombol `Riwayat`, dan menu `⋯` untuk ubah status Argon/Paket atau hapus); (4) di desktop (`≥ 768px`), data tetap tampil dalam tabel operasional padat yang rapi; (5) seluruh kolom pencarian dan pilihan ubah status pada HP menggunakan ukuran teks minimal `16px` sehingga browser HP tidak melakukan pembesaran layar paksa,
    - **And** `BR-03`, `BR-04`, `BR-05`, dan `BR-10` terpenuhi.
    - **Field Definitions:**
      - `cockpit_filter`: enum (`all`, `free_candidates`, `in_pro_family`, `family_downgraded`, `cooldown_active`, `safe_to_move`, `conflicts`, `no_argon`, `need_verif`, `banned`, `untagged`), required, default `"all"`.
      - `cockpit_sort`: enum (`priority`, `expiry_asc`, `quota_desc`, `email_asc`), required, default `"priority"`.
      - `cockpit_search`: string, optional, default `""`, max 100 karakter.
      - `argon_status_override`: enum (`unknown`, `available`, `missing`), required, default `"unknown"`.
      - `plan_tier_override`: enum (`AUTO_FAMILY`, `PRO`, `FREE`), required, default `"AUTO_FAMILY"`.
    - **Verification:** Buka `/cockpit` pada lebar `360px` dan `390px` dengan 17 akun: verifikasi tidak ada scrollbar horizontal halaman/tabel; pada 1 kartu akun, pastikan alamat email dan tombol `Cari Family PRO` terlihat bersamaan tanpa geser layar. Tap kolom pencarian di Safari/Chrome mobile → halaman tidak auto-zoom.
  - [ ] **AC-04-02 (Reverse Flow — Reset Filter & Batal Hapus Akun)**
    - **Given** Owner mengaktifkan filter/pencarian di `/cockpit` atau mengetuk `Hapus Akun` pada menu `⋯` sebuah akun,
    - **When** Owner menekan `Reset Filter` atau menekan `Batal` pada konfirmasi hapus,
    - **Then** seluruh filter kembali ke `Semua`, urutan kembali ke `Prioritas Aksi`, atau penghapusan akun dibatalkan tanpa menghapus data akun dari daftar,
    - **And** tampilan tetap stabil tanpa berpindah halaman.
    - **Field Definitions:** `confirm_delete_account_id`: string/nullable, default `null`.
    - **Verification:** Pilih filter `Kena Ban` → klik `Reset Filter` → semua akun kembali tampil. Klik `Hapus` di menu akun → klik `Batal` → akun tetap ada.
  - [ ] **AC-04-03 (Error Handling — Gagal Muat Cockpit, Data Parsial Riwayat, Data Usang & Kosong)**
    - **Given** (a) data Cockpit gagal dimuat; (b) data riwayat cooldown gagal dimuat (`partial state`); (c) data terakhir diimpor `> 24 jam`; (d) belum ada akun Cockpit sama sekali (`empty state`); atau (e) ubah status Argon/Paket gagal tersimpan karena offline,
    - **When** kondisi tersebut terjadi,
    - **Then** (a) tampil banner error `"Gagal memuat daftar akun Cockpit. Periksa koneksi lalu coba lagi."` + tombol `Coba Lagi`; (b) daftar akun tetap tampil, badge cooldown menampilkan `"Status Cooldown Gagal Dimuat"` + banner *fail-safe* `"Riwayat cooldown gagal dimuat. Muat ulang sebelum memindahkan akun."` + tombol `Muat Ulang Riwayat`; (c) tampil strip informasi ringkas `"Data terakhir diperbarui lebih dari 24 jam lalu ([waktu]). Impor ulang snapshot untuk status terbaru."` + aksi `Impor`; (d) tampil *empty state* terpandu 3 langkah singkat + tombol `Impor Snapshot Pertama`; (e) status pada UI kembali ke nilai sebelumnya disertai pesan `"Gagal memperbarui status akun. Coba lagi saat koneksi stabil."`,
    - **And** `BR-07` dan `BR-08` terpenuhi.
    - **Field Definitions:** `is_stale_24h`: boolean, computed; `cockpit_error`: string/nullable; `history_error`: string/nullable.
    - **Verification:** Blokir data riwayat saat buka `/cockpit` di HP → daftar kartu akun tetap bisa dibaca, banner *fail-safe* & tombol `Muat Ulang Riwayat` tampil utuh tanpa terpotong.

---

#### `[US-05]` Bottom Sheet & Dialog Responsif untuk Formulir, Rekomendasi Family PRO, dan Riwayat Cooldown
- **Sebagai** Owner / Admin Pribadi, **saya ingin** seluruh formulir (tambah/edit Family & member, impor Cockpit, konfirmasi hapus dengan proteksi cooldown) serta panel Rekomendasi Family PRO dan Riwayat Cooldown tampil sebagai Bottom Sheet yang nyaman di HP dan Dialog/Side Drawer yang rapi di desktop, **sehingga** saya dapat mengisi formulir, menyalin panduan undangan, dan mengecek riwayat 12 bulan tanpa terpotong papan ketik ponsel. **Karena jika tidak**, kotak modal kecil di tengah layar sempit memaksa gulir yang kaku dan menutupi tombol simpan saat mengetik.
- **Acceptance Criteria:**
  - [ ] **AC-05-01 (Happy Path — Bottom Sheet di HP & Dialog/Side Drawer di Desktop)**
    - **Given** Owner membuka salah satu overlay dari `/admin`, `/cockpit`, atau `/storage` (`Tambah/Edit Family`, `Tambah/Edit Member`, `Hapus Konfirmasi`, `Impor Snapshot`, `Rekomendasi Family PRO`, `Riwayat Cooldown`, atau `Pengaturan`),
    - **When** overlay terbuka di browser HP (`< 768px`) maupun desktop (`≥ 768px`), dan Owner mengisi data valid lalu menekan tombol simpan/konfirmasi,
    - **Then** (1) di HP, overlay tampil sebagai **Bottom Sheet** dari bawah layar dengan pegangan atas, judul tetap di atas, area isi dapat digulir mulus, dan tombol aksi utama melekat di bawah di atas area aman ponsel; (2) di desktop, overlay tampil sebagai Dialog tengah (untuk form ringkas) atau Side Drawer kanan (untuk Rekomendasi & Riwayat); (3) seluruh field teks/email/tanggal/pilihan di HP berukuran minimal `16px`; (4) seluruh mekanisme bisnis eksisting tetap bekerja penuh (peringatan bertingkat Cooldown 12 bulan, pembuangan otomatis `refresh_token` pada Impor Snapshot, tombol salin email/sandi/tautan Google Family pada Rekomendasi) dan saat berhasil menutup overlay serta menampilkan pesan sukses spesifik sesuai aksinya (contoh: `"Family baru berhasil ditambahkan."`, `"Member berhasil ditambahkan ke [Nama Family]."`),
    - **And** `BR-04`, `BR-08`, dan `BR-10` terpenuhi.
    - **Field Definitions:**
      - `overlay_presentation`: enum (`bottom_sheet`, `modal_dialog`, `side_drawer`), computed dari lebar layar & jenis overlay.
      - `is_dirty`: boolean, computed (bernilai `true` bila Owner sudah mengubah minimal 1 isian formulir).
      - `is_submitting`: boolean, required, default `false`.
      - *(Seluruh definisi field bisnis masing-masing formulir — seperti `name` 1–120 karakter, `owner_email` format email valid max 254 karakter, `joined_at`/`left_at`, dan `removal_mode` — mewarisi kontrak penuh dari PRD Cockpit & PRD Cooldown tanpa perubahan).*
    - **Verification:** Buka `Tambah Family`, `Drawer Rekomendasi`, dan `Drawer Riwayat Cooldown` pada layar `390×844` → semuanya muncul sebagai Bottom Sheet dengan tombol simpan tetap terlihat dan bisa diketuk nyaman. Uji pada `1280×800` → muncul sebagai Dialog / Side Drawer rapi.
  - [ ] **AC-05-02 (Reverse Flow — Tutup Overlay & Proteksi Perubahan Belum Disimpan)**
    - **Given** Owner membuka sebuah formulir Bottom Sheet / Dialog dan telah mengetik sebagian isian (`is_dirty = true`), ATAU belum mengubah apa pun (`is_dirty = false`),
    - **When** Owner menekan `Batal`, ikon `×`, tombol `Escape`, atau mengetuk area latar belakang di luar panel saat tidak sedang `is_submitting`,
    - **Then** bila `is_dirty = false`: overlay langsung tertutup bersih; bila `is_dirty = true` pada formulir input data: tampil konfirmasi ringkas `"Perubahan belum disimpan. Tetap tutup formulir?"` dengan opsi `Lanjut Mengisi` dan `Buang Perubahan`; bila sedang `is_submitting = true`: penutupan ditahan agar hasil transaksi tidak menggantung,
    - **And** tidak ada data parsial yang tersimpan saat dibatalkan.
    - **Field Definitions:** `confirm_discard_open`: boolean, required, default `false`.
    - **Verification:** Buka `Tambah Family`, isi nama `"Test"`, ketuk area luar → muncul konfirmasi buang perubahan. Pilih `Lanjut Mengisi` → isian `"Test"` masih utuh. Pilih `Buang Perubahan` → sheet tertutup dan data tidak tersimpan.
  - [ ] **AC-05-03 (Error Handling — Validasi Field, Klik Ganda, Gagal Simpan & Sesi Habis)**
    - **Given** Owner mengirim formulir dengan field wajib kosong / format email tidak valid / tanggal keluar lebih awal dari tanggal masuk; ATAU menekan tombol simpan 2x cepat; ATAU penyimpanan gagal karena offline/timeout/konflik; ATAU sesi berakhir saat overlay terbuka,
    - **When** Owner menekan tombol simpan/konfirmasi,
    - **Then** (1) validasi menampilkan pesan tepat di bawah field terkait (contoh: `"Nama Family wajib diisi."`, `"Format email tidak valid."`, `"Tanggal keluar tidak boleh lebih awal dari tanggal masuk."`) dan memindahkan fokus ke field error pertama; (2) tombol simpan terkunci selama proses berlangsung sehingga klik ganda tidak mengirim transaksi ganda; (3) jika penyimpanan gagal karena jaringan/server, overlay **tetap terbuka**, **seluruh isian pengguna dipertahankan**, dan pesan spesifik tampil (`"Koneksi terputus. Perubahan belum tersimpan, silakan coba lagi."` / `"Sesi login kamu sudah berakhir. Silakan masuk ulang untuk melanjutkan."`),
    - **And** `BR-08` terpenuhi.
    - **Field Definitions:** `field_errors`: map<string, string>, optional; `form_error`: string/nullable.
    - **Verification:** Isi form `Tambah Member` dengan email salah → pesan error muncul di bawah field email. Isi valid lalu putuskan jaringan & klik Simpan → form tetap terbuka, input tidak hilang, pesan offline tampil, dan tombol Simpan kembali aktif untuk dicoba lagi.

---

#### `[US-06]` Halaman Ringkasan Google Drive (`/storage`) Ringkas & Selaras di HP dan Desktop
- **Sebagai** Owner / Admin Pribadi, **saya ingin** halaman `Storage` menampilkan ringkasan kapasitas pool gabungan yang ringkas dan daftar akun Drive terhubung yang mudah dipindai serta disinkronkan dari HP, **sehingga** saya dapat memantau sisa penyimpanan dan mendeteksi akun bermasalah (`5 GB / 15 GB`) dengan cepat. **Karena jika tidak**, kartu donat besar terpotong di layar HP dan tombol koneksi/sync tidak memiliki label jelas.
- **Acceptance Criteria:**
  - [ ] **AC-06-01 (Happy Path — Ringkasan Pool Ringkas, Sortir & Sinkronisasi Drive)**
    - **Given** Owner membuka `/storage` dengan minimal 1 akun Google Drive terhubung,
    - **When** halaman dirender di HP (`390×844`) dan desktop (`1280×800`), lalu Owner mengganti urutan (`Terpakai Terbanyak`, `Terpakai Tersedikit`, `Nama A–Z`, `Tanggal Ditambahkan`) atau menekan `Sync` pada satu akun / `Sync Semua`,
    - **Then** (1) kartu ringkasan pool tampil ringkas menampilkan total terpakai, kapasitas tersedia, kapasitas total, persentase dalam 1 bilah progres proporsional, jumlah akun terhubung, dan jumlah akun bermasalah (bila ada) tanpa terpotong di layar HP; (2) setiap kartu akun menampilkan identitas, status tautan Family (`Tertaut ke [Nama Family]` atau `Belum tertaut Family`), status kuota rendah (`Bermasalah · 15 GB` / `5 GB`) bila terdeteksi, bilah pemakaian, waktu sinkronisasi terakhir, dan tombol `Sync` serta `Putus` yang ramah sentuh; (3) setelah sinkronisasi sukses, angka terbarui dan pesan `"Kuota Drive berhasil disinkronkan."` / `"Semua akun Drive berhasil disinkronkan."` tampil,
    - **And** `BR-01`, `BR-03`, `BR-04`, dan `BR-05` terpenuhi.
    - **Field Definitions:**
      - `storage_sort`: enum (`used-desc`, `used-asc`, `name`, `date-added`), required, default `"used-desc"`.
      - `pool_used_label`: string, computed, format human-readable (`GB`/`TB`), contoh: `"2.6 TB"`.
      - `pool_total_label`: string, computed, contoh: `"60.1 TB"` atau `"Tak Terbatas"`.
      - `usage_pct`: number, computed, range `0..100`, satuan `%`, format `tabular`.
    - **Verification:** Buka `/storage` di `390×844` → kartu ringkasan pool dan minimal 1–2 kartu akun Drive terlihat utuh tanpa terpotong. Klik `Sync` pada 1 akun → tombol menampilkan status proses lalu toast sukses tampil.
  - [ ] **AC-06-02 (Reverse Flow — Batal Putus Koneksi Drive)**
    - **Given** Owner menekan tombol `Putus` pada sebuah kartu akun Drive,
    - **When** konfirmasi 2 langkah tampil (`"Putuskan koneksi Drive untuk [email]? Data Family tidak akan terhapus."`) dan Owner menekan `Batal`,
    - **Then** konfirmasi tertutup dan koneksi akun Drive tetap aktif tanpa perubahan apa pun,
    - **And** `BR-04` terpenuhi (mencegah putus koneksi tidak sengaja di layar sentuh).
    - **Field Definitions:** `confirm_disconnect_id`: string/nullable, default `null`.
    - **Verification:** Ketuk `Putus` → ketuk `Batal` → akun tetap berstatus terhubung di daftar.
  - [ ] **AC-06-03 (Error Handling — Gagal Sync, Akun Terputus, Parsial Tautan Family & Kosong)**
    - **Given** (a) sinkronisasi gagal karena jaringan atau izin Google dicabut; (b) akun berstatus `disconnected`; (c) daftar Family gagal dimuat sehingga status tautan tidak diketahui (`partial state`); atau (d) belum ada akun Drive terhubung (`empty state`),
    - **When** kondisi tersebut muncul,
    - **Then** (a) tampil pesan error `"Gagal menyinkronkan kuota Drive. Periksa koneksi atau hubungkan ulang akun."` tanpa memutus akun secara sepihak bila hanya gangguan jaringan sementara; (b) akun berstatus terputus menampilkan badge `Perlu Hubungkan Ulang` + aksi `Hubungkan Ulang`; (c) saat *partial state*, daftar akun Drive tetap tampil disertai banner `"Status tautan Family gagal dimuat. Daftar akun Drive tetap dapat dipantau."` + tombol `Muat Ulang`; (d) saat kosong, tampil panduan singkat + tombol `Hubungkan Google Drive`,
    - **And** `BR-07` dan `BR-08` terpenuhi.
    - **Field Definitions:** `account_status`: enum (`connected`, `disconnected`), required; `family_link_error`: string/nullable.
    - **Verification:** Simulasikan akun `disconnected` → badge `Perlu Hubungkan Ulang` tampil. Simulasikan gagal sync → pesan error tampil dan akun tetap ada di daftar.

---

### Should Have — P1

#### `[US-07]` Penyelarasan Halaman Masuk (`/login`) & Koneksi Langsung Drive via PIN (`/connect`)
- **Sebagai** Owner / Admin Pribadi (dan Operator Perangkat Tambahan ber-PIN), **saya ingin** halaman `/login` dan `/connect` menggunakan sistem visual operasional yang sama bersihnya, bebas ornamen dekoratif lama, dan nyaman diisi di browser HP, **sehingga** seluruh pintu masuk aplikasi terasa menyatu dan cepat dipakai di perangkat mana pun.
- **Acceptance Criteria:**
  - [ ] **AC-07-01 (Happy Path — Masuk Admin & Koneksi Drive via PIN)**
    - **Given** pengguna membuka `/login` atau `/connect` di browser HP maupun desktop,
    - **When** Owner menekan `Masuk dengan Google` di `/login`, ATAU memasukkan PIN valid (minimal 4 karakter) serta email opsional di `/connect` lalu menekan `Hubungkan Google Drive`,
    - **Then** halaman tampil rapi memakai sistem visual baru (tanpa ikon mahkota miring dan tanpa teks legal komersial palsu), semua bidang input berukuran minimal `16px` dan tombol minimal `44px`, alur redirect OAuth berjalan lancar, dan setelah kembali ke `/connect` tampil kartu ringkasan sukses `"Google Drive berhasil terhubung!"` lengkap dengan email, pemakaian kuota, info Family baru otomatis (bila terbentuk), serta peringatan kuota rendah (bila terdeteksi),
    - **And** `BR-04`, `BR-05`, dan `BR-06` terpenuhi.
    - **Field Definitions:**
      - `passcode`: string, conditionally required (wajib bila bukan sesi admin), panjang `4..64` karakter, default `""`, masked default dengan tombol lihat/sembunyikan.
      - `login_hint`: string, optional, format email valid bila diisi, max 254 karakter, contoh: `"owner@gmail.com"`.
    - **Verification:** Buka `/login` dan `/connect` di `390×844` → seluruh kartu pas di tengah tanpa scroll berlebih, input PIN tidak memicu auto-zoom, dan alur submit valid menampilkan state memuat lalu redirect/sukses.
  - [ ] **AC-07-02 (Reverse Flow — Kembali ke Login atau Hubungkan Akun Lain)**
    - **Given** pengguna berada di `/connect` sebelum atau sesudah menghubungkan satu akun Drive,
    - **When** pengguna mengetuk `Kembali ke Masuk` atau tombol `Hubungkan Akun Lain`,
    - **Then** navigasi kembali ke `/login` atau formulir `/connect` dibersihkan (email opsional dikosongkan, status hasil sebelumnya direset) agar siap menghubungkan akun berikutnya,
    - **And** tidak ada parameter URL sisa yang memicu proses ulang otomatis.
    - **Field Definitions:** `connected_result`: object/nullable, direset ke `null`.
    - **Verification:** Selesaikan 1 koneksi di `/connect` → klik `Hubungkan Akun Lain` → form bersih dan siap dipakai lagi.
  - [ ] **AC-07-03 (Error Handling — PIN Kosong/Salah, OAuth Batal/Expired & Klik Ganda)**
    - **Given** pengguna mengirim form `/connect` tanpa PIN (saat bukan admin), memasukkan PIN salah, menolak izin Google, membuka tautan callback kedaluwarsa, atau menekan tombol 2x cepat,
    - **When** permintaan diproses,
    - **Then** tombol terkunci selama proses (`disabled`), dan pesan error spesifik tampil:
      - PIN kosong: `"Masukkan PIN koneksi terlebih dahulu."`
      - PIN salah: `"PIN koneksi tidak sesuai. Periksa kembali di menu Pengaturan."`
      - Tautan kedaluwarsa: `"Tautan koneksi sudah kedaluwarsa. Silakan coba hubungkan kembali."`
      - Izin ditolak: `"Izin akses Google Drive dibatalkan."`
      - Gangguan jaringan: `"Tidak bisa memulai koneksi saat ini. Periksa jaringan lalu coba lagi."`,
    - **And** `BR-08` terpenuhi.
    - **Field Definitions:** `connect_error`: string/nullable; `connect_busy`: boolean, default `false`.
    - **Verification:** Submit `/connect` dengan PIN kosong → pesan validasi tampil tanpa memanggil layanan. Submit dengan PIN salah → pesan PIN tidak sesuai tampil dan input tetap dapat diperbaiki.

---

#### `[US-08]` Konsistensi Bahasa Antarmuka & Microcopy Operasional
- **Sebagai** Owner / Admin Pribadi, **saya ingin** seluruh label, tombol, status, *empty state*, dan pesan notifikasi di 5 halaman memakai Bahasa Indonesia yang konsisten, lugas, dan bebas istilah campur aduk, **sehingga** saya tidak perlu membaca ulang atau menerjemahkan pesan secara mental saat bekerja cepat.
- **Acceptance Criteria:**
  - [ ] **AC-08-01 (Happy Path — Konsistensi Bahasa & Empty State Informatif)**
    - **Given** Owner membuka seluruh 5 halaman (`/admin`, `/cockpit`, `/storage`, `/login`, `/connect`) beserta seluruh dialog/sheet/toast pada mode bahasa default (`Bahasa Indonesia`),
    - **When** setiap layar, tombol, label filter, status badge, *empty state*, dan toast diperiksa,
    - **Then** tidak ada lagi kalimat campuran Inggris–Indonesia dalam satu tampilan (kecuali istilah teknis/merek universal seperti `Google Drive`, `Family PRO`, `FREE`, `Cockpit`, `Argon`, `Cooldown`, `PIN`, `Sync`), duplikasi kunci terjemahan dibersihkan, dan setiap *empty state* menjelaskan langkah berikutnya secara singkat,
    - **And** `BR-05` terpenuhi.
    - **Field Definitions:** `ui_locale`: enum (`id`, `en`), default `"id"` *(keputusan apakah `"en"` dihapus penuh atau tetap dipertahankan di Pengaturan mengikuti `OQ-02`)*.
    - **Verification:** Audit seluruh 5 halaman + 6 state (loading/empty/error/success/partial/no-permission) → 0 label campuran EN/ID yang tidak disengaja.
  - [ ] **AC-08-02 (Reverse Flow)**
    - `N/A (konsistensi copy merupakan standar antarmuka global; bila toggle bahasa tetap dipertahankan sesuai OQ-02, pengguna dapat beralih kembali antar ID/EN di menu Pengaturan tanpa memengaruhi data)`.
  - [ ] **AC-08-03 (Error Handling — Fallback Pesan Error Eksternal)**
    - **Given** layanan eksternal atau server mengembalikan kode/pesan error tak dikenal atau kosong,
    - **When** aplikasi menampilkan notifikasi error kepada Owner,
    - **Then** aplikasi tidak menampilkan pesan mentah/kosong atau kode internal teknis tanpa penjelasan, melainkan menampilkan pesan cadangan Indonesia yang jelas: `"Terjadi kendala saat memproses permintaan. Silakan coba lagi."`,
    - **And** pesan dapat ditutup manual atau menghilang otomatis secara wajar.
    - **Field Definitions:** `fallback_error_text`: string, non-empty, default `"Terjadi kendala saat memproses permintaan. Silakan coba lagi."`.
    - **Verification:** Simulasikan respons gagal dengan body error kosong → toast menampilkan pesan cadangan Bahasa Indonesia yang benar.

---

### Could Have — P2

#### `[US-09]` Saklar Kepadatan Tampilan (*Kartu Ringkas* vs *Daftar Baris Padat*) di Halaman Families
- **Sebagai** Owner / Admin Pribadi, **saya ingin** bisa mengganti mode tampilan daftar Family antara `Kartu` dan `Baris Padat`, **sehingga** saat jumlah Family bertambah banyak saya bisa memindai lebih banyak Family sekaligus dalam satu layar.
- **Acceptance Criteria:**
  - [ ] **AC-09-01 (Happy Path)** Given Owner berada di `/admin`, when Owner memilih mode `Baris Padat` atau `Kartu` pada tombol pengalih tampilan, then daftar Family langsung beralih format tanpa memuat ulang data dan pilihan tersimpan di preferensi browser, and `BR-03` serta `BR-09` terpenuhi.
    - **Field Definitions:** `families_view_mode`: enum (`cards`, `rows`), required, default `"cards"` (atau `"rows"` jika Opsi C dipilih di `OQ-01`).
    - **Verification:** Ubah ke `Baris Padat` → refresh halaman → tetap di `Baris Padat` dan minimal 4 baris Family terlihat di layar HP.
  - [ ] **AC-09-02 (Reverse Flow)** Given mode `Baris Padat` aktif, when Owner memilih kembali `Kartu`, then tampilan langsung kembali ke mode `Kartu` tanpa kehilangan filter/pencarian aktif.
    - **Field Definitions:** `families_view_mode`: kembali ke `"cards"`.
    - **Verification:** Aktifkan filter `Tersedia`, ganti `Baris Padat` → `Kartu` → filter `Tersedia` tetap aktif.
  - [ ] **AC-09-03 (Error Handling)** Given penyimpanan lokal browser diblokir, when Owner mengganti mode tampilan, then mode tetap berubah untuk sesi berjalan tanpa error.
    - **Field Definitions:** `storage_fallback`: boolean, in-memory state.
    - **Verification:** Blokir penyimpanan lokal browser → klik pengalih tampilan → tampilan tetap beralih mulus.

#### `[US-10]` Pintasan Keyboard Operasional di Desktop
- **Sebagai** Owner / Admin Pribadi saat memakai laptop/monitor besar, **saya ingin** menekan `/` untuk langsung mengetik di kolom pencarian dan `Escape` untuk menutup dialog/drawer atau mengosongkan pencarian, **sehingga** navigasi di desktop makin cepat tanpa sering meraih mouse.
- **Acceptance Criteria:**
  - [ ] **AC-10-01 (Happy Path)** Given Owner berada di `/admin` atau `/cockpit` pada desktop tanpa fokus di dalam bidang input, when Owner menekan tombol `/`, then kursor langsung fokus ke kolom pencarian halaman aktif.
    - **Field Definitions:** `shortcut_key`: string (`"/"`, `"Escape"`).
    - **Verification:** Buka `/admin` di desktop, tekan `/` → fokus berpindah ke kolom cari; ketik karakter langsung masuk ke kolom cari.
  - [ ] **AC-10-02 (Reverse Flow)** Given fokus sedang berada di kolom pencarian dan tidak ada overlay terbuka, when Owner menekan `Escape`, then isi pencarian dibersihkan dan fokus dilepas dari kolom cari.
    - **Field Definitions:** `search_query`: direset ke `""`.
    - **Verification:** Ketik `"Fam"` di kolom cari → tekan `Escape` → input kosong dan daftar penuh tampil kembali.
  - [ ] **AC-10-03 (Error Handling)** Given Owner sedang mengetik di dalam bidang input/textarea formulir modal, when Owner menekan `/`, then karakter `/` tetap masuk sebagai teks biasa dan tidak mencuri fokus ke kolom pencarian di belakang modal.
    - **Field Definitions:** `is_input_focused`: boolean, computed.
    - **Verification:** Buka modal `Edit Family`, ketik `"PRO / 5TB"` di catatan → karakter `/` masuk ke field catatan, fokus tidak berpindah.

---

### Won't Have — P3 (Di Luar Rilis v1.0 Ini)
1. **Aplikasi Mobile Native (Android/iOS) atau Mode Offline Penuh dengan Sinkronisasi Antrean Lokal** — *Alasan:* Akar masalah saat ini adalah tata letak dan ergonomi di browser HP; menyelesaikannya di web responsif memberi dampak langsung tanpa biaya maintenance toko aplikasi. *Kondisi tinjau ulang:* Jika Owner mulai sering mengelola Family di area tanpa sinyal internet sama sekali.
2. **Perubahan Aturan Bisnis Inti (Cooldown 12 Bulan, Algoritma Rekomendasi Cockpit, atau Skema Enkripsi Sandi)** — *Alasan:* Logika bisnis baru saja disahkan dan teruji di dua PRD sebelumnya; mencampurnya ke PRD redesain UI berisiko menimbulkan bug regresi yang sulit dilacak. *Kondisi tinjau ulang:* Melalui PRD terpisah jika aturan Google Family berubah.
3. **Dashboard Analitik Grafik Historis (Tren Kuota / Riwayat Biaya Bulanan)** — *Alasan:* Tidak menjawab kebutuhan cek cepat harian di HP dan akan menambah kepadatan visual baru. *Kondisi tinjau ulang:* Di v2.0 jika Owner membutuhkan pelaporan jangka panjang.

---

### Traceability Matrix (P0 Wajib)
| Section 1 Pain Point / JTBD | P0 Story ID | P0 Story Title | Acceptance Criteria IDs | Section 3 Contract / Constraint Reference |
| :--- | :--- | :--- | :--- | :--- |
| Navigasi ikon tanpa label terpecah antar halaman & gaya visual lama kurang rapi (1.1, 1.2) | `US-01` | Kerangka Navigasi Terpadu (App Shell) & Konsistensi Sistem Visual | `AC-01-01`, `AC-01-02`, `AC-01-03` | 3.1 `UiPreferenceState`, 3.2 `AppShell` & `DESIGN.md`, `NF-02`, `NF-03`, `NF-04`, `NF-05` |
| Layar awal HP habis oleh kotak KPI raksasa & filter tabrakan saat scroll (1.1, 1.2) | `US-02` | Halaman Families Ringkas di Layar Pertama HP | `AC-02-01`, `AC-02-02`, `AC-02-03` | 3.1 Kontrak Query `families`, 3.2 `/admin` UI States & Breakpoints, `NF-01`, `NF-02`, `NF-06` |
| Kartu Family terlalu tinggi, tombol kecil berdempetan rawan salah ketuk, Sync All hilang di HP (1.1, 1.2, 1.4) | `US-03` | Kartu/Baris Family Proporsional, Aksi Ramah Sentuh & Proteksi Aksi Sensitif | `AC-03-01`, `AC-03-02`, `AC-03-03` | 3.1 `save-family`, `reveal-family-password`, `drive-sync-quota`, 3.2 `ActionMenu`, `NF-04`, `NF-05` |
| Tabel Cockpit terpotong horizontal di HP & 11 filter menumpuk 4 baris (1.1, 1.2) | `US-04` | Halaman Akun Cockpit Bebas Scroll Menyamping di Browser HP | `AC-04-01`, `AC-04-02`, `AC-04-03` | 3.1 `cockpit-import` & Query `cockpit_accounts`/`account_family_history`, 3.2 `/cockpit` Responsive Contract, `NF-02`, `NF-04` |
| Modal kaku terpotong keyboard ponsel & drawer sesak saat kelola data/cooldown di HP (1.1, 1.2) | `US-05` | Bottom Sheet & Dialog Responsif untuk Formulir, Rekomendasi & Riwayat | `AC-05-01`, `AC-05-02`, `AC-05-03` | 3.1 State Machine Overlay & seluruh API Mutasi Eksisting, 3.2 `ResponsiveSheet`, `NF-04`, `NF-06` |
| Halaman Storage dengan header tinggi ikon-only & kartu agregat terpotong di HP (1.1, 1.2) | `US-06` | Halaman Ringkasan Google Drive Ringkas & Selaras | `AC-06-01`, `AC-06-02`, `AC-06-03` | 3.1 `drive-connect-url`, `drive-sync-quota`, `drive-disconnect`, 3.2 `/storage` UI States, `NF-02`, `NF-04` |

---

## 2.3 Alur Pengguna (User Flow & Use Cases)

### Alur Utama (Happy Path)

#### `UC-UI-001`: Cek Cepat Slot & Kelola Family di Browser HP
- **Actor:** Owner / Admin Pribadi
- **Trigger:** Owner membuka `trial-manager` lewat Chrome Android / Safari iOS saat sedang di luar rumah.
- **Flow:**
  1. Owner membuka `/admin` → App Shell merender header 1 baris, strip ringkasan 1 baris (`Family · Penuh · Slot · Member`), kolom cari instan, chip filter 1 baris, dan **langsung menampilkan minimal 2 Family di layar pertama**.
  2. Owner mengetuk chip `Tersedia` atau mengetik nama/email di kolom cari → daftar langsung tersaring tanpa tabrakan dengan header saat digulir.
  3. Owner mengetuk `Salin` pada email owner Family target → toast `"Email owner disalin."` tampil; atau mengetuk tombol `Member` → daftar member & badge Cooldown terbuka langsung di tempat.
  4. Bila butuh menambah member, Owner mengetuk `+ Tambah Member` → Bottom Sheet muncul dari bawah layar dengan tombol `Simpan` mudah dijangkau ibu jari; setelah simpan, daftar dan hitungan slot langsung terbarui.
- **Business Rules:**
  - Pre-checks: Sesi `admin` valid (`BR-06`).
  - Side effects: Penambahan member bertipe `pribadi` tetap memicu pencatatan riwayat Cooldown 12 bulan sesuai aturan eksisting (`BR-10`).

#### `UC-UI-002`: Triage Konflik & Penempatan Akun Cockpit di Browser HP
- **Actor:** Owner / Admin Pribadi
- **Trigger:** Owner melihat lencana peringatan pada tab `Cockpit` di Bilah Navigasi Bawah dan mengetuknya.
- **Flow:**
  1. Halaman `/cockpit` terbuka dengan banner konflik ringkas, strip ringkasan 1 baris, dan chip filter 1 baris.
  2. Owner mengetuk chip `Konflik` atau `Siap PRO` → daftar akun tampil sebagai **kartu vertikal utuh** tanpa geser menyamping.
  3. Owner membaca alamat email, status `Argon`, dan status `Cooldown` secara bersamaan lalu mengetuk tombol `Cari Family PRO` / `Pindahkan`.
  4. Bottom Sheet Rekomendasi Family PRO muncul dari bawah layar menampilkan daftar Family bebas konflik ganda & Drive lega, lengkap dengan tombol salin email/sandi dan konfirmasi penempatan (beserta peringatan cooldown bila berlaku).
- **Business Rules:**
  - Pre-checks: Sesi `admin` valid; data riwayat cooldown dimuat atau dalam mode *fail-safe* (`BR-07`, `BR-10`).
  - Side effects: Penempatan akun mencatat keanggotaan Family & riwayat cooldown secara konsisten.

#### `UC-UI-003`: Cek & Sinkronisasi Kuota Drive di Browser HP
- **Actor:** Owner / Admin Pribadi
- **Trigger:** Owner mengetuk tab `Storage` di Bilah Navigasi Bawah.
- **Flow:**
  1. Halaman `/storage` menampilkan kartu ringkasan pool gabungan yang ringkas + daftar akun Drive terhubung.
  2. Owner melihat akun yang berstatus `Bermasalah · 15 GB` di bagian atas atau mengetuk `Sync` pada akun tertentu / `Sync` di header.
  3. Status pemakaian kuota terbarui dan toast konfirmasi tampil.
- **Business Rules:**
  - Pre-checks: Sesi `admin` valid (`BR-06`).
  - Side effects: Jika sinkronisasi mendeteksi penurunan kuota `5 GB / 15 GB`, aturan peringatan & penandaan Family terkait tetap berjalan seperti biasa (`BR-10`).

---

### Alur Balik (Reverse Flow)

#### `UC-UI-004`: Membatalkan Formulir / Overlay atau Mengatur Ulang Filter
- **Trigger:** Owner menekan `Batal`, ikon `×`, tombol `Back`/`Escape`, atau mengetuk luar Bottom Sheet; atau menekan `Reset Filter`.
- **Flow:**
  1. Jika tidak ada perubahan pada formulir (`is_dirty = false`), overlay langsung tertutup dan halaman kembali ke posisi gulir sebelumnya.
  2. Jika ada perubahan yang belum disimpan (`is_dirty = true`), konfirmasi `"Perubahan belum disimpan. Tetap tutup formulir?"` muncul; Owner dapat memilih `Lanjut Mengisi` atau `Buang Perubahan`.
  3. Jika Owner memilih `Reset Filter`, seluruh filter dan pencarian kembali ke kondisi awal.
- **Business Rules:**
  - Pre-checks: Penutupan overlay ditahan sementara jika aksi penyimpanan sedang berjalan (`is_submitting = true`, `BR-08`).
  - Side effects: Tidak ada perubahan data di server; memori sandi yang sempat dibuka langsung dibersihkan.

---

### Alur Cabang (Branch Flow)

#### `UC-UI-005`: Penanganan Offline, Sesi Kedaluwarsa, Data Parsial & Akses Ditolak
- **Trigger / Condition:** Koneksi ponsel terputus saat di luar ruangan, sesi login berakhir, sebagian layanan pendukung gagal merespons, atau pengguna non-admin mengakses route admin.
- **Flow:**
  1. **Offline saat simpan:** Aksi gagal → tombol kembali aktif, input formulir dipertahankan, pesan `"Koneksi terputus. Perubahan belum tersimpan, silakan coba lagi."` tampil.
  2. **Sesi habis:** Redirect aman ke `/login` disertai pesan `"Sesi login kamu sudah berakhir. Silakan masuk ulang untuk melanjutkan."`.
  3. **Data parsial (riwayat/Drive gagal):** Daftar utama tetap tampil agar Owner tetap bisa membaca data, disertai banner peringatan spesifik dan tombol `Muat Ulang` (`BR-07`).
  4. **Akses non-admin:** Route admin diblokir sebelum App Shell admin tampil (`BR-06`).
- **Business Rules:**
  - Pre-checks: Pengecekan peran dilakukan sebelum merender komponen halaman admin.
  - Side effects: Tidak ada perubahan optimistik palsu di layar ketika penulisan ke server gagal.

---

### Interaksi Multi-Tab / Perangkat Bersamaan (*Concurrent Access*)
Karena Owner kerap membuka `trial-manager` di laptop/desktop dan sekaligus mengeceknya di browser HP:
- Pembaruan latar belakang (auto-refresh data Family 15 detik & auto-sync Drive 5 menit) berjalan senyap tanpa menggeser tata letak kartu secara tiba-tiba, **tidak menutup Bottom Sheet/Dialog yang sedang terbuka**, dan **tidak menimpa teks yang sedang diketik Owner di dalam formulir** (`NF-06`).
- Jika Owner mencoba menghapus/mengubah entitas yang baru saja dihapus dari perangkat lain, sistem menampilkan pesan error spesifik dan menyediakan tombol `Muat Ulang` untuk menyelaraskan daftar terbaru.

---

## 2.4 Aturan Bisnis (Business Rules)

| ID | Nama Aturan | Trigger | Kondisi | Outcome Wajib | AC Terkait |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`BR-01`** | Paritas Fitur & Navigasi 1 Ketukan | Halaman admin dimuat pada viewport apa pun (`≥ 360px`) | Pengguna berstatus `admin` | Seluruh halaman utama (`Families`, `Cockpit`, `Storage`, `Pengaturan`) dapat diakses dalam 1 ketukan dengan label teks jelas; tidak ada aksi operasional penting (termasuk `Sync Semua Drive`) yang dihilangkan di browser mobile. | `AC-01-01`, `AC-03-01`, `AC-06-01` |
| **`BR-02`** | Kepadatan Layar Pertama Mobile (*Above-the-Fold*) | Halaman `/admin` dimuat pada layar HP `390×844` | Minimal terdapat `>= 2` Family aktif | Ringkasan KPI tampil dalam 1 baris padat, kontrol cari/filter tidak bertabrakan dengan header saat digulir, dan minimal 2 kartu/baris Family langsung terlihat di layar pertama tanpa scroll. | `AC-02-01` |
| **`BR-03`** | Anti-Scroll Menyamping di Mobile | Halaman daftar (`/admin`, `/cockpit`, `/storage`) dirender pada lebar `< 768px` | Lebar viewport `360px–767px` | Tidak boleh ada tabel atau kartu yang memaksa geser menyamping; identitas utama (nama Family / email akun) dan tombol aksi utamanya selalu terlihat bersamaan dalam satu kartu/baris vertikal. | `AC-02-01`, `AC-04-01`, `AC-06-01`, `AC-09-01` |
| **`BR-04`** | Ergonomi Sentuh & Pemisahan Aksi Destruktif | Komponen interaktif dirender pada layar sentuh (`< 768px` atau *coarse pointer*) | Elemen berupa tombol, tab, input, atau menu aksi | Area ketuk minimal `44 × 44 px` dengan jarak antar kontrol sensitif minimal `8 px`; input/select minimal `16px`; tidak ada fitur *hover-only*; aksi destruktif (`Hapus`, `Putus`, `Keluarkan`) dipisah dari aksi baca/salin dan wajib melalui konfirmasi eksplisit. | `AC-01-01`, `AC-02-01`, `AC-03-01`, `AC-04-01`, `AC-05-01`, `AC-06-01`, `AC-06-02`, `AC-07-01` |
| **`BR-05`** | Disiplin Visual *Operate Mode* (Anti-AI Slop) | Seluruh komponen UI dirender pada Dark maupun Light Mode | Semua 5 halaman aktif & overlay | Nol font serif pada label/tombol/angka; seluruh nilai numerik sejajar vertikal (*tabular*); nol animasi berkedip dekoratif pada badge statis; warna semantik (hijau/amber/merah) hanya dipakai untuk status data nyata; nol teks/ornamen toko publik usang. | `AC-01-01`, `AC-02-01`, `AC-03-01`, `AC-04-01`, `AC-06-01`, `AC-07-01`, `AC-08-01` |
| **`BR-06`** | Gerbang Akses & Privasi Kredensial | Pengunjung membuka route mana pun atau melihat kartu Family | Peran bukan `admin`, sesi habis, atau sandi belum diminta | Route `/admin`, `/cockpit`, `/storage` tertutup bagi non-admin tanpa merender App Shell admin; `/connect` wajib PIN valid atau sesi admin; sandi Family tetap tersembunyi sampai Owner menekan `Lihat` atau `Salin`. | `AC-01-03`, `AC-03-01`, `AC-07-01` |
| **`BR-07`** | Degradasi Aman pada Status Parsial (*Fail-Safe*) | Data utama berhasil dimuat tetapi data pendukung (Drive / Riwayat Cooldown / Tautan Family) gagal | Terjadi error pada layanan pendukung | Daftar utama tetap tampil dapat dibaca; indikator bagian yang gagal tampil jelas disertai tombol `Muat Ulang`; aksi berisiko cooldown tetap memicu peringatan *fail-safe* sesuai PRD Cooldown. | `AC-02-03`, `AC-04-03`, `AC-06-03` |
| **`BR-08`** | Idempotensi Submit & Pertahanan Input Formulir | Owner menekan tombol submit/aksi asinkron | Aksi sedang diproses atau gagal karena error jaringan/server | Tombol terkunci selama proses berlangsung untuk mencegah klik ganda; jika gagal, overlay tetap terbuka dan seluruh isian formulir tetap utuh agar Owner bisa mencoba lagi tanpa mengetik ulang. | `AC-03-03`, `AC-04-03`, `AC-05-01`, `AC-05-02`, `AC-05-03`, `AC-06-03`, `AC-07-03` |
| **`BR-09`** | Persistensi Preferensi UI Lokal | Owner mengganti tema (`dark`/`light`) atau mode kepadatan tampilan | Penyimpanan browser tersedia atau diblokir | Preferensi tersimpan lokal per browser dan diterapkan ulang saat dibuka kembali; jika browser memblokir penyimpanan lokal, preferensi tetap berlaku untuk sesi berjalan tanpa error. | `AC-01-01`, `AC-01-03`, `AC-09-01`, `AC-09-03` |
| **`BR-10`** | Nol Regresi Logika Bisnis Eksisting | Seluruh alur CRUD Family/Member, Impor Cockpit, Cooldown 12 Bulan, dan Drive OAuth dijalankan pasca redesain | Setiap aksi mutasi/sinkronisasi | Aturan enkripsi sandi server-side, pembuangan `refresh_token` di browser saat impor Cockpit, deteksi konflik Family ganda, perhitungan Cooldown 12 bulan, dan deteksi storage rendah `5 GB / 15 GB` bekerja identik dengan sebelum redesain. | `AC-03-01`, `AC-04-01`, `AC-05-01`, `UC-UI-001`..`003` |

### Authorization / RBAC Matrix
| Role | `/login` | `/connect` | `/admin` (Families) | `/cockpit` (Akun Cockpit) | `/storage` (Google Drive) | Pengaturan & PIN Drive |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Owner (`admin`)** | Redirect ke `/admin` | ✅ (Bypass PIN otomatis) | ✅ Penuh | ✅ Penuh | ✅ Penuh | ✅ Penuh |
| **Non-Admin / Belum Login (`public` / `anonymous`)** | ✅ (Gerbang masuk) | ✅ Kondisional (Wajib PIN rahasia valid) | ❌ Ditolak (`no-permission`) | ❌ Ditolak (`no-permission`) | ❌ Ditolak (`no-permission`) | ❌ Ditolak (`no-permission`) |

### Audit Trail & Source of Truth
- **Audit Trail:** Tidak ada entitas audit baru; seluruh riwayat perpindahan Family (`account_family_history`), kunci cooldown manual (`account_cooldown_locks`), dan status sinkronisasi Drive tetap tercatat persis seperti kontrak PRD sebelumnya.
- **Source of Truth:**
  - Data operasional (Family, Member, Drive, Cockpit, Cooldown): Database Supabase (autoritatif).
  - Preferensi tampilan (`theme`, `language`, `families_view_mode`): Penyimpanan lokal browser per perangkat.
  - Pedoman visual & token desain: `PRODUCT.md` dan `DESIGN.md` di root repositori (single source of truth untuk seluruh implementasi UI).

---

## 2.5 Validasi NSM melalui P0

### Referensi Metrik Section 1.4 *(Tidak Didefinisikan Ulang)*
- **NSM (1):** Tingkat Penyelesaian Tugas Rutin dari Browser Mobile (Target: `≥ 95%` dalam 14 hari).
- **Leading (1):** Waktu Cek Cepat di Browser HP (Target: `≤ 10 detik`).
- **Counter (1):** Insiden Regresi Fungsi & Salah Tekan Aksi Sensitif (Target: `0` dalam 28 hari).

### Kontribusi P0 Story ke Leading Metric & NSM
| P0 Story ID | Perubahan Perilaku yang Dihasilkan | Kontribusi ke Leading Metric & NSM | Sinyal Validasi |
| :--- | :--- | :--- | :--- |
| `US-01` | Berpindah antar `Families`, `Cockpit`, `Storage`, dan `Pengaturan` dalam 1 ketukan ibu jari | Menghilangkan waktu kebingungan mencari halaman di HP | Perpindahan lintas halaman tuntas dalam 1 ketukan pada uji mobile |
| `US-02` | Langsung membaca daftar Family di layar pertama HP & menyaring tanpa tabrakan header | Memangkas waktu cek cepat dari scroll panjang ke `< 10 detik` | Uji visual `390×844` menampilkan ≥ 2 Family di layar awal & 0 overlap |
| `US-03` | Menyalin kredensial & mengelola member dari kartu ringkas tanpa salah pencet tombol hapus | Menjaga guardrail `0` insiden salah ketuk & memastikan `Sync All` jalan di HP | Semua aksi Family berhasil dari HP tanpa berpindah ke desktop |
| `US-04` | Membaca email + status + menekan `Cari Family PRO` pada kartu Cockpit utuh tanpa geser samping | Menghilangkan kegagalan tugas Cockpit di HP akibat tabel terpotong | 100% alur triage & rekomendasi Cockpit selesai di lebar `360px–390px` |
| `US-05` | Mengisi formulir, rekomendasi, dan riwayat cooldown lewat Bottom Sheet ramah ibu jari | Menghilangkan kasus Owner menunda edit/tambah data sampai membuka laptop | Pengisian formulir & proteksi cooldown selesai nyaman saat keyboard HP terbuka |
| `US-06` | Memantau agregat pool & sync akun Drive tanpa kartu terpotong di layar HP | Melengkapi penyelesaian seluruh tugas rutin dari HP | Pengecekan kuota & sync Drive tuntas dalam 1 sesi mobile |

### Cek Kausalitas & Confounder
| Hubungan | Mengapa Kausal (Bukan Sekadar Korelasi) | Confounder Utama | Mitigasi |
| :--- | :--- | :--- | :--- |
| P0 (`US-01..06`) → Leading (`≤ 10 detik`) → NSM (`≥ 95%`) | Hambatan utama yang membuat Owner gagal/enggan memakai HP adalah hambatan fisik tata letak (kotak raksasa, overlap header, tabel terpotong, target sentuh kecil). Menghilangkannya secara langsung menurunkan gesekan penyelesaian tugas. | Jaringan seluler lambat saat di luar rumah atau gangguan sementara Google/Supabase bisa membuat sesi tampak lambat/gagal meski UI sudah optimal. | Pisahkan kegagalan jaringan eksternal dari kegagalan UI dengan pesan error jelas + tombol `Coba Lagi` serta pertahanan input formulir (`BR-08`). |

### Aturan Keputusan (Launch / Iterate / Rollback)
- **Lanjut (*Launch & Keep*):** Jika setelah 14 hari penggunaan nyata di browser HP, Leading Metric `≤ 10 detik`, NSM `≥ 95%`, dan Counter Metric tetap `0` regresi & `0` salah ketuk → rilis dianggap berhasil penuh dan dapat lanjut ke P2 (`US-09`, `US-10`).
- **Iterasi (*Iterate*):** Jika Counter Metric aman (`0`), tetapi Owner masih merasa salah satu layar terlalu padat atau terlalu longgar di HP → sesuaikan skala kepadatan/spacing di `DESIGN.md` dan token CSS tanpa membongkar ulang struktur halaman.
- **Tahan / Rollback (*Pause / Rollback*):** Jika Counter Metric terlanggar (ada regresi fitur eksisting seperti Cooldown Guard tidak muncul, sandi gagal dibuka, atau terjadi salah hapus karena posisi tombol) → hentikan perubahan pada modul terkait dan perbaiki segera sebelum digunakan harian.

---

# Phase 3: How & Next

## 3.1 Entitas Backend Utama & Kontrak Non-Regresi

### Domain Model & Bounded Context
Redesain ini beroperasi secara ketat pada **Presentation & Design System Layer** (`src/styles/`, `src/components/layout/`, `src/components/ui/`, dan tampilan halaman di `src/components/`). **Tidak ada migrasi skema database baru (`Zero DB Migration`)** dan **tidak ada perubahan logika domain** pada `src/lib/` (`familyUtils.js`, `cockpitLogic.ts`, `cockpitParser.ts`, `cooldownLogic.ts`) maupun `supabase/functions/`.

### Entitas yang Dikonsumsi UI & Entitas Preferensi Lokal
| Entity | Field Utama (nama: tipe, wajib/opsional, constraint, default) | Relationships / Sumber |
| :--- | :--- | :--- |
| **`Family`** *(Eksisting — read/write via `useSupabaseData`)* | `id: uuid (req)`, `name: string (req, 1..120)`, `ownerEmail: string (opt, email)`, `expiryDate: iso-date (opt)`, `storageUsed: number (opt, >=0)`, `isBanned: boolean (def false)`, `planStatus: enum('pro_active','downgraded_free')`, `downgradeNote: string (opt)`, `soldAt: timestamp (opt)`, `credentialStatus: enum('available','missing','unreadable')` | `1:N` ke `Member`; dicocokkan dengan `ConnectedAccount` & `CockpitAccount` via email (*case-insensitive*). |
| **`Member`** *(Eksisting)* | `id: uuid (req)`, `family_id: uuid (req)`, `name: string (req, 1..80)`, `email: string (req, email)`, `memberType: enum('pribadi','pembeli')`, `addedAt: timestamp (req)`, `expiryDate: iso-date (opt)` | `N:1` ke `Family`. |
| **`ConnectedAccount`** *(Eksisting — via `useConnectedAccounts`)* | `id: uuid (req)`, `email: string (opt)`, `displayName: string (opt)`, `status: enum('connected','disconnected')`, `usedBytes: number (>=0)`, `totalBytes: number\|null`, `availableBytes: number\|null`, `lastSyncedAt: timestamp (opt)` | Dicocokkan ke `Family` untuk agregasi pool Drive. Token tidak pernah dikirim ke client. |
| **`CockpitAccount`** *(Eksisting — via `useCockpitAccounts`)* | `id: uuid (req)`, `email: string (req, email)`, `planTier: enum('AUTO_FAMILY','PRO','FREE')`, `eligibilityStatus: enum('bisa','ban','need_verif','untagged')`, `argonStatus: enum('available','missing','unknown')`, `quotas: CockpitQuotaItem[]`, `lastSyncedAt: timestamp (req)` | Dicocokkan dengan `Family` & `AccountCooldownSummary`. |
| **`AccountFamilyHistoryEntry` & `AccountCooldownLock`** *(Eksisting — via `useAccountFamilyHistory`)* | `accountEmail: string (req)`, `familyNameSnapshot: string (req)`, `joinedAt: date (req)`, `leftAt: date (opt)`, `countsForCooldown: boolean (def true)`, `isLocked: boolean`, `cooldownEndsAt: date (opt)` | Dihitung menjadi `AccountCooldownSummary` di `cooldownLogic.ts`. |
| **`UiPreferenceState`** *(Lokal browser — `[Usulan - perlu konfirmasi engineering]`)* | `theme: enum('dark','light') (req, def 'dark', key 'theme')`, `language: enum('id','en') (req, def 'id', key 'fm_language')`, `familiesViewMode: enum('cards','rows') (opt, def 'cards', key 'tm_families_view')` | Disimpan di `localStorage` dengan *try/catch* in-memory fallback (`BR-09`). |

### API & Integration Contract (Kontrak Eksisting yang Wajib Tetap Utuh)
| Method | Endpoint / Edge Function | Request (field, tipe, wajib?) | Response (field, tipe) | Error Cases / Notes |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/functions/v1/save-family` | `id (opt)`, `name (req)`, `owner_email (req)`, `owner_password (opt)`, `expiry_date (req)`, `notes (opt)` | `{ family: Family }` | `401/403` non-admin; `400` validasi gagal. Form UI wajib pertahankan input saat gagal (`BR-08`). |
| `POST` | `/functions/v1/reveal-family-password` | `family_id: uuid (req)` | `{ password: string }` | `404` sandi belum diisi; `401/403` sesi habis. Nilai hanya hidup di state lokal selama reveal aktif (`BR-06`). |
| `POST` | `/functions/v1/cockpit-import` | `accounts: CockpitImportAccountInput[] (req)` *(tanpa `refresh_token`)* | `{ imported, created, updated, skipped, synced_at }` | `400` payload kosong/format salah; `refresh_token` wajib dibuang di browser sebelum kirim (`BR-10`). |
| `POST` | `/functions/v1/drive-connect-url` | `redirect_path (req)`, `login_hint (opt)`, `intent (opt)`, `passcode (cond-req di /connect)` | `{ url: string }` | `401` PIN salah; `429` terlalu banyak percobaan PIN. |
| `POST` | `/functions/v1/drive-complete-connect` | `code (req)`, `state (req)`, `nonce (req)` | `{ account, createdFamily?, lowStorageTier?, expiredFamilies? }` | `400` state kedaluwarsa/tidak cocok. |
| `POST` | `/functions/v1/drive-sync-quota` | `account_id: uuid (opt — kosong = sync all)` | `{ results: SyncAccountResult[] }` | Kegagalan jaringan sementara tidak boleh memutus akun (`BR-07`). |
| `POST` | `/functions/v1/drive-disconnect` | `account_id: uuid (req)` | `{ disconnected: boolean }` | Wajib melalui konfirmasi 2 langkah di UI (`BR-04`). |
| `POST` | `/functions/v1/drive-connect-pin` | `action: 'status'\|'set'\|'clear'`, `pin (cond-req, >=4 char)` | `{ configured, source, updatedAt }` | Hanya admin di panel Pengaturan. |

### Status Machine (Overlay / Responsive Sheet & Siklus Muat Halaman)
```text
[Overlay Closed]
   |--[tap trigger]--> [Overlay Open (Clean, is_dirty=false)]
                          |--[user edits input]--> [Overlay Dirty (is_dirty=true)]
                          |                           |--[tap Cancel/Backdrop/Esc]--> [Confirm Discard]
                          |                           |                                 |--[Lanjut Mengisi]--> [Overlay Dirty]
                          |                           |                                 \--[Buang Perubahan]--> [Overlay Closed]
                          |                           \--[tap Submit (valid)]--> [Submitting (locked)]
                          |--[tap Submit (valid, no edit needed)]--> [Submitting (locked)]
                          \--[tap Cancel/Backdrop/Esc]--> [Overlay Closed]

[Submitting (locked)]
   |--[API success]--> [Overlay Closed] + Toast Sukses
   |--[API/network error]--> [Overlay Dirty (input retained)] + Pesan Error + Tombol Aktif
   \--[Session expired]--> Redirect [/login] + Pesan Sesi Habis

[Page Load]
   |--[fetching]--> [Loading (Skeleton)]
                       |--[auth failed / non-admin]--> [No-Permission / Redirect /login]
                       |--[primary failed]--> [Error State + Muat Ulang]
                       |--[primary ok, secondary failed]--> [Partial State (Data Utama + Banner Peringatan)]
                       |--[primary ok, count=0]--> [Empty State Terpandu]
                       \--[primary ok, count>0]--> [Success State]
```

---

## 3.2 Halaman Frontend Utama & Arsitektur Sistem Desain

### Prasyarat Arsitektur Desain (Phase 0 Sebelum Refaktor Komponen)
1. **Membuat `PRODUCT.md`** di root repositori (kebenaran produk untuk `/impeccable`: platform `web`, mode `Operate`, pengguna tunggal Owner, alur & batasan).
2. **Mengunci `DESIGN.md`** di root repositori setelah konfirmasi `OQ-01..03`:
   - Menyimpan palet `oklch()` (Dark & Light), skala tipografi kerja (tanpa serif display; 1 sans kerja + 1 mono dengan `tabular-nums`), skala spacing & radius, aturan durasi transisi (`150–250ms` untuk state change saja), aturan *Do's and Don'ts*, dan lulus validasi kontras WCAG 2.1 AA.
3. **Migrasi Token CSS-First di Tailwind v4** `[Usulan - perlu konfirmasi engineering]`:
   - Memindahkan seluruh token semantik (`--surface-canvas`, `--surface-card`, `--surface-elevated`, `--surface-rail`, `--border-subtle`, `--border-strong`, `--ink-primary`, `--ink-muted`, `--accent-primary`, `--accent-soft`, `--status-ok`, `--status-warn`, `--status-danger`) ke `@theme` & `.light` override di `src/index.css`.
   - Menghapus `tailwind.config.js` lama agar tidak ada *config drift* dan menghentikan pola ternary manual `theme === 'light' ? ... : ...` di dalam komponen.
4. **Shared App Shell & Primitives UI** `[Usulan - perlu konfirmasi engineering]`:
   - Membangun kerangka bersama `src/components/layout/AppShell.tsx` (`MobileBottomNav`, `DesktopSideRail`, `CompactPageHeader`) dan primitif di `src/components/ui/` (`Button`, `Badge`, `ResponsiveSheet`, `SummaryStrip`, `FilterChipBar`, `ActionMenu`, `SkeletonList`, `EmptyState`).
   - Memecah file monolitik `FamilyCard.jsx` (1.242 baris) dan `CockpitPage.jsx` (1.380 baris) menjadi sub-komponen fokus (mis. `FamilyCardHeader`, `FamilySlotRail`, `FamilyCredentialsRow`, `FamilyMembersPanel`, `CockpitMobileCard`, `CockpitDesktopTable`) sekaligus menghapus dead code storefront publik (`readOnly`, harga publik, `Buy Account`).

### Key Pages
| Page / Route | Purpose | Key Actions |
| :--- | :--- | :--- |
| **Families** (`/admin`) | Pusat pantau & kelola seluruh Family PRO, slot, kredensial, dan member | Cek ringkasan 1 baris, cari instan, filter/urut (via Bottom Sheet di HP), salin email/sandi, kelola member & riwayat cooldown, tambah/edit/hapus Family, `Sync Semua Drive` |
| **Akun Cockpit** (`/cockpit`) | Pemantauan sebaran akun pribadi, deteksi konflik Family ganda, status Argon & Cooldown 12 bulan | Impor snapshot JSON, filter 11 kategori (1 baris + sheet), cari akun, ubah status Argon/Paket, buka Rekomendasi Family PRO, buka Riwayat Cooldown |
| **Google Drive** (`/storage`) | Pantau total kapasitas pool gabungan & status akun Drive terhubung | Hubungkan akun Drive baru, `Sync Semua` / per akun, deteksi akun bermasalah (`5 GB / 15 GB`), urutkan akun, putuskan koneksi (2 langkah) |
| **Masuk Admin** (`/login`) | Gerbang autentikasi tunggal Owner | Masuk dengan Google, tautan cepat ke `/connect`, toggle tema (dan form dev-only saat lokal) |
| **Connect Drive (PIN)** (`/connect`) | Hubungkan Drive dari perangkat/profil lain tanpa login admin utama | Masukkan PIN + email opsional, jalankan OAuth Drive, lihat hasil & hubungkan akun lain |

### Matriks UI States & Permission Visibility (Wajib 6 State)
| Surface | Loading | Empty | Error | Success | Partial | No-Permission |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`AppShell`** | Shell dasar + skeleton isi konten (tanpa teks serif italic berkedip) | N/A | ErrorBoundary dengan tombol `Muat Ulang Halaman` | Bottom Tab Bar (HP) / Side Rail (Desktop) + badge konflik aktif | Tetap tampil normal; badge konflik menampilkan `—` bila data Cockpit gagal | Tidak dirender; dialihkan oleh `AdminRoute` ke `/login` |
| **`/admin` (Families)** | Skeleton strip 1 baris + 3 skeleton kartu/baris | *Empty state* lugas + tombol `+ Tambah Family` (atau `Reset Filter` bila hasil filter 0) | Banner error merah + tombol `Muat Ulang` | Strip 1 baris + daftar Family (≥ 2 terlihat di layar awal HP) | Daftar Family tetap tampil + banner peringatan data Drive/riwayat gagal + `Muat Ulang` | Dialihkan ke `/login` |
| **`/cockpit` (Akun Cockpit)** | Skeleton strip 1 baris + 4 skeleton kartu (HP) / baris (Desktop) | Panduan 3 langkah impor + tombol `Impor Snapshot Pertama` (atau `Reset Filter` bila filter 0) | Banner error + tombol `Coba Lagi` | Banner konflik (bila ada) + strip ringkas + kartu vertikal utuh (HP) / tabel padat (Desktop) | Daftar akun tampil; badge cooldown tampil `"Status Cooldown Gagal Dimuat"` + banner *fail-safe* | Dialihkan ke `/login` |
| **`/storage` (Google Drive)** | Skeleton kartu agregat + 3 skeleton kartu akun | Panduan singkat + tombol `Hubungkan Google Drive` | Banner error + tombol `Coba Lagi` | Kartu pool ringkas + daftar akun Drive dengan bilah progres & aksi `Sync`/`Putus` | Akun Drive tampil + banner `"Status tautan Family gagal dimuat."` + `Muat Ulang` | Dialihkan ke `/login` |
| **`ResponsiveSheet` (Form & Drawers)** | Skeleton di dalam sheet (mis. saat muat Riwayat) / tombol terkunci saat `submitting` | Pesan lugas (mis. `"Belum ada rekomendasi Family PRO tersedia."` / `"Belum ada riwayat."`) | Pesan validasi per field + banner error di atas tombol simpan; input tetap utuh | Tutup sheet otomatis + toast sukses spesifik + daftar induk terbarui | Di Drawer Rekomendasi/Hapus: peringatan *fail-safe* muncul bila riwayat gagal muat | Tidak dapat dibuka oleh non-admin |
| **`/login` & `/connect`** | Tombol dalam status `Memproses…` (`disabled`) | Form bersih siap isi | Pesan error spesifik di atas/bawah field (`role="alert"`) | Redirect `/admin` (login) atau kartu sukses lengkap kuota (connect) | N/A | `/login` terbuka; `/connect` menolak jika PIN salah |

### Kontrak Responsif & Browser Mobile
- **Breakpoints:**
  - **Mobile (`360px–767px`):** Header 1 baris (`~52px`), Bottom Tab Bar tetap di bawah (`~60px + env(safe-area-inset-bottom)`), konten 1 kolom, Cockpit berupa kartu vertikal utuh, seluruh modal/filter/drawer menjadi **Bottom Sheet**.
  - **Tablet (`768px–1023px`):** Navigasi samping ringkas (ikon+label ringkas) atau top bar terpadu, grid Family 2 kolom, tabel Cockpit aktif bila muat atau kartu 2 kolom, dialog/drawer proporsional.
  - **Desktop (`≥ 1024px`):** Side Rail kiri permanen (`220px–240px`), konten utama dibatasi `max-w-[1360px]` agar tidak melar berlebihan di monitor ultrawide, grid Family 2–3 kolom (atau baris padat), tabel Cockpit penuh.
- **Konfigurasi Wajib Browser Mobile (`index.html` & `src/index.css`):**
  - `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />`
  - Kontainer utama memakai `min-h-[100dvh]` (dengan fallback `min-h-screen`) agar tidak melompat saat address bar Chrome Android / Safari iOS naik-turun.
  - Safe area insets (`env(safe-area-inset-top)`, `env(safe-area-inset-bottom)`) pada header, Bottom Tab Bar, dan Bottom Sheet.
  - Aturan `@media (hover: hover)` untuk efek hover agar tidak menempel (*sticky hover*) di layar sentuh.

### Data Scale Assumption
- Skala saat ini: ~11 Family, ~26 Member, ~17 Akun Cockpit, ~11 Akun Drive.
- Proyeksi 12 bulan: hingga ~100 Family & ~150 Akun Cockpit — masih sangat ringan untuk filtering & sorting sisi klien tanpa pagination server. Jika melebihi 150 item, tambahkan pagination/virtualisasi klien di v1.1.

### Sitemap URLs
```text
/login      → Halaman Masuk Admin
/connect    → Koneksi Langsung Google Drive (PIN / Admin bypass)
/admin      → Halaman Utama: Daftar Family PRO (AppShell)
/cockpit    → Halaman Akun Cockpit, Konflik & Cooldown 12 Bulan (AppShell)
/storage    → Halaman Ringkasan Pool & Akun Google Drive (AppShell)
/*          → Redirect ke /admin
```

---

## 3.3 Kebutuhan & Batasan Teknis (Technical Requirements & Constraints)

### Non-Functional Requirements (NFR)
| ID | Type | Requirement |
| :--- | :--- | :--- |
| **`NF-01`** | Performance | Pada simulasi Mobile 4G + 4× CPU throttle (`390×844`): LCP `≤ 2,5 detik`, INP `≤ 200 ms`, dan CLS `≤ 0,05` (termasuk saat auto-refresh 15 detik berjalan). `[Usulan - perlu konfirmasi engineering]` |
| **`NF-02`** | Responsive Integrity | Nol horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`) pada seluruh 5 route di lebar viewport `360px`, `375px`, `390px`, `430px`, `768px`, `1280px`, dan `1440px`. |
| **`NF-03`** | Accessibility | Memenuhi **WCAG 2.1 AA**: rasio kontras teks normal `≥ 4,5:1` dan teks besar/elemen UI `≥ 3:1` pada Dark & Light mode; dukungan navigasi keyboard lengkap (`Tab`, `Shift+Tab`, `Enter`, `Escape`) dengan focus ring konsisten; mematuhi `prefers-reduced-motion: reduce`. |
| **`NF-04`** | Mobile Ergonomics | Seluruh target sentuh interaktif `≥ 44 × 44 px` (jarak antar tombol sensitif `≥ 8 px`); ukuran font semua `<input>`, `<select>`, dan `<textarea>` di `< 768px` minimal `16px`; Bottom Tab Bar & Bottom Sheet memberi padding `env(safe-area-inset-bottom)`. |
| **`NF-05`** | Security & Privacy | Tidak ada perubahan pelemahan keamanan: sandi tidak pernah dimuat di list query; `refresh_token` selalu dibuang sebelum dikirim saat impor Cockpit; route admin tetap dilindungi `AdminRoute` & RLS server; tidak ada komentar/metadata pengembangan bocor ke bundle produksi. |
| **`NF-06`** | Concurrency & Stability | Auto-refresh 15 detik (`useSupabaseData`) dan auto-sync Drive 5 menit tidak boleh menutup overlay/Bottom Sheet aktif maupun mereset state input formulir yang sedang diketik. |
| **`NF-07`** | Test & Quality Gate | 100% lulus `npm run test:run`, `npm run typecheck`, `npm run lint`, dan `npm run build`; penambahan tes komponen untuk `AppShell`, `ResponsiveSheet`, dan kartu mobile `/cockpit`; lulus pemeriksaan `impeccable detect` pada file UI yang diubah. |
| **`NF-08`** | Bundle Budget | Pertambahan bundle JS gzipped pasca redesain `≤ +15 KB` dibanding baseline sebelum redesain (tidak menambah framework komponen UI berat seperti MUI/AntD; gunakan primitif ringan + Tailwind v4). `[Usulan - perlu konfirmasi engineering]` |

### System Boundary / Dependencies & Integrations
- **Supabase Auth, PostgreSQL & Realtime:** Sumber data & autentikasi; bila sementara tidak terjangkau, UI menampilkan status error/parsial yang jelas dengan pemulihan 1 ketukan (`Muat Ulang`) tanpa merusak state lokal.
- **Supabase Edge Functions & Google Drive OAuth:** Menangani enkripsi sandi, OAuth Drive, sync kuota, PIN `/connect`, dan impor Cockpit; tidak ada perubahan kontrak endpoint.
- **Browser APIs (Clipboard, LocalStorage, Visual Viewport):** Clipboard wajib menjaga fallback untuk Safari/Android lama (`document.execCommand` fallback bila `navigator.clipboard` gagal); `localStorage` wajib dibungkus *try/catch*.

### Trade-offs & Consequences
1. **Memilih Baseline Opsi B (*Tactile Field Workbench*) vs Opsi A/C:** Opsi B memberi ergonomi satu tangan terbaik dan kenyamanan mata jangka panjang di HP dengan sedikit pengorbanan jumlah baris per layar dibanding Opsi C. Risiko ini dimitigasi dengan P2 `US-09` (saklar mode `Baris Padat`).
2. **Refaktor Token + Pecah Komponen Monolitik vs Tambal CSS di Tempat:** Memecah `FamilyCard.jsx` & `CockpitPage.jsx` serta memigrasikan token ke Tailwind v4 `@theme` butuh waktu awal sedikit lebih lama di Phase 1, tetapi mencegah *style drift*, menghilangkan ratusan ternary `theme === 'light'`, dan membuat fitur baru di masa depan jauh lebih cepat dibangun.
3. **Primitif Ringan Sendiri vs Library UI Berat (`MUI`/`AntD`):** Membangun `ResponsiveSheet` dan primitif UI ringan langsung di atas React 19 + Tailwind v4 menjaga ukuran bundle kecil (`NF-08`) untuk koneksi seluler dan memberi kendali penuh pada estetika anti-AI slop, dengan konsekuensi tim engineering harus menjaga tes aksesibilitas fokus/keyboard pada `ResponsiveSheet` (`NF-07`).

---

## 3.4 Roadmap

### Capability Roadmap & Tahapan Eksekusi
| Phase | Scope | Exit Criteria / Deliverable |
| :--- | :--- | :--- |
| **Phase 0 (Fondasi Desain)** | Kunci `OQ-01..03`, tulis `PRODUCT.md`, kunci `DESIGN.md` (termasuk verifikasi kontras WCAG AA), dan siapkan token `@theme` Tailwind v4 | `PRODUCT.md` & `DESIGN.md` tersimpan di root repo; arah visual terkunci |
| **Phase 1 — v1.0a (Shell & Primitives)** | Implementasi token di `src/index.css` (hapus `tailwind.config.js`), `index.html` (`viewport-fit=cover`), `AppShell` (Mobile Bottom Nav + Desktop Side Rail), dan UI Primitives (`Button`, `Badge`, `ResponsiveSheet`, `SummaryStrip`, `FilterChipBar`, `ActionMenu`, `SkeletonList`, `EmptyState`) | `US-01` & `US-05` dasar lulus tes unit & `390×844` / `1280×800` |
| **Phase 2 — v1.0b (Migrasi Halaman P0)** | Refaktor & migrasi penuh `/admin` (`US-02`, `US-03`), `/cockpit` (`US-04`), `/storage` (`US-06`), serta seluruh modal/drawer ke `ResponsiveSheet` (`US-05`); hapus dead code storefront publik | Seluruh P0 (`US-01`–`US-06`) lulus AC, 0 horizontal scroll di `360px–430px`, seluruh test suite hijau |
| **Phase 3 — v1.0c (P1 & Verifikasi Menyeluruh)** | Penyelarasan `/login` & `/connect` (`US-07`), audit & penyeragaman copy Indonesia (`US-08`), verifikasi langsung di browser HP (Chrome Android / Safari iOS) + `impeccable detect` + final polish | Seluruh P0 & P1 lulus; `NF-01`–`NF-08` terverifikasi; siap deploy ke produksi |
| **Phase 4 — v1.1 (P2 & Dark Mode)** | Dukungan **Dark Mode** penuh (memetakan token `DESIGN.md`), saklar kepadatan `Kartu` vs `Baris Padat` (`US-09`), dan pintasan keyboard desktop (`US-10`) | Dirilis setelah evaluasi 14 hari pasca v1.0 Light Mode |

### Future Epics
- **PWA Installable & Offline Read Cache:** Mengizinkan aplikasi dipasang ke *home screen* HP dengan tampilan data terakhir saat offline.
- **Filter Tersimpan (*Saved Views*):** Menyimpan kombinasi filter favorit (mis. *"Family PRO Slot Kosong & Drive > 1 TB"*) dalam 1 ketukan.

### Explicit Won't Do (Jangka Panjang / Permanen)
- **Menghidupkan Kembali Halaman Toko Publik / Checkout Pelanggan:** Aplikasi telah diputuskan permanen sebagai alat operasional internal pribadi; seluruh kode storefront usang dibersihkan permanen.
- **Aplikasi Native Terpisah (Kotlin/Swift/Flutter):** Beban pemeliharaan ganda tidak sebanding untuk pengguna tunggal selama pengalaman browser mobile web sudah setara aplikasi native.

---

## Open Questions
| # | Pertanyaan / Keputusan Terbuka | Dampak | Owner | Target Keputusan | Default / Keputusan | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`OQ-01`** | Dari galeri interaktif **Set 1 (`index.html`, Layout A–F)** dan **Set 2 (`set2.html`, Layout G–L)** dengan total **12 kerangka layout × 16 tema Light Mode** berbasis `DESIGN.md` nyata, pasangan **Layout** dan **Tema** mana yang dipilih untuk dikunci ke `DESIGN.md`? | Menentukan kerangka tata letak, palet warna, tipografi, radius, dan perilaku navigasi di `DESIGN.md` | Owner | Sebelum mengunci `DESIGN.md` (Phase 0) | Menunggu pilihan Owner dari galeri Set 1 / Set 2 | **Open** |
| **`OQ-02`** | Bahasa antarmuka v1.0 | Penyeragaman seluruh label, status, empty state, dan pesan sistem | Owner | 2026-11-20 | **Bahasa Indonesia saja dulu** (toggle bilingual EN/ID dihapus sementara) | **Closed** |
| **`OQ-03`** | Tema warna v1.0 | Menentukan cakupan token warna & pengujian kontras v1.0 | Owner | 2026-11-20 | **Light Mode saja dulu** di v1.0 (Dark Mode dipindah ke v1.1) | **Closed** |
| **`OQ-04`** | Pendekatan implementasi teknis `ResponsiveSheet` | Menentukan detail teknis komponen overlay agar ringan & aksesibel | Engineering | 2026-11-20 | Ditangani internal oleh engineering (komponen ringan standar sesuai `NF-04` & `NF-08`) | **Closed** |
| **`OQ-05`** | Nasib `TutorialModal` & tombol `Help` lama | Pembersihan komponen onboarding yang tidak lagi relevan | Owner | 2026-11-20 | **Dihapus** dari aplikasi (khusus alat pribadi Owner) | **Closed** |

---

## Appendix

### A. Ringkasan Bukti Audit Repo & Observasi Visual (2026-11-20)
1. **Status Dokumen Desain Sebelum PRD Ini:** Tidak ditemukan `PRODUCT.md` maupun `DESIGN.md` di root repo; `_bmad-output/planning-artifacts/ux-design-specification.md` hanya berupa stub 14 baris; terdapat *config drift* antara `tailwind.config.js` dan `@theme` di `src/index.css`.
2. **Temuan Visual dari Screenshot Desktop & Rekaman Browser HP (`video_2026-11-20_03-33-22.mp4`):**
   - `/admin` HP layar awal: Header + Search + tombol `SEARCH` + 4 kotak KPI `aspect-[4/3]` menghabiskan 100% layar (0 Family terlihat).
   - `/admin` HP saat gulir: `FiltersBar` (`sticky top-[72px]`) menabrak header dua baris (> 100px) sehingga `Issues / Expired` terpotong dan area baca kartu tersisa ~50% layar.
   - `/cockpit` HP: 11 chip filter menumpuk 4 baris; tabel 7 kolom dalam `overflow-x-auto` memisahkan kolom `Akun Email` di kiri dari tombol `Cari Family PRO` di kanan.
   - `/storage` HP: Header tinggi dengan 2 ikon tanpa label; kartu `Total Storage` dengan `RadialGauge` memakan ruang besar dan terpotong saat gulir.
   - Estetika lama: kombinasi krem (`#F5F2EB`) + `Playfair Display` serif + aksen emas (`#C6A87C`) + badge `animate-pulse` + teks toko publik usang tidak sesuai untuk aplikasi *Operate Mode*.

### B. Referensi Galeri 12 Kerangka Layout × 16 Tema Light Mode (`DESIGN.md` Nyata)
Galeri prototype interaktif berbasis token `DESIGN.md` nyata (`VoltAgent/awesome-design-md` & `meliwat/awesome-ios-design-md`) tersedia dalam dua set:

1. **Set 1 (`prototype/galeri-redesign/index.html`) — Layout A–F & 8 Tema Awal:**
   - **Layout A · Daftar Ringkas** *(bawaan: Things 3)* — Daftar baris ramping berpemisah garis tipis 1px tanpa kotak berat; 4–5 Family langsung terlihat di layar awal HP.
   - **Layout B · Tumpuk Kartu Jawaban** *(bawaan: Wise)* — Kartu putih datar tanpa border di atas kanvas berwarna lembut + navigasi pil melayang di HP.
   - **Layout C · Pita Atas Berwarna** *(bawaan: Monzo)* — Satu pita header berwarna penuh memegang ringkasan & aksi utama; ruang kerja bersih 1 kolom (HP) / 2 kolom (Desktop) di bawahnya.
   - **Layout D · Triage Prioritas Dulu** *(bawaan: Todoist)* — Membuka langsung dengan blok "Perlu Perhatian" (konflik ganda & Drive 15 GB), daftar slot kosong di bawahnya, dan tombol `+` melayang di HP.
   - **Layout E · Panel Kerja & Tab Atas** *(bawaan: Airtable)* — Tab navigasi di atas agar layar bawah lapang 100% untuk daftar indeks padat / tabel terstruktur.
   - **Layout F · Direktori Cloud & Bilah Kapasitas** *(bawaan: Dropbox)* — Pencarian terpadu + 2 ubin kapasitas (`Slot` & `Drive Pool`) + bilah progres ganda pada tiap Family.
   - **8 Tema Set 1:** `Things 3`, `Dropbox`, `Todoist`, `Wise`, `Monzo`, `Airtable`, `PostHog`, `Coinbase`.

2. **Set 2 (`prototype/galeri-redesign/set2.html`) — Layout G–L & 8 Tema Baru (+ akses seluruh 16 tema):**
   - **Layout G · Kartu Dompet + Laci Bawah** *(bawaan: Starbucks)* — Kapsul ringkasan berwarna + kartu dompet ramping; ketuk kartu membuka **Bottom Sheet Detail Lengkap** (email, sandi, Drive, member & cooldown) agar daftar utama tidak pernah panjang.
   - **Layout H · Pita Cari & Grup Status Otomatis** *(bawaan: Slack)* — Pencarian menyatu di pita atas berwarna + tombol pengaturan & tambah; daftar otomatis terkelompok (*Perlu Tindakan → Masih Ada Slot → Sudah Penuh*) tanpa klik filter.
   - **Layout I · Material Tonal Android** *(bawaan: Gmail Material 3)* — Kapsul pencarian penuh di atas, permukaan tonal lembut tanpa banyak garis, Extended FAB `+ Family Baru`, dan indikator pil pada Bottom Nav.
   - **Layout J · Catatan Grup Lipat** *(bawaan: Apple Notes)* — Kanvas hangat tenang dengan grup akordeon lipat-buka per status.
   - **Layout K · Ubin Mini 2-Kolom (6 Family Sekaligus)** *(bawaan: Airbnb)* — Grid 2 kolom kompak di HP `390px` (3–4 kolom di Desktop) yang menampilkan **6 Family sekaligus di 1 layar HP**; ketuk ubin untuk Bottom Sheet detail.
   - **Layout L · Monokrom Presisi + 1-Ketuk Salin** *(bawaan: Cal.com)* — Monokrom tajam kontras tinggi dengan 1 angka utama, segmen tab atas, dan tombol 1-ketuk salin `Email` & `Sandi` langsung di tiap baris.
   - **8 Tema Set 2:** `Starbucks`, `Slack`, `Gmail Material 3`, `Apple Notes`, `Airbnb`, `Cal.com`, `Evernote`, `Charles Schwab` (seluruh pasangan kontras dicek memenuhi WCAG 2.1 AA; termasuk penyesuaian minor warna aksen agar teks tetap ≥ 4,5:1).

---

## Change Log
| Tanggal | Versi | Ringkasan Perubahan | Sumber |
| :--- | :--- | :--- | :--- |
| 2026-11-20 | 0.1 | Audit codebase, riset anti-AI slop & UX browser mobile, serta penyusunan Draft Section 1 berbasis jawaban Owner + rekaman layar HP & screenshot desktop. | Input Owner + Sintesis AI |
| 2026-11-20 | 1.0 | Persetujuan Section 1 oleh Owner dengan instruksi menyelesaikan seluruh PRD hingga tuntas. Penyusunan lengkap Phase 2 (`US-01`–`US-10`, `BR-01`–`BR-10`, Traceability Matrix, User Flows, NSM Validation) dan Phase 3 (Kontrak Non-Regresi API/Data, Matriks 6 UI States, NFR terukur `NF-01`–`NF-08`, Roadmap, dan `OQ-01`–`OQ-05`). | Disetujui Owner + Sintesis AI |
| 2026-11-20 | 1.1 | Mengunci `OQ-02` (Bahasa Indonesia saja), `OQ-03` (Light Mode saja di v1.0; Dark Mode ke v1.1), `OQ-04` (diserahkan ke engineering), dan `OQ-05` (`TutorialModal` dihapus); mengganti preview awal dengan galeri **6 Kerangka Layout × 8 Tema Light Mode** berbasis file `DESIGN.md` asli dari produk nyata (`prototype/galeri-redesign/index.html`) serta membuat `PRODUCT.md`. | Keputusan Owner + Referensi `DESIGN.md` Nyata |
| 2026-11-20 | 1.2 | Menambahkan **Galeri Set 2** (`prototype/galeri-redesign/set2.html`) dengan 6 kerangka layout baru (`G–L`) dan 8 tema Light Mode `DESIGN.md` baru (total 12 layout × 16 tema) setelah verifikasi visual HP & Desktop. | Permintaan Eksplorasi Lanjutan Owner |
