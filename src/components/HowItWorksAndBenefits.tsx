import { Info, User } from 'lucide-react';
import { useState } from 'react';
import {
  HOW_IT_WORKS_STEPS,
  SAMPLE_DEMO_TESTIMONIALS,
  WHY_CHOOSE_US_ITEMS,
} from '../data/marketingContent';

export function HowItWorksAndBenefits() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <>
      {/* How It Works Section */}
      <section id="cara-kerja" className="bg-white py-16 sm:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#1769FF]">Cara Kerja</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#101B32] sm:text-4xl">
              Tiga Langkah Sederhana Memulai Produktivitas AI
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Tidak perlu menyusun perintah teknis yang rumit. Alur kerja terpandu membuat siapa
              saja bisa langsung menggunakan aplikasi sejak menit pertama.
            </p>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <div
                key={item.stepNumber}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F3F6FC]/60 p-6"
              >
                <div>
                  <span className="font-mono text-sm font-semibold text-[#1769FF] tabular-nums">
                    {item.stepNumber}.
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-[#101B32]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section
        id="mengapa-kami"
        className="bg-[#101B32] py-16 sm:py-20 text-white border-b border-[#233356]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4">
              <p className="text-sm font-semibold text-[#36C8FF]">Mengapa AdGenius AI Labs</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Dirancang untuk Kebutuhan Kerja Nyata di Indonesia
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                Kami memfokuskan teknologi AI menjadi alat kerja sehari-hari yang ringan, terjangkau
                dalam Rupiah, dan mudah dipahami oleh pelaku usaha maupun individu.
              </p>
            </div>

            <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:col-span-8">
              {WHY_CHOOSE_US_ITEMS.map((reason, idx) => (
                <div
                  key={reason.id}
                  className="border-t border-[#233356] pt-5"
                >
                  <p className="font-mono text-xs font-medium text-[#36C8FF] tabular-nums">
                    0{idx + 1}.
                  </p>
                  <h3 className="mt-2 text-base font-bold text-white">{reason.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {reason.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sample / Demo Testimonials Section */}
      <section
        id="testimoni-demo"
        className="bg-[#F3F6FC] py-16 sm:py-20 border-b border-slate-200"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#1769FF]">
                Skenario Penggunaan (Contoh Demo)
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#101B32] sm:text-4xl">
                Ilustrasi Penerapan di Lapangan
              </h2>
            </div>

            {/* Mandatory Transparency Banner: Never present demo testimonials as real customers */}
            <div className="flex max-w-xl items-start gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs leading-relaxed text-slate-600">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1769FF]" aria-hidden="true" />
              <p>
                <strong>Label Konten Demo:</strong> Profil dan kutipan di bawah ini adalah{' '}
                <strong>contoh simulasi (sample/demo)</strong> selama tahap pengembangan platform
                untuk menggambarkan skenario penggunaan, bukan ulasan pelanggan komersial aktual.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {SAMPLE_DEMO_TESTIMONIALS.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div>
                  <div className="flex items-center gap-3.5">
                    <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border border-slate-200 bg-[#F3F6FC]">
                      {!failedImages[item.id] ? (
                        <img
                          src={item.imagePath}
                          alt={item.name}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                          }
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-slate-500">
                          <User className="h-5 w-5" aria-hidden="true" />
                        </div>
                      )}
                    </div>

                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-bold text-[#101B32]">{item.name}</h3>
                      <p className="truncate text-xs text-slate-500">
                        {item.role} · {item.organization}
                      </p>
                    </div>
                  </div>

                  <blockquote className="mt-5 text-sm leading-relaxed text-slate-700">
                    “{item.quote}”
                  </blockquote>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-3.5 text-xs text-slate-500">
                  {item.relatedApp} · {item.beforeAfterSummary}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
