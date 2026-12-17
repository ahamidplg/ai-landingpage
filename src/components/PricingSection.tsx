import { Check } from 'lucide-react';
import { useState } from 'react';
import { formatIdrCurrency, PRICING_CONFIG } from '../data/pricingConfig';
import { PricingPlan } from '../types/platform';

interface PricingSectionProps {
  onSelectPlan: (plan: PricingPlan, billingCycle: 'monthly' | 'annual') => void;
}

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  return (
    <section id="harga" className="bg-white py-16 sm:py-20 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#1769FF]">Paket Langganan Rupiah</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#101B32] sm:text-4xl">
              Harga Transparan sesuai Skala Kebutuhan Anda
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Mulai dari paket Gratis untuk mencoba, atau pilih paket berbayar melalui Xendit
              (QRIS, Virtual Account, E-Wallet, dan Kartu) dengan batas kuota kredit yang jelas.
            </p>
          </div>

          {/* Configurable Billing Cycle Switch */}
          <div
            role="group"
            aria-label="Pilih siklus pembayaran"
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-[#F3F6FC] p-1 self-start lg:self-auto"
          >
            <button
              type="button"
              onClick={() => setBillingCycle('monthly')}
              className={`min-h-[38px] rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                billingCycle === 'monthly'
                  ? 'bg-[#101B32] text-white'
                  : 'text-slate-600 hover:text-[#101B32]'
              }`}
            >
              Tagihan Bulanan
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle('annual')}
              className={`min-h-[38px] rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                billingCycle === 'annual'
                  ? 'bg-[#1769FF] text-white'
                  : 'text-slate-600 hover:text-[#101B32]'
              }`}
            >
              Tahunan (Hemat {PRICING_CONFIG.annualDiscountPercent}%)
            </button>
          </div>
        </div>

        {/* 4-Column Pricing Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PRICING_CONFIG.plans.map((plan) => {
            const activePrice =
              billingCycle === 'monthly' ? plan.monthlyPriceIdr : plan.annualMonthlyPriceIdr;

            const isHighlighted = Boolean(plan.isRecommended);

            return (
              <div
                key={plan.id}
                className={`flex flex-col justify-between rounded-2xl border p-6 ${
                  isHighlighted
                    ? 'border-[#1769FF] bg-[#101B32] text-white'
                    : 'border-slate-200 bg-[#F3F6FC]/50 text-[#101B32]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-bold">{plan.name}</h3>
                    {isHighlighted && (
                      <span className="text-xs font-semibold text-[#36C8FF]">
                        Paling Populer
                      </span>
                    )}
                  </div>
                  <p
                    className={`mt-1 text-xs ${
                      isHighlighted ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {plan.audienceLabel}
                  </p>

                  {/* Price Figure */}
                  <div className="mt-6 flex items-baseline gap-1.5">
                    <span className="font-mono text-3xl font-bold tracking-tight tabular-nums">
                      {formatIdrCurrency(activePrice)}
                    </span>
                    <span
                      className={`text-xs ${
                        isHighlighted ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      / bulan
                    </span>
                  </div>

                  {/* Concrete Quota Summary */}
                  <div
                    className={`mt-4 border-y py-3 text-xs space-y-1 ${
                      isHighlighted
                        ? 'border-[#233356] text-slate-200'
                        : 'border-slate-200 text-slate-700'
                    }`}
                  >
                    <p className="font-semibold tabular-nums">{plan.monthlyCreditsLimit}</p>
                    <p className={isHighlighted ? 'text-slate-300' : 'text-slate-500'}>
                      {plan.projectLimit} · {plan.appAccessSummary}
                    </p>
                  </div>

                  {/* Plan Features */}
                  <ul className="mt-5 space-y-2.5">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className={`flex items-start gap-2.5 text-xs leading-relaxed ${
                          isHighlighted ? 'text-slate-200' : 'text-slate-700'
                        }`}
                      >
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isHighlighted ? 'text-[#36C8FF]' : 'text-[#1769FF]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPlan(plan, billingCycle)}
                  className={`mt-8 inline-flex min-h-[44px] w-full items-center justify-center rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                    isHighlighted
                      ? 'bg-[#1769FF] text-white hover:bg-[#0F56DB]'
                      : 'bg-[#101B32] text-white hover:bg-[#172440]'
                  }`}
                >
                  {plan.ctaLabel}
                </button>
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-xs leading-relaxed text-slate-500">
          {PRICING_CONFIG.disclaimerNote}
        </p>
      </div>
    </section>
  );
}
