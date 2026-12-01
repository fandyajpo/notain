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
  free: { href: '/register', label: 'Buat akun gratis' },
  pro: { href: '/checkout?plan=pro', label: 'Pilih Pro' },
  business: null,
};

/**
 * `#harga-preview`: three open plan columns with their price, benefits, and action.
 *
 * Prices, taglines, benefits and the coming-soon flag come from
 * `core/billing/plan-benefits`, the same source `/pricing` renders from, so the
 * two surfaces cannot disagree.
 */
export function PricingPreview() {
  return (
    <section id="harga-preview" className={MARKETING_SECTION}>
      <div className={MARKETING_BOX}>
        <SectionHead
          title="Mulai gratis. Upgrade kalau perlu."
          description={`Fitur dasar gratis selamanya: ${FREE_PLAN_LIMITS.invoicesPerMonth} nota per bulan.`}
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

        <div className="mt-6 grid divide-y divide-border border-y border-border lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {PLAN_TIER_IDS.map((tier) => {
            const price = PLAN_PRICES[tier];
            const comingSoon = isPlanComingSoon(tier);
            const cta = TIER_CTA[tier];
            const primary = tier === 'pro';

            return (
              <article
                key={tier}
                className="flex flex-col py-4 lg:px-6 lg:first:pl-0 lg:last:pr-0"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className={`text-sm font-semibold ${primary ? 'text-mkt-field' : ''}`}>
                    {TIER_NAMES[tier]}
                  </span>
                  {!comingSoon && (
                    <span className="till-figure flex shrink-0 flex-wrap items-baseline gap-x-2 gap-y-1 text-lg font-semibold">
                      <span>{price.amount}</span>
                      <span className="font-sans text-sm font-normal text-muted">
                        {price.period}
                      </span>
                    </span>
                  )}
                </div>

                <p className="mt-2 text-sm text-muted">{PLAN_TAGLINES[tier]}</p>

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

                <div className="mt-4">
                  {comingSoon || !cta ? (
                    <p className="text-sm text-muted">{PLAN_COMING_SOON_LABEL}</p>
                  ) : (
                    <a
                      href={cta.href}
                      className={`button-interaction inline-flex h-11 w-full items-center justify-center rounded-control px-4 text-sm font-medium shadow-button transition-colors focus-ring ${
                        primary
                          ? 'bg-mkt-field text-white hover:bg-mkt-field/90'
                          : 'border border-border bg-card hover:border-ink/20'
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

        <p className="mt-4 text-sm leading-relaxed text-muted">
          Langganan Pro dibayar melalui DOKU dan aktif setelah pembayaran terkonfirmasi.
        </p>
      </div>
    </section>
  );
}
