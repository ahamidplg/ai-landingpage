import {
  CheckCircle2,
  CreditCard,
  ExternalLink,
  Info,
  RefreshCw,
  ShieldCheck,
  X,
} from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { formatIdrCurrency } from '../data/pricingConfig';
import { PricingPlan } from '../types/platform';

export type PaymentMethodPreference =
  | 'ALL'
  | 'QRIS'
  | 'VIRTUAL_ACCOUNT'
  | 'EWALLET'
  | 'RETAIL_OUTLET'
  | 'CREDIT_CARD';

interface XenditInvoiceResponse {
  invoiceId: string;
  externalId: string;
  planId: 'starter' | 'pro' | 'business';
  planName: string;
  billingCycle: 'monthly' | 'annual';
  amountIdr: number;
  customerName: string;
  customerEmail: string;
  customerWhatsapp: string;
  paymentMethod: PaymentMethodPreference;
  status: 'PENDING' | 'PAID' | 'EXPIRED';
  invoiceUrl: string | null;
  mode: 'xendit' | 'simulation';
  expiryDate: string;
  paidAt: string | null;
  paidChannel: string | null;
}

interface XenditCheckoutModalProps {
  plan: PricingPlan | null;
  billingCycle: 'monthly' | 'annual';
  initialExternalId?: string | null;
  onClose: () => void;
}

const PAYMENT_CHANNELS: { id: PaymentMethodPreference; label: string }[] = [
  { id: 'ALL', label: 'Semua Metode (Halaman Checkout Xendit)' },
  { id: 'QRIS', label: 'QRIS (GoPay, OVO, DANA, Mobile Banking)' },
  { id: 'VIRTUAL_ACCOUNT', label: 'Virtual Account (BCA, BNI, BRI, Mandiri)' },
  { id: 'EWALLET', label: 'E-Wallet (OVO, DANA, ShopeePay, LinkAja)' },
  { id: 'RETAIL_OUTLET', label: 'Gerai Retail (Alfamart, Indomaret)' },
  { id: 'CREDIT_CARD', label: 'Kartu Kredit / Debit Visa & Mastercard' },
];

