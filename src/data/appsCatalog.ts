import { AiApplication, AppCategory } from '../types/platform';

export const APP_CATEGORIES: AppCategory[] = [
  {
    id: 'affiliate-creator',
    label: 'Affiliate & Creator AI',
    shortLabel: 'Affiliate & Kreator',
    description: 'Ide promosi, skrip video pendek, hook, dan kalender konten afiliasi.',
  },
  {
    id: 'finance-money',
    label: 'Finance & Personal Money Management',
    shortLabel: 'Keuangan',
    description: 'Pencatatan pemasukan, pengeluaran, anggaran bulanan, dan ringkasan arus kas.',
  },
  {
    id: 'education-teacher',
    label: 'Education & Teacher AI',
    shortLabel: 'Pendidikan & Guru',
    description: 'Penyusunan soal ujian, LKPD, modul ajar, rubrik penilaian, dan bank soal.',
  },
  {
    id: 'business-umkm',
    label: 'Business & UMKM AI',
    shortLabel: 'Bisnis & UMKM',
    description: 'Penjualan, stok barang, kalkulator HPP dan harga jual, invoice, serta katalog.',
  },
  {
    id: 'productivity-career',
    label: 'Productivity & Career AI',
    shortLabel: 'Produktivitas & Karier',
    description: 'Pembuatan CV, draf dokumen resmi, rencana tugas harian, dan asisten belajar.',
  },
];

