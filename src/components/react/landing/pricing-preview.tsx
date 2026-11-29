import { ArrowRight, Check } from 'lucide-react';
import { FREE_PLAN_LIMITS } from '../../../core/billing/plans';
import {
  PLAN_BENEFITS,
  PLAN_COMING_SOON_LABEL,
  PLAN_PRICES,
  PLAN_TAGLINES,
  PLAN_TIER_IDS,
  isPlanComingSoon,
  type PlanTier,
} from '../../../core/billing/plan-benefits';
import { MARKETING_BOX, MARKETING_SECTION } from '../../../lib/ui/classes';
import { SectionHead } from './section-head';

const TIER_NAMES = { free: 'Free', pro: 'Pro', business: 'Business' } as const;

/** Where each plan's button leads. Business has none: it cannot be bought yet. */
const TIER_CTA: Record<PlanTier, { href: string; label: string } | null> = {
  free: { href: '/register', label: 'Buat nota gratis' },
  pro: { href: '/checkout?plan=pro', label: 'Berlangganan Pro' },
  business: null,
};

/**
 * `#harga-preview`: the three plans as three short cards — what it costs, three
 * things it includes, and one button.
 *
 * Prices, taglines, benefits and the coming-soon flag come from
 * `core/billing/plan-benefits`, the same source `/pricing` renders from, so the
 * two surfaces cannot disagree. A ruled price list said the price in one line and
 * nothing else: no benefits, no button, and two thirds of every row empty.
 */
export function PricingPreview() {
  return (
    <section id="harga-preview" className={MARKETING_SECTION}>
      <div className={MARKETING_BOX}>
        <SectionHead
          title="Mulai gratis. Bayar kalau butuh lebih."
          description={`Fitur dasar gratis selamanya, termasuk ${FREE_PLAN_LIMITS.invoicesPerMonth} nota baru per bulan. Tanpa kartu kredit.`}
          action={
            <a
              href="/pricing"
              className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-mkt-field focus-ring"
            >
              Bandingkan semua paket
              <ArrowRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          }
        />

        <div className="mt-7 grid gap-4 sm:grid-cols-3">
          {PLAN_TIER_IDS.map((tier) => {
            const price = PLAN_PRICES[tier];
            const comingSoon = isPlanComingSoon(tier);
            const cta = TIER_CTA[tier];
            const primary = tier === 'pro';

            return (
              <article
                key={tier}
                className={`flex flex-col rounded-card border p-5 ${
                  primary ? 'border-mkt-field' : 'border-border'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-semibold">
                    {/* The recommended plan is marked the way a shop marks the
                        price it wants read first. */}
                    <span className={primary ? 'mkt-marker px-1' : undefined}>
                      {TIER_NAMES[tier]}
                    </span>
                  </span>
                  <span className="till-figure shrink-0 text-sm">
                    {price.amount}
                    <span className="ml-1 text-xs font-normal text-muted">{price.period}</span>
                  </span>
                </div>

                <p className="mt-1 text-xs text-muted">
                  {comingSoon ? PLAN_COMING_SOON_LABEL : PLAN_TAGLINES[tier]}
                </p>

                <ul className="mt-4 flex-1 space-y-2">
                  {PLAN_BENEFITS[tier].slice(0, 3).map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2 text-sm leading-relaxed">
                      <Check
                        size={14}
                        strokeWidth={2.5}
                        aria-hidden="true"
                        className="mt-1 shrink-0 text-mkt-field"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5">
                  {comingSoon || !cta ? (
                    <p className="text-xs text-muted">{PLAN_COMING_SOON_LABEL}</p>
                  ) : (
                    <a
                      href={cta.href}
                      className={`inline-flex h-11 w-full items-center justify-center rounded-control px-4 text-sm font-medium transition-colors focus-ring ${
                        primary
                          ? 'bg-mkt-field text-white hover:bg-mkt-field/90'
                          : 'border border-border hover:border-ink/30'
                      }`}
                    >
                      {cta.label}
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-4 text-xs leading-relaxed text-muted">
          Pembayaran Pro diproses lewat DOKU dan paket aktif otomatis setelah pembayaran
          terkonfirmasi.
        </p>
      </div>
    </section>
  );
}