function isSafeHttpsUrl(url: string | null): url is string {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function XenditCheckoutModal({
  plan,
  billingCycle,
  initialExternalId,
  onClose,
}: XenditCheckoutModalProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerWhatsapp, setCustomerWhatsapp] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodPreference>('ALL');
  const [selectedCycle, setSelectedCycle] = useState<'monthly' | 'annual'>(billingCycle);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isRefreshingStatus, setIsRefreshingStatus] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [invoice, setInvoice] = useState<XenditInvoiceResponse | null>(null);

  useEffect(() => {
    setSelectedCycle(billingCycle);
  }, [billingCycle]);

  useEffect(() => {
    if (!initialExternalId) return;
    let cancelled = false;
    (async () => {
      try {
        const resp = await fetch(
          `/api/payments/xendit/status/${encodeURIComponent(initialExternalId)}`
        );
        if (!resp.ok || cancelled) return;
        const data = (await resp.json()) as XenditInvoiceResponse;
        if (!cancelled) {
          setInvoice(data);
        }
      } catch {
        // Ignore if session expired on server restart
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [initialExternalId]);

  useEffect(() => {
    if (!plan && !initialExternalId) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [plan, initialExternalId, onClose]);

  if (!plan && !invoice) return null;

  const activePlan = plan;
  const displayAmountIdr = invoice
    ? invoice.amountIdr
    : activePlan
    ? selectedCycle === 'monthly'
      ? activePlan.monthlyPriceIdr
      : activePlan.annualMonthlyPriceIdr * 12
    : 0;

  const handleCreateInvoice = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!activePlan || activePlan.id === 'free') return;

    setErrorMessage(null);
    const trimmedName = customerName.trim();
    const trimmedEmail = customerEmail.trim();
    const trimmedWa = customerWhatsapp.trim();

    if (trimmedName.length < 2) {
      setErrorMessage('Mohon masukkan nama lengkap Anda.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage('Mohon masukkan alamat email yang valid untuk pengiriman invoice.');
      return;
    }
    if (trimmedWa && !/^[0-9+\-\s]{9,18}$/.test(trimmedWa)) {
      setErrorMessage('Format nomor WhatsApp tidak valid.');
      return;
    }

    setIsSubmitting(true);
    try {
      const resp = await fetch('/api/payments/xendit/create-invoice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          planId: activePlan.id,
          billingCycle: selectedCycle,
          customerName: trimmedName,
          customerEmail: trimmedEmail,
          customerWhatsapp: trimmedWa,
          paymentMethod,
        }),
      });

      const payload = (await resp.json()) as XenditInvoiceResponse & { error?: string };
      if (!resp.ok) {
        setErrorMessage(payload.error || 'Gagal membuat invoice Xendit.');
        return;
      }

      setInvoice(payload);
    } catch {
      setErrorMessage('Tidak dapat terhubung ke server pembayaran. Silakan coba lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCheckStatus = async () => {
    if (!invoice) return;
    setIsRefreshingStatus(true);
    setErrorMessage(null);
    try {
      const resp = await fetch(
        `/api/payments/xendit/status/${encodeURIComponent(invoice.externalId)}`
      );
      const data = (await resp.json()) as XenditInvoiceResponse & { error?: string };
      if (!resp.ok) {
        setErrorMessage(data.error || 'Gagal memeriksa status pembayaran.');
        return;
      }
      setInvoice(data);
    } catch {
      setErrorMessage('Gagal memuat status terbaru dari server.');
    } finally {
      setIsRefreshingStatus(false);
    }
  };

  const handleSimulatePaid = async () => {
    if (!invoice) return;
    setIsRefreshingStatus(true);
    setErrorMessage(null);
    try {
      const resp = await fetch('/api/payments/xendit/simulate-paid', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ externalId: invoice.externalId }),
      });
      const data = (await resp.json()) as XenditInvoiceResponse & { error?: string };
      if (!resp.ok) {
        setErrorMessage(data.error || 'Simulasi pembayaran tidak tersedia.');
        return;
      }
      setInvoice(data);
    } catch {
      setErrorMessage('Gagal memproses simulasi pembayaran.');
    } finally {
      setIsRefreshingStatus(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="xendit-checkout-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#09101E]/75 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-[#101B32] shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-5">
          <div>
            <p className="text-xs font-medium text-slate-500">
              Checkout Pembayaran Aman · Xendit Indonesia (IDR)
            </p>
            <h2 id="xendit-checkout-title" className="mt-1 text-xl font-bold text-[#101B32]">
              {invoice ? invoice.planName : `Langganan Paket ${activePlan?.name}`}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela checkout"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-[#101B32] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {/* Summary Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-[#F3F6FC] p-4">
            <div>
              <p className="text-xs text-slate-500">
                Siklus:{' '}
                <strong className="text-[#101B32]">
                  {(invoice ? invoice.billingCycle : selectedCycle) === 'monthly'
                    ? 'Bulanan (1 Bulan)'
                    : 'Tahunan (12 Bulan)'}
                </strong>
              </p>
              {activePlan && (
                <p className="mt-1 text-xs text-slate-600">
                  {activePlan.monthlyCreditsLimit} · {activePlan.projectLimit}
                </p>
              )}
            </div>
            <div className="text-right">
              <p className="text-[11px] font-medium text-slate-500">Total Tagihan</p>
              <p className="font-mono text-xl font-bold text-[#101B32] tabular-nums">
                {formatIdrCurrency(displayAmountIdr)}
              </p>
            </div>
          </div>

          {!invoice ? (
            <form onSubmit={handleCreateInvoice} noValidate className="mt-6 space-y-4">
              {/* Billing Cycle Toggle inside Checkout */}
              <div>
                <p className="text-xs font-semibold text-slate-600">Siklus Penagihan</p>
                <div className="mt-2 grid grid-cols-2 gap-2 rounded-xl border border-slate-200 bg-[#F3F6FC] p-1">
                  <button
                    type="button"
                    onClick={() => setSelectedCycle('monthly')}
                    className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      selectedCycle === 'monthly'
                        ? 'bg-[#101B32] text-white'
                        : 'text-slate-600 hover:text-[#101B32]'
                    }`}
                  >
                    Bulanan ({formatIdrCurrency(activePlan?.monthlyPriceIdr ?? 0)})
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedCycle('annual')}
                    className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      selectedCycle === 'annual'
                        ? 'bg-[#1769FF] text-white'
                        : 'text-slate-600 hover:text-[#101B32]'
                    }`}
                  >
                    Tahunan ({formatIdrCurrency((activePlan?.annualMonthlyPriceIdr ?? 0) * 12)})
                  </button>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="checkout-name"
                    className="block text-xs font-semibold text-[#101B32]"
                  >
                    Nama Lengkap *
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Nama sesuai akun"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-[#101B32] focus:border-[#1769FF] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-email"
                    className="block text-xs font-semibold text-[#101B32]"
                  >
                    Email Penerima Invoice *
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    required
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="nama@email.com"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-[#101B32] focus:border-[#1769FF] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="checkout-wa"
                    className="block text-xs font-semibold text-[#101B32]"
                  >
                    Nomor WhatsApp (Opsional)
                  </label>
                  <input
                    id="checkout-wa"
                    type="tel"
                    value={customerWhatsapp}
                    onChange={(e) => setCustomerWhatsapp(e.target.value)}
                    placeholder="0812xxxxxxxx"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-[#101B32] focus:border-[#1769FF] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-method"
                    className="block text-xs font-semibold text-[#101B32]"
                  >
                    Preferensi Metode Xendit
                  </label>
                  <select
                    id="checkout-method"
                    value={paymentMethod}
                    onChange={(e) =>
                      setPaymentMethod(e.target.value as PaymentMethodPreference)
                    }
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-[#101B32] focus:border-[#1769FF] focus:outline-none"
                  >
                    {PAYMENT_CHANNELS.map((channel) => (
                      <option key={channel.id} value={channel.id}>
                        {channel.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {errorMessage && (
                <p role="alert" className="text-xs font-medium text-rose-600">
                  {errorMessage}
                </p>
              )}

              <div className="flex items-start gap-2.5 rounded-xl bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-600 border border-slate-200/80">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#1769FF]"
                  aria-hidden="true"
                />
                <p>
                  Nominal tagihan dihitung dan diverifikasi di server sebelum membuat invoice
                  Xendit. Kunci API Xendit tidak pernah dikirim ke browser.
                </p>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#1769FF] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0F56DB] disabled:opacity-60 cursor-pointer"
              >
                <CreditCard className="h-4 w-4" aria-hidden="true" />
                <span>
                  {isSubmitting
                    ? 'Membuat Invoice Xendit...'
                    : 'Buat Invoice Pembayaran Xendit'}
                </span>
              </button>
            </form>
          ) : (
            <div className="mt-6 space-y-5">
              {/* Status Display */}
              {invoice.status === 'PAID' ? (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-base font-bold text-emerald-950">
                        Pembayaran Berhasil Dikonfirmasi (PAID)
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-emerald-900">
                        Invoice <span className="font-mono">{invoice.externalId}</span> telah
                        lunas melalui kanal{' '}
                        <strong>{invoice.paidChannel || invoice.paymentMethod}</strong>.
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <div>
                      <p className="text-xs text-slate-500">ID Referensi Invoice</p>
                      <p className="font-mono text-xs font-semibold text-[#101B32]">
                        {invoice.externalId}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-[#1769FF]">
                      Status: {invoice.status}
                    </span>
                  </div>

                  {invoice.mode === 'xendit' && isSafeHttpsUrl(invoice.invoiceUrl) ? (
                    <div className="space-y-3">
                      <p className="text-xs leading-relaxed text-slate-600">
                        Invoice resmi Xendit telah dibuat. Klik tombol di bawah untuk menyelesaikan
                        pembayaran melalui halaman checkout Xendit (QRIS, Virtual Account, atau
                        E-Wallet).
                      </p>
                      <a
                        href={invoice.invoiceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#1769FF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0F56DB]"
                      >
                        <span>Bayar Sekarang di Halaman Xendit</span>
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="flex items-start gap-2.5 rounded-xl border border-blue-200 bg-blue-50/70 p-3.5 text-xs leading-relaxed text-[#101B32]">
                        <Info
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#1769FF]"
                          aria-hidden="true"
                        />
                        <p>
                          <strong>Mode Simulasi Lokal:</strong> Variabel{' '}
                          <code className="font-mono">XENDIT_SECRET_KEY</code> belum diisi di
                          pengaturan server. Invoice ini mensimulasikan alur checkout Xendit sebelum
                          kunci API Sandbox/Live diaktifkan.
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={handleSimulatePaid}
                        disabled={isRefreshingStatus}
                        className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[#101B32] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#172440] disabled:opacity-60 cursor-pointer"
                      >
                        {isRefreshingStatus
                          ? 'Memproses Simulasi...'
                          : 'Simulasikan Pembayaran Lunas (Demo)'}
                      </button>
                    </div>
                  )}

                  {errorMessage && (
                    <p role="alert" className="text-xs font-medium text-rose-600">
                      {errorMessage}
                    </p>
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleCheckStatus}
                  disabled={isRefreshingStatus}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#101B32] hover:bg-slate-50 cursor-pointer"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${isRefreshingStatus ? 'animate-spin' : ''}`}
                    aria-hidden="true"
                  />
                  <span>Periksa Status Pembayaran</span>
                </button>

                <button
                  type="button"
                  onClick={() => setInvoice(null)}
                  className="text-xs font-semibold text-slate-600 hover:text-[#101B32] cursor-pointer"
                >
                  Buat Invoice Baru
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
