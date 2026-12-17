import { ChevronDown, Mail, X } from 'lucide-react';
import { useState } from 'react';
import { FAQ_ITEMS, LEGAL_MODAL_CONTENT } from '../data/marketingContent';

type LegalKey = keyof typeof LEGAL_MODAL_CONTENT;

export function FaqAndFooter() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);
  const [activeLegalKey, setActiveLegalKey] = useState<LegalKey | null>(null);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      {/* FAQ Section */}
      <section id="faq" className="bg-[#F3F6FC] py-16 sm:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold text-[#1769FF]">Pertanyaan Umum (FAQ)</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#101B32] sm:text-4xl">
              Informasi Seputar AdGenius AI Labs
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Jawaban singkat mengenai cara kerja, paket langganan, dan keamanan data pengguna.
            </p>
          </div>

          <div className="mt-10 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(item.id)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 px-6 py-4 text-left text-sm font-semibold text-[#101B32] hover:bg-slate-50/80 cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#1769FF]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm leading-relaxed text-slate-600">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer id="kontak" className="bg-[#101B32] text-slate-300">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            {/* Brand Column */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-2.5 text-lg font-bold text-white">
                <span
                  aria-hidden="true"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#1769FF] via-[#36C8FF] to-[#7557FF] text-xs font-extrabold text-white"
                >
                  A
                </span>
                <span>AdGenius AI Labs</span>
              </div>
              <p className="mt-2 text-sm font-medium text-[#36C8FF]">AI Tools for Everyone.</p>
              <p className="mt-3 max-w-sm text-xs leading-relaxed text-slate-400">
                Ekosistem aplikasi produktivitas AI praktis dan terjangkau untuk UMKM, kreator
                afiliasi, guru, freelancer, dan masyarakat Indonesia.
              </p>

              <a
                href="mailto:halo@adgeniuslabs.id"
                className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-slate-200 hover:text-white"
              >
                <Mail className="h-4 w-4 text-[#36C8FF]" aria-hidden="true" />
                <span>halo@adgeniuslabs.id</span>
              </a>
            </div>

            {/* Links Columns */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
              <div>
                <h3 className="text-xs font-semibold text-white">Produk</h3>
                <ul className="mt-3 space-y-2.5 text-xs">
                  <li>
                    <a href="#direktori-aplikasi" className="hover:text-white">
                      Aplikasi AI
                    </a>
                  </li>
                  <li>
                    <a href="#cara-kerja" className="hover:text-white">
                      Cara Kerja
                    </a>
                  </li>
                  <li>
                    <a href="#harga" className="hover:text-white">
                      Paket Harga
                    </a>
                  </li>
                  <li>
                    <a href="#daftar-demo" className="hover:text-white">
                      Daftar Akses Awal
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-white">Perusahaan & Legal</h3>
                <ul className="mt-3 space-y-2.5 text-xs">
                  <li>
                    <button
                      type="button"
                      onClick={() => setActiveLegalKey('about')}
                      className="hover:text-white cursor-pointer"
                    >
                      Tentang Kami
                    </button>
                  </li>
                  <li>
                    <a href="#faq" className="hover:text-white">
                      Pertanyaan Umum (FAQ)
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setActiveLegalKey('privacy')}
                      className="hover:text-white cursor-pointer"
                    >
                      Kebijakan Privasi
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setActiveLegalKey('terms')}
                      className="hover:text-white cursor-pointer"
                    >
                      Ketentuan Layanan
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-white">Kanal Komunitas</h3>
                <ul className="mt-3 space-y-2.5 text-xs">
                  <li>
                    <a
                      href="#daftar-demo"
                      className="hover:text-white"
                      aria-label="Ikuti pembaruan Instagram AdGenius AI Labs"
                    >
                      Instagram (@adgenius.id)
                    </a>
                  </li>
                  <li>
                    <a
                      href="#daftar-demo"
                      className="hover:text-white"
                      aria-label="Ikuti pembaruan LinkedIn AdGenius AI Labs"
                    >
                      LinkedIn
                    </a>
                  </li>
                  <li>
                    <a
                      href="#daftar-demo"
                      className="hover:text-white"
                      aria-label="Ikuti pembaruan YouTube AdGenius AI Labs"
                    >
                      YouTube
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#233356] pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} AdGenius AI Labs. Seluruh hak cipta dilindungi.</p>
            <p>Versi Pratinjau Pemasaran & Validasi Produk (Indonesia)</p>
          </div>
        </div>
      </footer>

      {/* Accessible Modal for About / Privacy / Terms */}
      {activeLegalKey && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#09101E]/75 p-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveLegalKey(null);
          }}
        >
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 text-[#101B32] shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <h2 id="legal-modal-title" className="text-lg font-bold">
                {LEGAL_MODAL_CONTENT[activeLegalKey].title}
              </h2>
              <button
                type="button"
                onClick={() => setActiveLegalKey(null)}
                aria-label="Tutup informasi"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
              {LEGAL_MODAL_CONTENT[activeLegalKey].body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveLegalKey(null)}
                className="min-h-[40px] rounded-xl bg-[#101B32] px-4 py-2 text-xs font-semibold text-white hover:bg-[#172440] cursor-pointer"
              >
                Mengerti
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