export const AI_APPLICATIONS_CATALOG: AiApplication[] = [
  {
    id: 'affiliate-genius',
    slug: 'affiliate-genius',
    name: 'Affiliate Genius',
    shortTagline: 'Asisten konten promosi untuk kreator & affiliate marketer Indonesia.',
    categoryId: 'affiliate-creator',
    categoryLabel: 'Affiliate & Creator AI',
    description:
      'Asisten AI yang membantu affiliate marketer menyusun materi promosi produk, skrip video, dan jadwal konten yang terstruktur.',
    longDescription:
      'Dirancang untuk kreator TikTok Affiliate, Shopee Video, dan Instagram Reels di Indonesia. Masukkan nama produk atau keunggulan utamanya, lalu susun variasi hook, caption siap unggah, hingga rencana kalender konten mingguan.',
    features: [
      'Ide promosi produk sesuai target audiens',
      'Caption marketing AI untuk berbagai platform',
      'Skrip video pendek (Reels, TikTok, Shorts)',
      'Generator hook pembuka dan Call-to-Action (CTA)',
      'Kalender konten mingguan yang terstruktur',
      'Draf perbandingan produk secara objektif',
    ],
    pricingTier: 'free',
    pricingLabel: 'Mulai Gratis · Tersedia Paket Pro',
    launchStatus: 'Demo Interaktif',
    isProductionOperational: false,
    targetUsers: ['Affiliate Marketer', 'Kreator Konten', 'Reseller Online'],
    estimatedTimeSaved: 'Hemat ±4 jam/minggu saat riset skrip',
    iconKey: 'megaphone',
    accentColor: '#1769FF',
    demoPresets: [
      {
        id: 'skincare-serum',
        label: 'Promosi Skincare Lokal',
        inputLabel: 'Produk yang dipromosikan',
        inputValue: 'Serum Niacinamide 10% untuk kulit berminyak (Rp69.000)',
        secondaryLabel: 'Platform target',
        secondaryValue: 'TikTok Affiliate & Shopee Video (Durasi 30 detik)',
        outputTitle: 'Simulasi Output: Skrip Video & Hook Promosi',
        outputSections: [
          {
            heading: '3 Variasi Hook 3 Detik Pertama',
            content:
              '1) "Jangan beli serum pencerah dulu kalau kulitmu masih gampang kilang minyak di siang hari."\n2) "Modal di bawah 70 ribu, ini alasan kenapa serum lokal ini sering habis di keranjang kuning."\n3) "Buat yang baru mulai skincare-an tanpa ribet 7 step, cukup perhatikan 1 kandungan ini."',
          },
          {
            heading: 'Skrip Inti & CTA',
            content:
              'Masalah: Tekstur serum terlalu lengket bikin makeup geser. Solusi: Formula ringan cepat meresap dalam 15 detik tanpa rasa gerah. CTA: "Cek stok promo hari ini lewat keranjang di kiri bawah sebelum ukuran 20ml habis."',
          },
          {
            heading: 'Ide Kalender Konten 3 Hari',
            content:
              'Hari 1: Uji tekstur di punggung tangan · Hari 2: Perbandingan sebelum & sesudah pemakaian pagi · Hari 3: Q&A cara layer dengan sunscreen.',
          },
        ],
      },
      {
        id: 'blender-portable',
        label: 'Alat Dapur Praktis',
        inputLabel: 'Produk yang dipromosikan',
        inputValue: 'Blender Portable USB 6 Mata Pisau (Rp125.000)',
        secondaryLabel: 'Platform target',
        secondaryValue: 'Instagram Reels (Ibu rumah tangga & pekerja kos)',
        outputTitle: 'Simulasi Output: Draf Perbandingan & Caption',
        outputSections: [
          {
            heading: 'Hook Pembuka',
            content:
              '"Pagi hari cuma punya waktu 5 menit sebelum berangkat kerja? Ini cara bikin jus segar tanpa cuci wadah besar."',
          },
          {
            heading: 'Caption Siap Pakai',
            content:
              'Praktis dibawa ke kantor atau saat traveling. Pengisian daya pakai kabel USB Type-C dan kapasitas 380ml pas untuk 1 porsi harian. Simpan postingan ini buat referensi perlengkapan dapur minimalis.',
          },
        ],
      },
    ],
  },
  {
    id: 'finance-genius',
    slug: 'finance-genius',
    name: 'Finance Genius',
    shortTagline: 'Asisten keuangan cerdas untuk pribadi, keluarga, dan usaha kecil.',
    categoryId: 'finance-money',
    categoryLabel: 'Finance & Personal Money Management',
    description:
      'Asisten keuangan pribadi dan usaha kecil untuk mencatat arus kas, menyusun anggaran bulanan, serta memahami pola pengeluaran.',
    longDescription:
      'Membantu rumah tangga, pekerja lepas, dan pemilik usaha mikro memisahkan uang pribadi dan usaha. Catat transaksi harian dengan kategori otomatis dan tinjau ringkasan arus kas bulanan dalam format Rupiah yang mudah dipahami.',
    features: [
      'Pencatatan pemasukan dan pengeluaran harian',
      'Perencanaan anggaran (budgeting) bulanan',
      'Ringkasan arus kas (cash flow summary)',
      'Laporan keuangan sederhana siap ekspor',
      'Kategorisasi pengeluaran otomatis',
      'Wawasan pola pengeluaran berbasis AI',
    ],
    pricingTier: 'free',
    pricingLabel: 'Mulai Gratis · Tersedia Paket Starter',
    launchStatus: 'Demo Interaktif',
    isProductionOperational: false,
    targetUsers: ['Keluarga Muda', 'Freelancer', 'Karyawan', 'Pemilik Usaha Mikro'],
    estimatedTimeSaved: 'Rekap bulanan selesai dalam ±10 menit',
    iconKey: 'wallet',
    accentColor: '#36C8FF',
    demoPresets: [
      {
        id: 'budget-keluarga',
        label: 'Anggaran Rumah Tangga',
        inputLabel: 'Total pemasukan & catatan pengeluaran',
        inputValue: 'Pemasukan Rp8.500.000/bulan · Belanja dapur, listrik, transportasi, cicilan',
        secondaryLabel: 'Fokus evaluasi',
        secondaryValue: 'Menjaga porsi tabungan minimal 15% per bulan',
        outputTitle: 'Simulasi Output: Ringkasan Arus Kas & Rekomendasi',
        outputSections: [
          {
            heading: 'Alokasi Anggaran Disarankan (IDR)',
            content:
              'Kebutuhan Pokok & Tagihan: Rp4.675.000 (55%) · Operasional & Transportasi: Rp1.700.000 (20%) · Dana Darurat & Tabungan: Rp1.275.000 (15%) · Fleksibel/Hiburan: Rp850.000 (10%).',
          },
          {
            heading: 'Catatan Evaluasi Pengeluaran',
            content:
              'Pos pesan-antar makanan tercatat 18% di atas batas mingguan. Menetapkan batas Rp150.000/minggu untuk pos ini berpotensi menambah dana cadangan sebesar Rp420.000/bulan.',
          },
        ],
      },
      {
        id: 'kas-freelancer',
        label: 'Arus Kas Freelancer',
        inputLabel: 'Data proyek masuk & biaya operasional',
        inputValue: '3 klien desain (Rp6.200.000) · Langganan software & kuota (Rp780.000)',
        secondaryLabel: 'Fokus evaluasi',
        secondaryValue: 'Pemisahan dana operasional & cadangan pajak',
        outputTitle: 'Simulasi Output: Laporan Kas Bersih',
        outputSections: [
          {
            heading: 'Ringkasan Arus Kas',
            content:
              'Total Pemasukan Kotor: Rp6.200.000 · Biaya Alat & Kuota: Rp780.000 · Estimasi Kas Bersih: Rp5.420.000.',
          },
          {
            heading: 'Saran Pengelolaan',
            content:
              'Sisihkan Rp540.000 (10%) ke rekening cadangan proyek untuk meredam bulan dengan volume pesanan rendah.',
          },
        ],
      },
    ],
  },
  {
    id: 'teacher-genius',
    slug: 'teacher-genius',
    name: 'Teacher Genius',
    shortTagline: 'Asisten mengajar untuk guru SD, SMP, SMA, dan pengajar les di Indonesia.',
    categoryId: 'education-teacher',
    categoryLabel: 'Education & Teacher AI',
    description:
      'Asisten mengajar berbasis AI untuk membantu guru Indonesia menyusun soal ujian, lembar kerja peserta didik, modul ajar, dan rubrik penilaian.',
    longDescription:
      'Mengurangi beban administrasi persiapan mengajar agar guru bisa lebih fokus mendampingi siswa di kelas. Mendukung penyusunan draf soal pilihan ganda beserta kunci jawaban, soal esai analitis, dan rubrik evaluasi terstruktur.',
    features: [
      'Pembuatan draf soal ujian sesuai jenjang kelas',
      'Soal pilihan ganda lengkap dengan opsi pengecoh',
      'Soal esai beserta panduan jawaban',
      'Lembar Kerja Peserta Didik (LKPD) terstruktur',
      'Kerangka modul ajar & tujuan pembelajaran',
      'Rubrik penilaian objektif dan bank soal',
    ],
    pricingTier: 'free',
    pricingLabel: 'Mulai Gratis · Paket Pro untuk Bank Soal',
    launchStatus: 'Demo Interaktif',
    isProductionOperational: false,
    targetUsers: ['Guru SD/SMP/SMA', 'Pengajar Bimbel', 'Tutor Privat'],
    estimatedTimeSaved: 'Persiapan perangkat ajar lebih cepat ±60%',
    iconKey: 'graduation-cap',
    accentColor: '#7557FF',
    demoPresets: [
      {
        id: 'ipa-smp',
        label: 'Soal IPA Kelas 8 (Ekosistem)',
        inputLabel: 'Topik & jenjang kelas',
        inputValue: 'Ekologi dan Interaksi Antar Makhluk Hidup · IPA SMP Kelas VIII',
        secondaryLabel: 'Jenis perangkat ajar',
        secondaryValue: '2 Soal Pilihan Ganda (HOTS) + Rubrik Tugas Kelompok',
        outputTitle: 'Simulasi Output: Draf Soal & Rubrik Penilaian',
        outputSections: [
          {
            heading: 'Contoh Soal Pilihan Ganda',
            content:
              'Pertanyaan: Di sebuah sawah, populasi ular menurun drastis akibat perburuan. Dampak jangka pendek yang paling mungkin terjadi pada rantai makanan tersebut adalah...\nA. Populasi padi meningkat pesat\nB. Populasi tikus meningkat sehingga hasil panen padi terancam\nC. Populasi elang langsung bertambah\nD. Populasi katak menghilang seluruhnya\nKunci: B (Tingkat kesulitan: Sedang / Penalaran).',
          },
          {
            heading: 'Ringkasan Rubrik Penilaian Diskusi',
            content:
              'Kriteria 1: Ketepatan identifikasi jaring-jaring makanan (Skor 1–4) · Kriteria 2: Kejelasan argumen dampak lingkungan (Skor 1–4) · Kriteria 3: Kerja sama penyajian kelompok (Skor 1–4).',
          },
        ],
      },
      {
        id: 'bahasa-sd',
        label: 'LKPD Bahasa Indonesia SD',
        inputLabel: 'Topik & jenjang kelas',
        inputValue: 'Menemukan Gagasan Pokok Paragraf · Kelas V SD',
        secondaryLabel: 'Jenis perangkat ajar',
        secondaryValue: 'Lembar Kerja Siswa + 1 Soal Uraian',
        outputTitle: 'Simulasi Output: Kerangka LKPD',
        outputSections: [
          {
            heading: 'Tujuan Pembelajaran',
            content:
              'Peserta didik mampu membedakan kalimat utama dan kalimat penjelas dalam teks bacaan nonfiksi pendek.',
          },
          {
            heading: 'Langkah Aktivitas Siswa',
            content:
              '1. Baca teks "Pasar Terapung di Kalimantan" · 2. Garis bawahi kalimat inti tiap paragraf · 3. Tuliskan kembali ringkasan 3 kalimat dengan bahasa sendiri.',
          },
        ],
      },
    ],
  },
  {
    id: 'business-genius',
    slug: 'business-genius',
    name: 'Business Genius',
    shortTagline: 'Asisten operasional harian untuk UMKM dan usaha mikro Indonesia.',
    categoryId: 'business-umkm',
    categoryLabel: 'Business & UMKM AI',
    description:
      'Asisten bisnis praktis untuk pemilik UMKM dalam mencatat penjualan, mengelola stok, menghitung HPP & margin keuntungan, hingga membuat invoice.',
    longDescription:
      'Disesuaikan untuk toko kelontong modern, kedai kopi, usaha kuliner rumahan, konveksi, hingga penjual online. Hitung harga jual yang sehat agar tidak salah pasang diskon, buat katalog produk rapi, dan cetak draf invoice dalam hitungan detik.',
    features: [
      'Pencatatan transaksi penjualan harian',
      'Pemantauan stok barang dan peringatan menipis',
      'Kalkulator penetapan harga jual produk (HPP + margin)',
      'Perhitungan laba kotor dan laba bersih',
      'Pembuatan draf invoice pelanggan',
      'Penyusunan deskripsi katalog & konten promosi UMKM',
    ],
    pricingTier: 'paid',
    pricingLabel: 'Mulai Rp49.000/bln (Tersedia Trial Demo)',
    launchStatus: 'Demo Interaktif',
    isProductionOperational: false,
    targetUsers: ['Pemilik UMKM Kuliner', 'Toko Online & Reseller', 'Usaha Jasa Lokal'],
    estimatedTimeSaved: 'Perhitungan HPP & invoice ±5x lebih cepat',
    iconKey: 'store',
    accentColor: '#1769FF',
    demoPresets: [
      {
        id: 'kopi-literan',
        label: 'Hitung Harga Jual Kopi Susu',
        inputLabel: 'Rincian modal bahan & target margin',
        inputValue: 'Kopi Susu Gula Aren 1 Liter · Modal bahan Rp24.500 + Botol Rp3.500',
        secondaryLabel: 'Target keuntungan bersih',
        secondaryValue: 'Margin 40% + biaya admin marketplace 6%',
        outputTitle: 'Simulasi Output: Kalkulasi Harga & Deskripsi Katalog',
        outputSections: [
          {
            heading: 'Perhitungan Harga Jual Sehat',
            content:
              'Total HPP per botol: Rp28.000 · Rekomendasi Harga Jual Langsung (WhatsApp/Toko): Rp47.000 (Laba kotor Rp19.000) · Rekomendasi Harga Marketplace (+6% biaya layanan): Rp50.000.',
          },
          {
            heading: 'Draf Deskripsi Katalog',
            content:
              'Kopi Susu Gula Aren 1 Liter — Racikan espresso blend arabika-robusta, susu segar pilihan, dan gula aren organik. Dikemas higienis dalam botol segel food-grade, tahan hingga 4 hari di kulkas.',
          },
        ],
      },
      {
        id: 'invoice-catering',
        label: 'Buat Draf Invoice Pesanan',
        inputLabel: 'Detail pesanan pelanggan',
        inputValue: '40 Box Nasi Ayam Bakar @Rp28.000 · Ongkir Rp35.000 · DP 50%',
        secondaryLabel: 'Catatan pembayaran',
        secondaryValue: 'Pelunasan maksimal H-1 pengiriman',
        outputTitle: 'Simulasi Output: Ringkasan Invoice UMKM',
        outputSections: [
          {
            heading: 'Rincian Tagihan',
            content:
              '40x Nasi Box Ayam Bakar: Rp1.120.000 · Biaya Pengiriman: Rp35.000 · Total Tagihan: Rp1.155.000 · Uang Muka (DP 50%): Rp577.500 · Sisa Pelunasan: Rp577.500.',
          },
          {
            heading: 'Pesan Konfirmasi WhatsApp',
            content:
              'Halo Kak, berikut rincian tagihan pesanan 40 box untuk acara besok. Total Rp1.155.000 dengan DP Rp577.500 sudah kami catat. Terima kasih atas kepercayaannya!',
          },
        ],
      },
    ],
  },
  {
    id: 'productivity-genius',
    slug: 'productivity-genius',
    name: 'Productivity Genius',
    shortTagline: 'Asisten kerja, penulisan dokumen, dan perencanaan harian profesional.',
    categoryId: 'productivity-career',
    categoryLabel: 'Productivity & Career AI',
    description:
      'Asisten produktivitas harian untuk karyawan, mahasiswa, freelancer, dan pencari kerja dalam menyusun CV, surat resmi, serta prioritas tugas.',
    longDescription:
      'Satu ruang kerja rapi untuk menyusun dokumen profesional berbahasa Indonesia maupun Inggris yang natural. Bantu perbaiki CV agar terstruktur, buat surat lamaran atau surat resmi kantor, dan pecah target mingguan menjadi langkah harian yang realistis.',
    features: [
      'Penyusun CV terstruktur dan ramah ATS',
      'Generator dokumen kerja & laporan singkat',
      'Perencana daftar tugas & prioritas harian',
      'Pelacak fokus dan produktivitas pribadi',
      'Asisten belajar & perangkum materi',
      'Penulisan surat resmi, email bisnis, & lamaran kerja',
    ],
    pricingTier: 'free',
    pricingLabel: 'Mulai Gratis · Tersedia Paket Pro',
    launchStatus: 'Akses Awal (Beta)',
    isProductionOperational: false,
    targetUsers: ['Karyawan Kantoran', 'Mahasiswa', 'Pencari Kerja', 'Freelancer'],
    estimatedTimeSaved: 'Penyusunan dokumen & surat ±70% lebih singkat',
    iconKey: 'briefcase',
    accentColor: '#36C8FF',
    demoPresets: [
      {
        id: 'surat-lamaran',
        label: 'Draf Email Lamaran & Ringkasan CV',
        inputLabel: 'Posisi yang dilamar & pengalaman',
        inputValue: 'Staff Administrasi & Operasional · 2 tahun pengalaman rekap penjualan & Excel',
        secondaryLabel: 'Gaya bahasa',
        secondaryValue: 'Profesional, sopan, ringkas (Bahasa Indonesia)',
        outputTitle: 'Simulasi Output: Draf Profil CV & Email Lamaran',
        outputSections: [
          {
            heading: 'Ringkasan Profil CV (3 Baris)',
            content:
              'Profesional administrasi dengan pengalaman 2 tahun mengelola rekapitulasi penjualan harian, pencatatan stok, dan pelaporan spreadsheet yang akurat. Terbiasa berkoordinasi lintas divisi untuk menjaga ketepatan jadwal pengiriman dan arsip dokumen.',
          },
          {
            heading: 'Draf Badan Email Lamaran',
            content:
              'Yth. Bapak/Ibu Tim Rekrutmen,\nSaya mengajukan lamaran untuk posisi Staff Administrasi & Operasional. Dengan latar belakang pengelolaan data transaksi dan administrasi gudang selama 2 tahun, saya siap membantu menjaga kerapian alur dokumen tim Anda.',
          },
        ],
      },
      {
        id: 'rencana-mingguan',
        label: 'Prioritas Kerja Mingguan',
        inputLabel: 'Daftar tugas yang menumpuk',
        inputValue: 'Laporan bulanan, follow up 5 klien, rapikan berkas pajak, persiapan presentasi',
        secondaryLabel: 'Ketersediaan waktu',
        secondaryValue: 'Senin–Rabu fokus kerja mendalam di pagi hari',
        outputTitle: 'Simulasi Output: Jadwal Fokus 3 Hari',
        outputSections: [
          {
            heading: 'Pembagian Blok Waktu',
            content:
              'Senin 08.30–11.00: Selesaikan draf laporan bulanan (Prioritas Tinggi) · Selasa 09.00–10.30: Kirim follow up 5 klien · Rabu 08.30–11.00: Susun slide presentasi & arsip berkas pajak.',
          },
        ],
      },
    ],
  },
];
