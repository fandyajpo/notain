import { ArrowRight } from 'lucide-react';
import { FREE_PLAN_LIMITS } from '../../../core/billing/plans';
import {
  PLAN_COMING_SOON_LABEL,
  PLAN_PRICES,
  PLAN_TAGLINES,
  PLAN_TIER_IDS,
  isPlanComingSoon,
} from '../../../core/billing/plan-benefits';
import { MARKETING_BOX, MARKETING_SECTION } from '../../../lib/ui/classes';
import { SectionHead } from './section-head';

const TIER_NAMES = { free: 'Free', pro: 'Pro', business: 'Business' } as const;

/**
 * `#harga-preview`: the three plans as a price list, the way a shop posts them.
 *
 * Prices, taglines and the coming-soon flag come from
 * `core/billing/plan-benefits`, the same source `/pricing` renders from, so the
 * two surfaces cannot disagree. Three cards were three screens of the same
 * information; three ruled lines say it in one and leave the comparing to the
 * page that actually sells the plan.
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
              Lihat semua paket
              <ArrowRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          }
        />

        <ul className="mt-7 border-t border-border">
          {PLAN_TIER_IDS.map((tier) => {
            const price = PLAN_PRICES[tier];
            return (
              <li key={tier} className="border-b border-border py-3">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-sm font-medium">{TIER_NAMES[tier]}</span>
                  {/* The Pro price is the one marked, the way a shop marks the
                      price it wants read first. */}
                  <span className="till-figure shrink-0 text-sm">
                    <span className={tier === 'pro' ? 'mkt-marker' : undefined}>
                      {price.amount}
                    </span>
                    <span className="ml-1 text-xs font-normal text-muted">{price.period}</span>
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-muted">
                  {isPlanComingSoon(tier) ? PLAN_COMING_SOON_LABEL : PLAN_TAGLINES[tier]}
                </p>
              </li>
            );
          })}
        </ul>

        <p className="mt-3 text-xs leading-relaxed text-muted">
          Pembayaran Pro diproses lewat DOKU dan paket aktif otomatis setelah pembayaran
          terkonfirmasi.
        </p>
      </div>
    </section>
  );
}
