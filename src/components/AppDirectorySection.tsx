import {
  ArrowUpRight,
  Briefcase,
  Check,
  GraduationCap,
  Megaphone,
  RotateCcw,
  Search,
  Store,
  Wallet,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { AI_APPLICATIONS_CATALOG, APP_CATEGORIES } from '../data/appsCatalog';
import { AiApplication, AppCategoryId, PricingFilterType } from '../types/platform';

interface AppDirectorySectionProps {
  onSelectApp: (app: AiApplication, initialTab: 'overview' | 'demo') => void;
}

function renderAppIcon(iconKey: AiApplication['iconKey']) {
  const iconClass = 'h-5 w-5 text-[#1769FF]';
  switch (iconKey) {
    case 'megaphone':
      return <Megaphone className={iconClass} aria-hidden="true" />;
    case 'wallet':
      return <Wallet className={iconClass} aria-hidden="true" />;
    case 'graduation-cap':
      return <GraduationCap className={iconClass} aria-hidden="true" />;
    case 'store':
      return <Store className={iconClass} aria-hidden="true" />;
    case 'briefcase':
      return <Briefcase className={iconClass} aria-hidden="true" />;
  }
}

export function AppDirectorySection({ onSelectApp }: AppDirectorySectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | AppCategoryId>('all');
  const [pricingFilter, setPricingFilter] = useState<PricingFilterType>('all');
  const [isFiltering, setIsFiltering] = useState(false);

  const handleCategoryChange = (category: 'all' | AppCategoryId) => {
    setIsFiltering(true);
    setSelectedCategory(category);
    window.setTimeout(() => setIsFiltering(false), 120);
  };

  const handlePricingChange = (pricing: PricingFilterType) => {
    setIsFiltering(true);
    setPricingFilter(pricing);
    window.setTimeout(() => setIsFiltering(false), 120);
  };

  const resetAllFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setPricingFilter('all');
  };

  const filteredApps = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return AI_APPLICATIONS_CATALOG.filter((app) => {
      const matchesCategory =
        selectedCategory === 'all' || app.categoryId === selectedCategory;

      const matchesPricing =
        pricingFilter === 'all' || app.pricingTier === pricingFilter;

      const matchesSearch =
        normalizedQuery.length === 0 ||
        app.name.toLowerCase().includes(normalizedQuery) ||
        app.description.toLowerCase().includes(normalizedQuery) ||
        app.categoryLabel.toLowerCase().includes(normalizedQuery) ||
        app.features.some((f) => f.toLowerCase().includes(normalizedQuery)) ||
        app.targetUsers.some((u) => u.toLowerCase().includes(normalizedQuery));

      return matchesCategory && matchesPricing && matchesSearch;
    });
  }, [searchQuery, selectedCategory, pricingFilter]);

  return (
    <section
      id="direktori-aplikasi"
      className="bg-[#F3F6FC] py-16 sm:py-20 border-b border-slate-200/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#1769FF]">
              Direktori Aplikasi AI
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#101B32] sm:text-4xl">
              Lima Aplikasi Praktis dalam Satu Ekosistem
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Cari dan saring aplikasi sesuai peran Anda. Setiap modul dirancang dengan formulir
              kerja spesifik agar langsung bisa dicoba dalam mode pratinjau interaktif.
            </p>
          </div>

          <p className="text-sm font-medium text-slate-500 tabular-nums">
            Menampilkan {filteredApps.length} dari {AI_APPLICATIONS_CATALOG.length} aplikasi
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            {/* Search Box */}
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari aplikasi, fitur, atau kebutuhan (misal: UMKM, soal, CV, afiliasi)..."
                aria-label="Cari aplikasi AI"
                className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-[#F3F6FC]/60 py-2.5 pr-4 pl-10 text-sm text-[#101B32] placeholder:text-slate-400 transition-colors focus:border-[#1769FF] focus:bg-white focus:outline-none"
              />
            </div>

            {/* Free / Paid Segmented Filter */}
            <div
              role="group"
              aria-label="Filter harga aplikasi"
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-[#F3F6FC] p-1 self-start md:self-auto"
            >
              {(
                [
                  { id: 'all', label: 'Semua Paket' },
                  { id: 'free', label: 'Tersedia Gratis' },
                  { id: 'paid', label: 'Berbayar' },
                ] as const
              ).map((option) => {
                const active = pricingFilter === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => handlePricingChange(option.id)}
                    className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#101B32] text-white'
                        : 'text-slate-600 hover:text-[#101B32]'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter kategori aplikasi"
            className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => handleCategoryChange('all')}
              className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#1769FF] text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
              }`}
            >
              Semua Kategori
            </button>

            {APP_CATEGORIES.map((category) => {
              const active = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleCategoryChange(category.id)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#1769FF] text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Loading State Skeleton */}
        {isFiltering ? (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-[360px] animate-pulse rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div className="h-4 w-2/3 rounded bg-slate-200" />
                <div className="mt-4 h-7 w-1/2 rounded bg-slate-200" />
                <div className="mt-4 h-16 w-full rounded bg-slate-100" />
                <div className="mt-6 space-y-2.5">
                  <div className="h-3.5 w-5/6 rounded bg-slate-100" />
                  <div className="h-3.5 w-4/6 rounded bg-slate-100" />
                  <div className="h-3.5 w-3/4 rounded bg-slate-100" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredApps.length === 0 ? (
          /* Empty State */
          <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center">
            <p className="text-lg font-semibold text-[#101B32]">
              Tidak ada aplikasi yang cocok dengan pencarian Anda
            </p>
            <p className="mt-2 max-w-md text-sm text-slate-600">
              Coba ubah kata kunci atau atur ulang filter kategori dan harga untuk melihat seluruh
              aplikasi di AdGenius AI Labs.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#101B32] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#172440] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Atur Ulang Filter</span>
            </button>
          </div>
        ) : (
          /* Populated Application Cards Grid */
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredApps.map((app) => (
              <article
                key={app.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-transform duration-150 hover:-translate-y-0.5"
              >
                <div>
                  {/* Unboxed Metadata Line (Zero-Pill Discipline) */}
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs font-medium text-slate-500 truncate">
                      {app.categoryLabel} · {app.launchStatus}
                    </p>
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F3F6FC] border border-slate-200/80">
                      {renderAppIcon(app.iconKey)}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold tracking-tight text-[#101B32]">
                    {app.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {app.description}
                  </p>

                  {/* Feature List */}
                  <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                    {app.features.slice(0, 4).map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1769FF]"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Pricing & Actions Footer */}
                <div className="mt-6 border-t border-slate-100 pt-4">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#101B32] tabular-nums">
                      {app.pricingLabel}
                    </span>
                    <span className="text-slate-500">{app.estimatedTimeSaved}</span>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => onSelectApp(app, 'overview')}
                      className="inline-flex min-h-[42px] items-center justify-center rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#101B32] transition-colors duration-150 hover:bg-slate-50 whitespace-nowrap cursor-pointer"
                    >
                      Lihat Detail
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectApp(app, 'demo')}
                      className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-[#1769FF] px-3.5 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#0F56DB] whitespace-nowrap cursor-pointer"
                    >
                      <span>Coba Aplikasi</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
