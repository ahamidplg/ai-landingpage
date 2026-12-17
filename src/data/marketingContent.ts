import { FaqItem, SampleTestimonial } from '../types/platform';

export const HOW_IT_WORKS_STEPS = [
  {
    stepNumber: '01',
    title: 'Pilih aplikasi AI Anda',
    description:
      'Tentukan alat yang sesuai dengan kebutuhan saat ini—mulai dari promosi afiliasi, pembukuan keuangan, perangkat ajar guru, hingga hitung HPP UMKM.',
  },
  {
    stepNumber: '02',
    title: 'Masukkan informasi Anda',
    description:
      'Isi detail produk, angka modal, topik pelajaran, atau catatan singkat dengan bahasa sehari-hari tanpa perlu memahami istilah teknis yang rumit.',
  },
  {
    stepNumber: '03',
    title: 'Biarkan AI membantu menyelesaikan tugas',
    description:
      'Dapatkan draf terstruktur, ringkasan angka, atau materi siap tinjau dalam hitungan detik agar Anda bisa langsung mengeksekusi pekerjaan penting.',
  },
];

export const WHY_CHOOSE_US_ITEMS = [
  {
    id: 'affordable',
    title: 'Biaya Terjangkau dalam Rupiah',
    description:
      'Dirancang dengan struktur harga lokal mulai dari paket Gratis hingga Starter Rp49.000/bulan tanpa komitmen dolar yang fluktuatif.',
  },
  {
    id: 'easy-to-use',
    title: 'Mudah Digunakan Tanpa Keahlian Teknis',
    description:
      'Antarmuka terpandu dengan form sederhana, bukan kotak chat kosong yang membingungkan pemula.',
  },
  {
    id: 'indonesian-context',
    title: 'Disesuaikan untuk Konteks Indonesia',
    description:
      'Memahami gaya bahasa promosi lokal, format kurikulum pengajaran, perhitungan Rupiah, hingga kebutuhan operasional UMKM.',
  },
  {
    id: 'practical-suite',
    title: 'Banyak Aplikasi Praktis dalam Satu Akun',
    description:
      'Tidak perlu berpindah-pindah banyak langganan terpisah untuk pemasaran, keuangan, mengajar, dan produktivitas kerja.',
  },
  {
    id: 'time-saving',
    title: 'Alur Kerja Menghemat Waktu Harian',
    description:
      'Memangkas proses penyusunan draf awal, rekap manual, dan administrasi rutin sehingga waktu luang Anda bertambah.',
  },
  {
    id: 'continuous',
    title: 'Terus Disempurnakan Secara Bertahap',
    description:
      'Setiap modul diperbarui berdasarkan masukan pengguna di Indonesia untuk menghadirkan fitur yang benar-benar terpakai.',
  },
];

/**
 * PENTING: Data di bawah ini adalah CONTOH / DEMO TESTIMONI untuk tahap pengembangan produk,
 * bukan kutipan pelanggan aktual. Selalu diberi label jelas di antarmuka pengguna.
 */
