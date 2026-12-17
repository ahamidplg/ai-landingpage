import { ArrowRight, Layers, Sparkles } from 'lucide-react';
import { useState } from 'react';

interface HeroSectionProps {
  onOpenRegistration: () => void;
  onExploreApps: () => void;
}

type PreviewTabId = 'affiliate' | 'finance' | 'business';

interface PreviewSample {
  id: PreviewTabId;
  tabLabel: string;
  appTitle: string;
  promptLabel: string;
  promptText: string;
  outputLabel: string;
  metrics: { label: string; value: string }[];
  outputPreview: string;
}

const DASHBOARD_PREVIEWS: PreviewSample[] = [
  {
    id: 'business',
    tabLabel: 'Business Genius',
    appTitle: 'Kalkulator Harga Jual & Margin UMKM',
    promptLabel: 'Input Produk',
    promptText: 'Kopi Susu Aren 1 Liter · Modal Rp28.000 · Target Margin 40%',
    outputLabel: 'Simulasi Rekomendasi Harga',
    metrics: [
      { label: 'HPP per Botol', value: 'Rp28.000' },
      { label: 'Harga Jual Ideal', value: 'Rp47.000' },
      { label: 'Laba Kotor', value: 'Rp19.000' },
    ],
    outputPreview:
      'Untuk penjualan di marketplace dengan biaya layanan 6%, pasang harga Rp50.000 agar margin bersih Anda tetap terjaga.',
  },
  {
    id: 'affiliate',
    tabLabel: 'Affiliate Genius',
    appTitle: 'Generator Hook & Skrip Video Pendek',
    promptLabel: 'Produk Promosi',
    promptText: 'Blender Portable USB 380ml · Target pekerja kos & ibu muda',
    outputLabel: 'Simulasi Hook 3 Detik',
    metrics: [
      { label: 'Durasi Skrip', value: '30 Detik' },
      { label: 'Variasi Hook', value: '3 Opsi' },
      { label: 'Target Kanal', value: 'Reels & TikTok' },
    ],
    outputPreview:
      '"Pagi hari cuma punya waktu 5 menit sebelum kerja? Ini cara bikin jus segar tanpa cuci wadah besar di kos."',
  },
  {
    id: 'finance',
    tabLabel: 'Finance Genius',
    appTitle: 'Ringkasan Anggaran & Arus Kas Bulanan',
    promptLabel: 'Data Kas',
    promptText: 'Pemasukan Rp8.500.000 · Kebutuhan pokok, listrik, dan cicilan',
    outputLabel: 'Simulasi Alokasi Ideal',
    metrics: [
      { label: 'Kebutuhan Pokok', value: 'Rp4.675.000' },
      { label: 'Operasional', value: 'Rp1.700.000' },
      { label: 'Tabungan (15%)', value: 'Rp1.275.000' },
    ],
    outputPreview:
      'Membatasi pos pesan-antar makanan ke Rp150.000/minggu berpotensi menambah dana cadangan Rp420.000 setiap bulan.',
  },
];

const HERO_TRUST_POINTS = [
  {
    title: '5 Aplikasi Terpadu',
    detail: 'Affiliate, Keuangan, Guru, UMKM, & Produktivitas',
  },
  {
    title: 'Mulai Gratis (Rp0)',
    detail: 'Paket berbayar lokal mulai Rp49.000/bulan',
  },
  {
    title: 'Bahasa Indonesia Alami',
    detail: 'Formulir praktis tanpa istilah teknis rumit',
  },
  {
    title: 'Pratinjau Transparan',
    detail: 'Coba simulasi alur kerja sebelum berlangganan',
  },
];

