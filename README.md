# AdGenius AI Labs — AI Tools for Everyone

Platform ekosistem aplikasi produktivitas digital berbasis AI untuk pasar Indonesia. Dirancang khusus agar terjangkau dan praktis bagi pemilik UMKM, *affiliate marketer*, guru/pengajar, *freelancer*, karyawan, serta kebutuhan rumah tangga.

---

## Fitur Utama & Aplikasi

1. **Halaman Landing & Pratinjau Produk (`HeroSection`)**
   - Proposisi nilai berbahasa Indonesia dengan pratinjau antarmuka interaktif untuk *Business Genius*, *Affiliate Genius*, dan *Finance Genius*.
2. **Direktori Aplikasi AI (`AppDirectorySection`)**
   - Pencarian real-time berdasarkan nama, fitur, maupun target pengguna.
   - Filter berdasarkan 5 kategori utama dan filter paket (`Semua Paket`, `Tersedia Gratis`, `Berbayar`).
   - 5 Modul Aplikasi:
     - **Affiliate Genius** (*Affiliate & Creator AI*)
     - **Finance Genius** (*Finance & Personal Money Management*)
     - **Teacher Genius** (*Education & Teacher AI*)
     - **Business Genius** (*Business & UMKM AI*)
     - **Productivity Genius** (*Productivity & Career AI*)
3. **Detail Aplikasi & Simulasi Demo Interaktif (`AppDetailModal`)**
   - Pemisahan transparan antara **mode simulasi demo antarmuka** dan koneksi produksi AI.
4. **Paket Langganan Rupiah & Pembayaran Xendit (`PricingSection` + `XenditCheckoutModal`)**
   - Paket terkonfigurasi dalam IDR: **Gratis (Rp0)**, **Starter (Rp49.000/bln)**, **Pro (Rp99.000/bln)**, dan **Business (Rp199.000/bln)** dengan opsi tagihan bulanan maupun tahunan (hemat 20%).
   - Integrasi server-side **Xendit Invoices API v2** (QRIS, Virtual Account BCA/BNI/BRI/Mandiri, E-Wallet OVO/DANA/ShopeePay/LinkAja, Gerai Retail Alfamart/Indomaret, dan Kartu Kredit/Debit).
5. **Formulir Akses Awal / Waitlist Demo (`WaitlistSection`)**
   - Validasi input sisi klien dan penyimpanan melalui lapisan abstraksi `platformRepository`.
6. **FAQ, Kebijakan Privasi & Ketentuan Layanan (`FaqAndFooter`)**
   - Akordeon FAQ interaktif dan modal informasi legal/perusahaan.

---

## Struktur Proyek

```text
├── server.ts                          # Server Express + endpoint Xendit API & Webhook + Vite middleware
├── index.html                         # Entry HTML, font Plus Jakarta Sans & JetBrains Mono, SEO & JSON-LD
├── metadata.json                      # Metadata aplikasi
├── .env.example                       # Contoh variabel lingkungan (tanpa rahasia aktual)
├── package.json                       # Skrip dev, build, start, dan lint
└── src/
    ├── App.tsx                        # Komponen utama halaman & pengelola modal
    ├── index.css                      # Konfigurasi tema Tailwind CSS v4 & tipografi
    ├── types/
    │   └── platform.ts                # Tipe TypeScript terpusat & kontrak adaptasi SaaS
    ├── data/
    │   ├── appsCatalog.ts             # Data katalog 5 aplikasi AI & skenario demo
    │   ├── pricingConfig.ts           # Konfigurasi paket harga IDR & kuota kredit
    │   └── marketingContent.ts        # Cara kerja, keunggulan, contoh demo testimoni, FAQ, & konten legal
    ├── services/
    │   └── platformRepository.ts      # Abstraksi penyimpanan pendaftaran demo (siap hubung ke DB)
    └── components/
        ├── Navbar.tsx                 # Navigasi atas responsif
        ├── HeroSection.tsx            # Hero & pratinjau dasbor interaktif
        ├── AppDirectorySection.tsx    # Direktori pencarian & filter aplikasi
        ├── AppDetailModal.tsx         # Modal detail & simulasi demo aplikasi
        ├── HowItWorksAndBenefits.tsx  # Bagian cara kerja, alasan memilih, & contoh testimoni demo
        ├── PricingSection.tsx         # Bagian harga Rupiah & tombol checkout
        ├── XenditCheckoutModal.tsx    # Modal checkout pembayaran Xendit & pengecekan status
        ├── WaitlistSection.tsx        # Formulir pendaftaran akses awal
        └── FaqAndFooter.tsx           # Akordeon FAQ, footer, & modal informasi legal
```

