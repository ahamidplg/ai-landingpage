import { PricingPlan } from '../types/platform';

export interface PricingConfiguration {
  currencyCode: 'IDR';
  annualDiscountPercent: number;
  disclaimerNote: string;
  plans: PricingPlan[];
}

/**
 * Konfigurasi paket harga & kuota penggunaan yang terpusat.
 * Mudah diubah atau dihubungkan ke database/billing provider di masa depan.
 */
export const PRICING_CONFIG: PricingConfiguration = {
  currencyCode: 'IDR',
  annualDiscountPercent: 20,
  disclaimerNote:
    'Semua paket memiliki batas kuota kredit AI bulanan yang transparan dan dapat disesuaikan dengan kebutuhan tim atau individu.',
  plans: [
    {
      id: 'free',
      name: 'Gratis',
      audienceLabel: 'Untuk mencoba aplikasi dasar',
      monthlyPriceIdr: 0,
      annualMonthlyPriceIdr: 0,
      monthlyCreditsLimit: '30 kredit AI / bulan',
      appAccessSummary: 'Akses terbatas ke fitur dasar',
      projectLimit: '1 ruang kerja aktif',
      features: [
        'Akses terbatas ke aplikasi AI pilihan',
        'Fitur generator dan kalkulator dasar',
        'Batas penggunaan bulanan 30 kredit AI',
        'Hasil dapat disalin langsung',
      ],
      ctaLabel: 'Mulai Gratis',
      isRecommended: false,
    },
    {
      id: 'starter',
      name: 'Starter',
      audienceLabel: 'Untuk kreator & pekerja mandiri',
      monthlyPriceIdr: 49000,
      annualMonthlyPriceIdr: 39000,
      monthlyCreditsLimit: '250 kredit AI / bulan',
      appAccessSummary: 'Akses aplikasi pilihan sesuai profil',
      projectLimit: '3 proyek tersimpan',
      features: [
        'Akses ke aplikasi AI pilihan (Affiliate, Finance, atau Teacher)',
        'Kuota penggunaan lebih besar (250 kredit/bulan)',
        'Riwayat hasil tersimpan otomatis',
        'Dukungan bantuan via email',
      ],
      ctaLabel: 'Pilih Starter',
      isRecommended: false,
    },
    {
      id: 'pro',
      name: 'Pro',
      audienceLabel: 'Untuk profesional & kreator aktif',
      monthlyPriceIdr: 99000,
      annualMonthlyPriceIdr: 79000,
      monthlyCreditsLimit: '800 kredit AI / bulan',
      appAccessSummary: 'Akses diperluas ke seluruh 5 aplikasi',
      projectLimit: '10 proyek tersimpan',
      features: [
        'Akses diperluas ke Affiliate, Finance, Teacher, Business & Productivity',
        'Kuota bulanan lebih tinggi (800 kredit/bulan)',
        'Fitur ekspor dokumen (CSV, PDF, teks terformat)',
        'Pemrosesan prioritas saat tersedia',
      ],
      ctaLabel: 'Pilih Pro',
      isRecommended: true,
    },
    {
      id: 'business',
      name: 'Business',
      audienceLabel: 'Untuk UMKM berkembang & tim kecil',
      monthlyPriceIdr: 199000,
      annualMonthlyPriceIdr: 159000,
      monthlyCreditsLimit: '2.500 kredit AI / bulan',
      appAccessSummary: 'Seluruh alat bisnis & multi-proyek',
      projectLimit: 'Hingga 25 proyek / cabang',
      features: [
        'Seluruh alat berorientasi bisnis dan operasional UMKM',
        'Pengelolaan multi-proyek untuk produk atau unit usaha berbeda',
        'Batas kuota penggunaan bulanan lebih tinggi (2.500 kredit/bulan)',
        'Laporan ringkasan bisnis dan rekap keuangan periodik',
      ],
      ctaLabel: 'Pilih Business',
      isRecommended: false,
    },
  ],
};

export function formatIdrCurrency(amount: number): string {
  if (amount === 0) return 'Rp0';
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}