export const SAMPLE_DEMO_TESTIMONIALS: SampleTestimonial[] = [
  {
    id: 'sample-umkm',
    name: 'Ibu Sari Wulandari (Contoh Demo)',
    role: 'Pemilik Usaha Kerajinan & Kuliner',
    organization: 'Sari Karya Workshop (Ilustrasi UMKM)',
    imagePath: '/src/assets/images/sample_umkm_owner_1797494972178.jpg',
    quote:
      'Sebelum memakai kalkulator harga jual, saya sering bingung menentukan diskon saat ikut kampanye marketplace. Dengan contoh alur Business Genius, hitungan HPP dan margin jadi jauh lebih jelas.',
    beforeAfterSummary: 'Simulasi alur: Hitung HPP & invoice lebih terstruktur',
    relatedApp: 'Business Genius',
    isSampleDemo: true,
  },
  {
    id: 'sample-teacher',
    name: 'Bapak Arif Nugroho, S.Pd. (Contoh Demo)',
    role: 'Guru Mata Pelajaran SMP',
    organization: 'SMP Negeri Harapan (Ilustrasi Sekolah)',
    imagePath: '/src/assets/images/sample_teacher_id_1797494973121.jpg',
    quote:
      'Menyusun variasi soal ulangan beserta rubrik penilaian biasanya menghabiskan akhir pekan. Draf awal dari Teacher Genius sangat membantu memangkas waktu persiapan sebelum saya tinjau ulang.',
    beforeAfterSummary: 'Simulasi alur: Draf soal & rubrik tersusun lebih cepat',
    relatedApp: 'Teacher Genius',
    isSampleDemo: true,
  },
  {
    id: 'sample-creator',
    name: 'Dimas Pratama (Contoh Demo)',
    role: 'Kreator Konten & Affiliate Marketer',
    organization: 'Kreasi Digital Studio (Ilustrasi Kreator)',
    imagePath: '/src/assets/images/sample_affiliate_creator_1797494972847.jpg',
    quote:
      'Saat harus mengulas puluhan produk dalam seminggu, bagian tersulit adalah mencari hook 3 detik pertama. Affiliate Genius membantu memberi kerangka ide yang siap disesuaikan dengan gaya bicara saya.',
    beforeAfterSummary: 'Simulasi alur: Rencana konten mingguan lebih konsisten',
    relatedApp: 'Affiliate Genius',
    isSampleDemo: true,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-is-adgenius',
    question: 'Apa itu AdGenius AI Labs?',
    answer:
      'AdGenius AI Labs adalah ekosistem platform produktivitas digital berbasis AI yang menghimpun beberapa aplikasi praktis—seperti Affiliate Genius, Finance Genius, Teacher Genius, Business Genius, dan Productivity Genius—dalam satu akun yang terjangkau untuk pengguna di Indonesia.',
  },
  {
    id: 'who-can-use',
    question: 'Siapa saja yang dapat menggunakan aplikasi ini?',
    answer:
      'Platform ini dirancang untuk pemilik UMKM, affiliate marketer, guru dan pengajar, pekerja lepas (freelancer), karyawan kantoran, keluarga muda, hingga mahasiswa yang ingin menyelesaikan tugas harian lebih cepat dan teratur.',
  },
  {
    id: 'technical-knowledge',
    question: 'Apakah saya perlu memiliki keahlian teknis atau paham coding?',
    answer:
      'Tidak sama sekali. Setiap aplikasi di AdGenius AI Labs menggunakan formulir panduan berbahasa Indonesia yang sederhana. Anda cukup memilih kebutuhan, mengisi detail singkat, dan meninjau hasilnya.',
  },
  {
    id: 'free-plan',
    question: 'Apakah tersedia paket gratis?',
    answer:
      'Ya. Tersedia Paket Gratis dengan kuota 30 kredit AI per bulan dan akses terbatas ke fitur dasar agar Anda bisa mencoba alur kerja platform sebelum memutuskan berlangganan paket berbayar.',
  },
  {
    id: 'how-subscription-works',
    question: 'Bagaimana cara kerja sistem langganannya?',
    answer:
      'Anda dapat memilih paket Starter (Rp49.000/bulan), Pro (Rp99.000/bulan), atau Business (Rp199.000/bulan) sesuai kebutuhan kuota kredit AI dan jumlah proyek aktif. Setiap paket memiliki batas penggunaan bulanan yang jelas dan dapat ditingkatkan kapan saja.',
  },
  {
    id: 'cancel-subscription',
    question: 'Apakah saya bisa membatalkan langganan kapan saja?',
    answer:
      'Ya, Anda dapat membatalkan perpanjangan langganan kapan saja melalui pengaturan akun sebelum siklus penagihan berikutnya tanpa biaya penalti.',
  },
  {
    id: 'data-security',
    question: 'Apakah data saya aman?',
    answer:
      'Keamanan data pengguna menjadi prioritas arsitektur kami. Data masukan tidak dibagikan secara publik, dan pada tahap pengembangan menuju produksi penuh, penyimpanan dirancang dengan enkripsi standar industri serta kontrol akses berbasis akun.',
  },
  {
    id: 'ai-accuracy',
    question: 'Apakah hasil yang dihasilkan AI selalu 100% akurat?',
    answer:
      'Tidak. AI berperan sebagai asisten draf awal dan pendukung analisis. Untuk keputusan keuangan, perhitungan pajak, soal ujian resmi, atau dokumen legal bisnis, Anda tetap disarankan meninjau dan memverifikasi ulang hasil sebelum digunakan.',
  },
];

export const LEGAL_MODAL_CONTENT = {
  about: {
    title: 'Tentang AdGenius AI Labs',
    body: [
      'AdGenius AI Labs dibangun dengan misi menghadirkan perangkat lunak AI yang benar-benar relevan, ringan, dan terjangkau bagi masyarakat serta pelaku usaha di Indonesia.',
      'Alih-alih memaksa pengguna belajar merangkai prompt rumit, kami menyusun alur kerja terpandu per profesi: mulai dari kreator afiliasi, pemilik UMKM, guru sekolah, hingga pengelolaan keuangan keluarga.',
      'Saat ini platform berada pada fase pratinjau interaktif & pendaftaran akses awal untuk memvalidasi kebutuhan pengguna sebelum peluncuran penuh integrasi backend dan pembayaran otomatis.',
    ],
  },
  privacy: {
    title: 'Kebijakan Privasi (Pratinjau MVP)',
    body: [
      '1. Pengumpulan Data Pendaftaran Demo: Formulir pendaftaran awal hanya mengumpulkan nama, alamat email, nomor WhatsApp opsional, dan preferensi aplikasi untuk keperluan akses awal.',
      '2. Penyimpanan Lokal Saat Pratinjau: Pada versi demo pemasaran ini, data pendaftaran awal disimpan secara lokal di browser Anda untuk demonstrasi antarmuka dan belum dikirim ke server pihak ketiga.',
      '3. Transparansi Fitur: Kami memisahkan dengan jelas antara simulasi demo interaktif di halaman ini dan layanan produksi penuh yang akan diumumkan setelah fase validasi selesai.',
    ],
  },
  terms: {
    title: 'Ketentuan Layanan (Pratinjau MVP)',
    body: [
      '1. Sifat Pratinjau: Simulasi aplikasi di halaman ini merupakan pratinjau antarmuka dan alur kerja produk AdGenius AI Labs.',
      '2. Batas Penggunaan Wajar: Seluruh paket berlangganan memiliki batas kredit penggunaan bulanan sesuai tabel paket dan tidak menawarkan penggunaan tak terbatas tanpa batas wajar.',
      '3. Tanggung Jawab Pengguna: Pengguna bertanggung jawab meninjau ulang setiap output draf konten, perhitungan harga, maupun materi ajar sebelum dipublikasikan atau diterapkan.',
    ],
  },
};