export function HeroSection({ onOpenRegistration, onExploreApps }: HeroSectionProps) {
  const [activeTab, setActiveTab] = useState<PreviewTabId>('business');
  const [imageFailed, setImageFailed] = useState(false);

  const currentPreview =
    DASHBOARD_PREVIEWS.find((item) => item.id === activeTab) ?? DASHBOARD_PREVIEWS[0];

  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-[#101B32] text-white border-b border-[#233356]"
    >
      {/* Subtle architectural radial accents using Electric Blue, Cyan, and Purple */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(23,105,255,0.22),rgba(117,87,255,0.10)_50%,transparent_72%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[320px] w-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(54,200,255,0.12),transparent_70%)] blur-2xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-10 sm:px-6 lg:px-8 lg:pt-16 lg:pb-14">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Core Proposition */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium tracking-wide text-[#36C8FF]">
              AdGenius AI Labs · AI Tools for Everyone
            </p>

            <h1 className="mt-4 text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.12] tracking-tight text-white">
              Kerja Harian Lebih Cerdas Bersama AI.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Temukan aplikasi AI praktis yang membantu Anda mengembangkan bisnis UMKM, mengatur
              keuangan, membuat konten promosi, dan menyederhanakan pekerjaan harian dalam satu
              ekosistem terjangkau.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenRegistration}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#1769FF] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0F56DB] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#36C8FF]"
              >
                <span>Mulai Gratis</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreApps}
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#2C3F69] bg-[#172440]/80 px-6 py-3 text-sm font-semibold text-slate-100 transition-colors duration-150 hover:border-[#36C8FF]/60 hover:bg-[#1D2D50] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#36C8FF]"
              >
                Jelajahi Semua Aplikasi
              </button>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-slate-400">
              Dirancang untuk pemilik UMKM, kreator afiliasi, guru, freelancer, dan profesional di
              Indonesia. Tanpa kartu kredit untuk mendaftar akses awal.
            </p>
          </div>

          {/* Right Column: Visual Illustration + Interactive Dashboard Preview */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#233356] bg-[#14213D]/90 backdrop-blur-md overflow-hidden lg:col-span-6">
            {/* Hero Visual Asset */}
            <div className="relative h-44 sm:h-52 w-full overflow-hidden border-b border-[#233356] bg-[#0D162A]">
              {!imageFailed ? (
                <img
                  src="/src/assets/images/hero_ai_ecosystem_1797494966989.jpg"
                  alt="Ilustrasi arsitektur ekosistem modular AdGenius AI Labs"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#101B32] via-[#172440] to-[#1D3566] p-6 text-center">
                  <Layers className="h-8 w-8 text-[#36C8FF]" aria-hidden="true" />
                  <span className="text-sm font-semibold text-slate-200">
                    Ekosistem Modular AdGenius AI Labs
                  </span>
                </div>
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14213D] via-[#14213D]/25 to-transparent" />
              <div className="absolute bottom-3 left-5 right-5 flex items-center justify-between text-xs text-slate-200">
                <span className="font-medium">Pratinjau Antarmuka Demo</span>
                <span className="text-slate-300">Simulasi Terpandu</span>
              </div>
            </div>

            {/* Interactive Dashboard Preview Panel */}
            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
              <div>
                <div
                  role="tablist"
                  aria-label="Pilih pratinjau aplikasi"
                  className="flex flex-wrap gap-1.5 rounded-xl bg-[#0D162A] p-1 border border-[#233356]"
                >
                  {DASHBOARD_PREVIEWS.map((item) => {
                    const isActive = item.id === activeTab;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveTab(item.id)}
                        className={`flex-1 min-w-[110px] rounded-lg px-3 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                          isActive
                            ? 'bg-[#1769FF] text-white'
                            : 'text-slate-300 hover:bg-[#172440] hover:text-white'
                        }`}
                      >
                        {item.tabLabel}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-sm font-semibold text-white">{currentPreview.appTitle}</h2>
                    <span className="text-xs text-[#36C8FF]">Contoh Hasil</span>
                  </div>

                  <div className="mt-3 rounded-xl bg-[#0D162A]/80 px-4 py-3 border border-[#233356]">
                    <p className="text-[11px] font-medium text-slate-400">
                      {currentPreview.promptLabel}
                    </p>
                    <p className="mt-1 text-sm text-slate-100">{currentPreview.promptText}</p>
                  </div>

                  {/* Key Metrics Row (tabular-nums) */}
                  <div className="mt-4 grid grid-cols-3 gap-3 border-y border-[#233356] py-3">
                    {currentPreview.metrics.map((metric) => (
                      <div key={metric.label}>
                        <p className="text-[11px] text-slate-400">{metric.label}</p>
                        <p className="mt-0.5 font-mono text-sm font-semibold text-white tabular-nums">
                          {metric.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4">
                    <p className="text-[11px] font-medium text-slate-400">
                      {currentPreview.outputLabel}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-200">
                      {currentPreview.outputPreview}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#233356] pt-3.5 text-xs text-slate-400">
                <span>Simulasi visual pratinjau produk</span>
                <button
                  type="button"
                  onClick={onExploreApps}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#36C8FF] hover:text-white cursor-pointer whitespace-nowrap"
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Coba Simulasi Lengkap</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Trust & Value Strip Below Hero Split */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[#233356] pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_TRUST_POINTS.map((point) => (
            <div key={point.title}>
              <p className="text-sm font-semibold text-white">{point.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">{point.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
