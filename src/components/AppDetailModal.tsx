import { Check, Info, Play, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AiApplication } from '../types/platform';

interface AppDetailModalProps {
  app: AiApplication | null;
  initialTab: 'overview' | 'demo';
  onClose: () => void;
  onStartWithApp: (appId: string) => void;
}

export function AppDetailModal({
  app,
  initialTab,
  onClose,
  onStartWithApp,
}: AppDetailModalProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'demo'>(initialTab);
  const [selectedPresetId, setSelectedPresetId] = useState<string>('');
  const [customInput, setCustomInput] = useState<string>('');
  const [hasRunSimulation, setHasRunSimulation] = useState<boolean>(false);

  useEffect(() => {
    if (!app) return;
    setActiveTab(initialTab);
    const firstPreset = app.demoPresets[0];
    setSelectedPresetId(firstPreset?.id ?? '');
    setCustomInput(firstPreset?.inputValue ?? '');
    setHasRunSimulation(true);
  }, [app, initialTab]);

  useEffect(() => {
    if (!app) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [app, onClose]);

  if (!app) return null;

  const activePreset =
    app.demoPresets.find((p) => p.id === selectedPresetId) ?? app.demoPresets[0];

  const handleSelectPreset = (presetId: string) => {
    const found = app.demoPresets.find((p) => p.id === presetId);
    setSelectedPresetId(presetId);
    if (found) {
      setCustomInput(found.inputValue);
      setHasRunSimulation(true);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-app-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#09101E]/75 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-[#101B32] shadow-2xl">
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-5">
          <div>
            <p className="text-xs font-medium text-slate-500">
              {app.categoryLabel} · {app.launchStatus} · {app.pricingLabel}
            </p>
            <h2 id="modal-app-title" className="mt-1 text-2xl font-bold text-[#101B32]">
              {app.name}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela detail"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-[#101B32] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-slate-200 bg-[#F3F6FC] px-6 py-2.5">
          <button
            type="button"
            onClick={() => setActiveTab('overview')}
            className={`min-h-[38px] rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'overview'
                ? 'bg-[#101B32] text-white'
                : 'text-slate-600 hover:text-[#101B32]'
            }`}
          >
            Ringkasan & Fitur
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('demo')}
            className={`min-h-[38px] rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'demo'
                ? 'bg-[#1769FF] text-white'
                : 'text-slate-600 hover:text-[#101B32]'
            }`}
          >
            Simulasi Demo Interaktif
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {activeTab === 'overview' ? (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-[#101B32]">Tentang Aplikasi</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {app.longDescription}
                </p>
              </div>

              <div className="grid gap-6 border-y border-slate-100 py-5 sm:grid-cols-2">
                <div>
                  <h4 className="text-xs font-semibold text-slate-500">Cocok Untuk</h4>
                  <p className="mt-1.5 text-sm font-medium text-[#101B32]">
                    {app.targetUsers.join(' · ')}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-slate-500">Manfaat Utama</h4>
                  <p className="mt-1.5 text-sm font-medium text-[#101B32]">
                    {app.estimatedTimeSaved}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-[#101B32]">Fitur Lengkap</h3>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {app.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 rounded-xl bg-[#F3F6FC] p-3 text-xs leading-relaxed text-slate-700"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#1769FF]"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1769FF]" aria-hidden="true" />
                <p>
                  <strong>Status Pratinjau:</strong> Aplikasi ini saat ini tersedia sebagai
                  simulasi interaktif antarmuka untuk uji alur kerja sebelum integrasi layanan AI
                  penuh dirilis ke pengguna terdaftar.
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Honest Demo Disclaimer */}
              <div className="flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50/70 p-3.5 text-xs leading-relaxed text-[#101B32]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1769FF]" aria-hidden="true" />
                <p>
                  <strong>Mode Simulasi Demo (Lokal):</strong> Contoh hasil di bawah menunjukkan
                  format keluaran {app.name} menggunakan data simulasi pratinjau, bukan koneksi
                  API model AI produksi.
                </p>
              </div>

              {/* Preset Selector */}
              <div>
                <p className="text-xs font-semibold text-slate-600">
                  Pilih Skenario Contoh:
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {app.demoPresets.map((preset) => {
                    const isSelected = preset.id === activePreset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => handleSelectPreset(preset.id)}
                        className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#101B32] text-white'
                            : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Interactive Input Box */}
              <div className="rounded-xl border border-slate-200 bg-[#F3F6FC] p-4">
                <label
                  htmlFor="demo-input-field"
                  className="block text-xs font-semibold text-[#101B32]"
                >
                  {activePreset.inputLabel}
                </label>
                <input
                  id="demo-input-field"
                  type="text"
                  value={customInput}
                  onChange={(e) => setCustomInput(e.target.value)}
                  className="mt-2 min-h-[44px] w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm text-[#101B32] focus:border-[#1769FF] focus:outline-none"
                />
                <p className="mt-2 text-xs text-slate-500">
                  {activePreset.secondaryLabel}: {activePreset.secondaryValue}
                </p>

                <button
                  type="button"
                  onClick={() => setHasRunSimulation(true)}
                  className="mt-3 inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#1769FF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F56DB] cursor-pointer"
                >
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Perbarui Pratinjau Simulasi</span>
                </button>
              </div>

              {/* Simulation Output */}
              {hasRunSimulation && (
                <div className="rounded-xl border border-slate-200 bg-white p-5">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <h4 className="text-sm font-bold text-[#101B32]">
                      {activePreset.outputTitle}
                    </h4>
                    <span className="text-xs font-medium text-[#1769FF]">Contoh Output</span>
                  </div>

                  {customInput.trim() !== activePreset.inputValue && (
                    <p className="mt-3 text-xs text-slate-500">
                      Konteks disesuaikan untuk: <strong className="text-[#101B32]">{customInput}</strong>
                    </p>
                  )}

                  <div className="mt-4 space-y-4">
                    {activePreset.outputSections.map((section) => (
                      <div key={section.heading}>
                        <p className="text-xs font-semibold text-slate-500">
                          {section.heading}
                        </p>
                        <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-slate-700">
                          {section.content}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-[#F3F6FC] px-6 py-4">
          <p className="text-xs text-slate-500">
            Ingin mencoba versi penuh saat peluncuran? Daftar akses awal gratis.
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[42px] rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Tutup
            </button>
            <button
              type="button"
              onClick={() => onStartWithApp(app.id)}
              className="min-h-[42px] rounded-xl bg-[#1769FF] px-5 py-2 text-xs font-semibold text-white hover:bg-[#0F56DB] cursor-pointer"
            >
              Daftar Akses Awal Gratis
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
