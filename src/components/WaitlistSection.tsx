import { CheckCircle2 } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { AI_APPLICATIONS_CATALOG } from '../data/appsCatalog';
import { PRICING_CONFIG } from '../data/pricingConfig';
import { platformRepository } from '../services/platformRepository';
import { PricingPlan, WaitlistRegistrationRecord } from '../types/platform';

interface WaitlistSectionProps {
  preselectedAppId?: string;
  preselectedPlanId?: PricingPlan['id'];
}

const USER_SEGMENTS = [
  'Pemilik UMKM / Usaha Mikro',
  'Affiliate Marketer / Kreator Konten',
  'Guru / Pengajar / Tutor',
  'Freelancer / Pekerja Lepas',
  'Karyawan / Profesional',
  'Penggunaan Pribadi / Keluarga',
];

export function WaitlistSection({
  preselectedAppId,
  preselectedPlanId,
}: WaitlistSectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [userSegment, setUserSegment] = useState(USER_SEGMENTS[0]);
  const [interestedAppId, setInterestedAppId] = useState(
    preselectedAppId || AI_APPLICATIONS_CATALOG[0].id
  );
  const [selectedPlanId, setSelectedPlanId] = useState<PricingPlan['id']>(
    preselectedPlanId || 'free'
  );

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] =
    useState<WaitlistRegistrationRecord | null>(null);

  useEffect(() => {
    if (preselectedAppId) setInterestedAppId(preselectedAppId);
  }, [preselectedAppId]);

  useEffect(() => {
    if (preselectedPlanId) setSelectedPlanId(preselectedPlanId);
  }, [preselectedPlanId]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedWhatsapp = whatsapp.trim();

    if (trimmedName.length < 2) {
      setErrorMessage('Mohon masukkan nama lengkap Anda (minimal 2 karakter).');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setErrorMessage('Mohon masukkan alamat email yang valid.');
      return;
    }

    if (trimmedWhatsapp && !/^[0-9+\-\s]{9,18}$/.test(trimmedWhatsapp)) {
      setErrorMessage('Format nomor WhatsApp tidak valid (contoh: 081234567890).');
      return;
    }

    setIsSubmitting(true);
    try {
      const saved = await platformRepository.submitWaitlistRegistration({
        fullName: trimmedName,
        email: trimmedEmail,
        whatsapp: trimmedWhatsapp,
        userSegment,
        interestedAppId,
        selectedPlanId,
      });
      setSubmittedRecord(saved);
    } catch {
      setErrorMessage('Terjadi kendala saat menyimpan pendaftaran demo. Silakan coba lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedAppName =
    AI_APPLICATIONS_CATALOG.find((a) => a.id === interestedAppId)?.name ??
    'Aplikasi Pilihan';

  const selectedPlanName =
    PRICING_CONFIG.plans.find((p) => p.id === selectedPlanId)?.name ?? 'Gratis';

  return (
    <section
      id="daftar-demo"
      className="bg-[#101B32] py-16 sm:py-20 text-white border-b border-[#233356]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Copy */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#36C8FF]">
              Pendaftaran Akses Awal & Demo
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Mulai Gratis dengan Ekosistem AdGenius AI Labs
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Daftarkan akun demo Anda untuk mendapatkan undangan akses awal saat modul produksi
              dibuka, sekaligus memilih aplikasi yang paling relevan dengan pekerjaan Anda.
            </p>

            <div className="mt-8 space-y-4 border-t border-[#233356] pt-6 text-xs leading-relaxed text-slate-300">
              <p>
                <strong className="text-white">Tanpa komitmen pembayaran di muka:</strong> Paket
                Gratis dapat dicoba tanpa kartu kredit.
              </p>
              <p>
                <strong className="text-white">Catatan Pratinjau MVP:</strong> Formulir ini
                menyimpan pendaftaran demo di perangkat Anda sebagai simulasi alur registrasi
                sebelum koneksi database produksi diaktifkan.
              </p>
            </div>
          </div>

          {/* Right Form Container */}
          <div className="rounded-2xl border border-[#233356] bg-[#14213D] p-6 sm:p-8 lg:col-span-7">
            {submittedRecord ? (
              <div className="space-y-5 py-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-6 w-6 shrink-0 text-[#36C8FF]"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      Pendaftaran Demo Berhasil Dicatat
                    </h3>
                    <p className="mt-1 text-sm text-slate-300">
                      Terima kasih, {submittedRecord.fullName}. Preferensi akun awal Anda telah
                      tersimpan pada sesi pratinjau ini.
                    </p>
                  </div>
                </div>

                <div className="grid gap-3 rounded-xl border border-[#233356] bg-[#0D162A] p-4 text-xs sm:grid-cols-2">
                  <div>
                    <p className="text-slate-400">Email Terdaftar</p>
                    <p className="mt-0.5 font-medium text-white">{submittedRecord.email}</p>
                  </div>
                  <div>
                    <p className="text-slate-400">Profil Pengguna</p>
                    <p className="mt-0.5 font-medium text-white">{submittedRecord.userSegment}</p>
                  </div>
                  <div>
                    <p className="text-slate-400">Aplikasi Prioritas</p>
                    <p className="mt-0.5 font-medium text-[#36C8FF]">{selectedAppName}</p>
                  </div>
                  <div>
                    <p className="text-slate-400">Paket Pilihan</p>
                    <p className="mt-0.5 font-medium text-white">{selectedPlanName}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRecord(null);
                    setFullName('');
                    setEmail('');
                    setWhatsapp('');
                  }}
                  className="min-h-[42px] rounded-xl border border-[#2C3F69] bg-[#172440] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D2D50] cursor-pointer"
                >
                  Daftarkan Email Lain
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="waitlist-name"
                      className="block text-xs font-semibold text-slate-200"
                    >
                      Nama Lengkap *
                    </label>
                    <input
                      id="waitlist-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Contoh: Budi Santoso"
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#233356] bg-[#0D162A] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#36C8FF] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="waitlist-email"
                      className="block text-xs font-semibold text-slate-200"
                    >
                      Alamat Email *
                    </label>
                    <input
                      id="waitlist-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nama@email.com"
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#233356] bg-[#0D162A] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#36C8FF] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="waitlist-whatsapp"
                      className="block text-xs font-semibold text-slate-200"
                    >
                      Nomor WhatsApp (Opsional)
                    </label>
                    <input
                      id="waitlist-whatsapp"
                      type="tel"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="0812xxxxxxxx"
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#233356] bg-[#0D162A] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#36C8FF] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="waitlist-segment"
                      className="block text-xs font-semibold text-slate-200"
                    >
                      Peran / Bidang Anda
                    </label>
                    <select
                      id="waitlist-segment"
                      value={userSegment}
                      onChange={(e) => setUserSegment(e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#233356] bg-[#0D162A] px-3.5 py-2.5 text-sm text-white focus:border-[#36C8FF] focus:outline-none"
                    >
                      {USER_SEGMENTS.map((segment) => (
                        <option key={segment} value={segment}>
                          {segment}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="waitlist-app"
                      className="block text-xs font-semibold text-slate-200"
                    >
                      Aplikasi Paling Dibutuhkan
                    </label>
                    <select
                      id="waitlist-app"
                      value={interestedAppId}
                      onChange={(e) => setInterestedAppId(e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#233356] bg-[#0D162A] px-3.5 py-2.5 text-sm text-white focus:border-[#36C8FF] focus:outline-none"
                    >
                      {AI_APPLICATIONS_CATALOG.map((app) => (
                        <option key={app.id} value={app.id}>
                          {app.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="waitlist-plan"
                      className="block text-xs font-semibold text-slate-200"
                    >
                      Pilihan Paket
                    </label>
                    <select
                      id="waitlist-plan"
                      value={selectedPlanId}
                      onChange={(e) =>
                        setSelectedPlanId(e.target.value as PricingPlan['id'])
                      }
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#233356] bg-[#0D162A] px-3.5 py-2.5 text-sm text-white focus:border-[#36C8FF] focus:outline-none"
                    >
                      {PRICING_CONFIG.plans.map((plan) => (
                        <option key={plan.id} value={plan.id}>
                          {plan.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {errorMessage && (
                  <p role="alert" className="text-xs font-medium text-rose-300">
                    {errorMessage}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-2 inline-flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[#1769FF] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0F56DB] disabled:opacity-60 cursor-pointer"
                >
                  {isSubmitting ? 'Menyimpan Pendaftaran...' : 'Daftar Akses Awal Gratis'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