---

## Menjalankan Aplikasi Secara Lokal

### 1. Prasyarat
- Node.js v20+ (direkomendasikan Node.js v22+)
- npm

### 2. Instalasi Dependensi
```bash
npm install
```

### 3. Konfigurasi Environment Variables
Salin `.env.example` menjadi `.env` (atau atur di panel *Secrets* lingkungan deployment Anda):

```env
APP_URL="http://localhost:3000"
XENDIT_SECRET_KEY=""
XENDIT_WEBHOOK_TOKEN=""
```

### 4. Mode Pengembangan
```bash
npm run dev
```
Server berjalan pada `http://localhost:3000` dengan Express backend (`/api/*`) dan Vite frontend terintegrasi.

### 5. Build & Produksi
```bash
npm run lint
npm run build
npm start
```

---

## Integrasi Payment Gateway Xendit

Integrasi pembayaran dibangun melalui server Express (`server.ts`) agar kredensial rahasia tetap aman di sisi server:

### Endpoint Backend
- `GET /api/payments/xendit/config` — Memeriksa status kesiapan konfigurasi Xendit dan kanal pembayaran yang didukung.
- `POST /api/payments/xendit/create-invoice` — Memvalidasi data pelanggan dan menghitung nominal IDR otoritatif di server berdasarkan `planId` dan `billingCycle`, lalu memanggil `https://api.xendit.co/v2/invoices`.
- `GET /api/payments/xendit/status/:externalId` — Memeriksa status terbaru invoice (`PENDING`, `PAID`, atau `EXPIRED`).
- `POST /api/payments/xendit/webhook` — Menerima notifikasi pembayaran dari Xendit dan memverifikasi header `x-callback-token` dengan perbandingan *constant-time* (`crypto.timingSafeEqual`) terhadap `XENDIT_WEBHOOK_TOKEN`.
- `POST /api/payments/xendit/simulate-paid` — Hanya aktif saat `XENDIT_SECRET_KEY` **belum diisi** (mode simulasi pratinjau lokal). Otomatis diblokir (`403 Forbidden`) apabila `XENDIT_SECRET_KEY` aktif.

### Cara Mengaktifkan Xendit Sandbox / Produksi
1. Masuk ke **Xendit Dashboard** → *Settings* → *API Keys*, lalu salin **Secret Key** (`xnd_development_...` untuk uji coba atau `xnd_production_...` untuk produksi) ke `XENDIT_SECRET_KEY`.
2. Masuk ke *Settings* → *Webhooks* → *Invoice*, arahkan URL callback ke:
   ```text
   https://<DOMAIN-ANDA>/api/payments/xendit/webhook
   ```
3. Salin **Callback Verification Token** dari halaman Webhook Xendit ke `XENDIT_WEBHOOK_TOKEN`.

### Keamanan yang Diterapkan
- Kunci rahasia (`XENDIT_SECRET_KEY` dan `XENDIT_WEBHOOK_TOKEN`) hanya diakses di `server.ts` dan tidak pernah dikirim ke browser.
- Nominal harga paket ditentukan oleh `AUTHORITATIVE_PLANS` di server sehingga tidak dapat dimanipulasi dari sisi klien.
- Webhook hanya memproses status `PAID`/`SETTLED` setelah token diverifikasi dan `paid_amount` memenuhi tagihan invoice.

---

## Persiapan Pengembangan Tahap Lanjut (SaaS Penuh)

Basis kode ini siap diperluas menuju arsitektur SaaS produksi dengan:
- **Database (PostgreSQL / Supabase)**: Ganti `invoicesStore` di `server.ts` dan `LocalStoragePlatformRepository` di `src/services/platformRepository.ts` dengan tabel persisten (`users`, `subscriptions`, `invoices`, `credit_ledger`).
- **Autentikasi & Dashboard Pengguna**: Hubungkan `SaasUserProfile` di `src/types/platform.ts` ke penyedia auth pilihan untuk mengaktifkan pencatatan kredit AI per pengguna.
- **Koneksi Model AI Produksi**: Tambahkan endpoint server-side terautentikasi untuk masing-masing aplikasi agar kuota kredit berkurang sesuai pemakaian nyata.
