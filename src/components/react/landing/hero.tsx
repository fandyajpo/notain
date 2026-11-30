import { motion, MotionConfig } from 'motion/react';
import { useMemo, useState } from 'react';
import { ArrowRight, CheckCheck, FileText, MessageCircle } from 'lucide-react';
import { calculateTotals } from '../../../core/invoice/calculator';
import { createSampleInvoice } from '../../../core/invoice/sample';
import { formatRupiah } from '../../../core/shared/money';
import { BUILTIN_TEMPLATES } from '../../../core/template/builtins';
import { resolveTemplate } from '../../../core/template/resolve';
import { EASE, SplitWords } from './reveal';
import { MagneticButton, TiltCard } from './interactive';

/** One tab per built-in template, so the landing can never disagree with the picker. */
const TEMPLATES = BUILTIN_TEMPLATES.map((template) => ({
  id: template.id,
  label: template.name,
}));

/** The objects the nota becomes. */
const CHIPS = [
  { label: 'PDF A4', icon: FileText },
  { label: 'WhatsApp', icon: MessageCircle },
  { label: 'Lunas', icon: CheckCheck },
] as const;

function initials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

/**
 * A small, complete nota preview. The sample stays in one piece at every width;
 * the interactive template tabs change its printed accent.
 */
function PreviewStage() {
  const [templateId, setTemplateId] = useState(BUILTIN_TEMPLATES[0]?.id ?? '');
  const sample = useMemo(() => createSampleInvoice(new Date(Date.UTC(2026, 9, 8))), []);
  const template = resolveTemplate(templateId);
  const totals = useMemo(
    () =>
      calculateTotals({
        items: sample.draft.items,
        discount: sample.draft.discount,
        tax: sample.draft.tax,
      }),
    [sample],
  );
  const issuer = sample.business.businessName || sample.business.name;

  return (
    <div className="relative mx-auto w-full max-w-[19rem]">
      <div
        role="tablist"
        aria-label="Pilih tampilan nota"
        className="flex items-center gap-1 border-b border-ink/15"
      >
        {TEMPLATES.map((item) => {
          const active = item.id === templateId;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTemplateId(item.id)}
              className={`relative px-2.5 py-3 text-sm font-medium transition-colors focus-ring ${
                active ? 'text-ink' : 'text-muted hover:text-ink'
              }`}
            >
              {item.label}
              {active && (
                <motion.span
                  layoutId="hero-template-tab"
                  className="absolute inset-x-2 -bottom-px h-0.5 bg-mkt-field"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="animate-receipt-print mt-4">
        <TiltCard max={3}>
          <div className="rounded-[1.125rem] border border-rule bg-white p-5">
            <div className="flex items-start justify-between gap-3 border-b border-rule pb-3.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <span
                  className="flex size-8 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold"
                  style={{ backgroundColor: template.theme.accentSoft, color: template.theme.accent }}
                >
                  {initials(issuer)}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{issuer}</p>
                  <p className="till-figure mt-0.5 text-[11px] text-muted">
                    {sample.draft.invoiceNumber}
                  </p>
                </div>
              </div>

              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-pill bg-accent-soft px-2.5 py-1 text-[10px] font-semibold text-accent">
                <CheckCheck size={12} aria-hidden="true" />
                Lunas
              </span>
            </div>

            <div className="mt-4">
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                Rincian
              </p>
              <ul className="space-y-2 text-xs">
                {sample.draft.items.map((item) => (
                  <li key={item.id} className="flex items-baseline justify-between gap-3">
                    <span className="min-w-0 truncate">
                      {item.name}
                      <span className="text-muted"> ×{item.quantity}</span>
                    </span>
                    <span className="till-figure shrink-0">
                      {formatRupiah(item.unitPrice * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 flex items-baseline justify-between border-t border-rule pt-3">
              <span className="text-xs font-medium text-muted">Total</span>
              <span
                className="till-figure text-base font-semibold"
                style={{ color: template.theme.accent }}
              >
                {formatRupiah(totals.grandTotal)}
              </span>
            </div>

            <div className="mt-3 border-t border-rule pt-3">
              <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-muted">
                Pelanggan
              </p>
              <p className="mt-1 text-xs font-medium">{sample.draft.customerName}</p>
              <p className="till-figure mt-0.5 text-[11px] text-muted">
                {sample.draft.customerPhone}
              </p>
            </div>
          </div>
        </TiltCard>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-end gap-2">
        {CHIPS.map((chip, index) => (
          <motion.span
            key={chip.label}
            initial={false}
            animate={{ y: [0, -3, 0] }}
            transition={{
              duration: 3.2 + index * 0.45,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: index * 0.3,
            }}
            className="inline-flex items-center gap-1.5 rounded-pill border border-mkt-field/15 bg-white/80 px-2.5 py-1.5 text-[11px] font-medium text-ink"
          >
            <chip.icon size={12} aria-hidden="true" className="text-mkt-field" />
            {chip.label}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

type Props = {
  ctaHref: string;
  ctaLabel: string;
};

/** The first screen pairs a direct offer with the nota it produces. */
export function Hero({ ctaHref, ctaLabel }: Props) {
  return (
    <MotionConfig reducedMotion="user">
      <section className="relative bg-mkt-wash text-ink">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 pb-10 pt-9 sm:px-8 sm:pb-12 sm:pt-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-12 lg:py-12">
          <div className="min-w-0">
            <h1 className="text-balance text-[clamp(2.6rem,5.4vw,4.1rem)] font-bold leading-[0.98] tracking-[-0.04em]">
              <SplitWords text="Nota rapi." className="block" delay={0.05} immediate />
              <SplitWords text="Urusan beres." className="block" delay={0.18} immediate />
            </h1>

            <motion.p
              initial={false}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3, ease: EASE }}
              className="mt-4 max-w-md text-base leading-relaxed text-ink/80"
            >
              Hitung otomatis. Simpan PDF. Lampirkan lewat WhatsApp.
            </motion.p>

            <motion.div
              initial={false}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4, ease: EASE }}
              className="mt-6 flex flex-wrap items-center gap-3"
            >
              <MagneticButton
                href={ctaHref}
                className="button-interaction group inline-flex h-11 items-center gap-2 rounded-control bg-mkt-field px-5 text-sm font-semibold text-white shadow-button transition-colors hover:bg-mkt-field/90 focus-ring"
              >
                {ctaLabel}
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </MagneticButton>

              <a
                href="#contoh"
                className="inline-flex h-11 items-center px-2 text-sm font-semibold text-ink underline decoration-mkt-field/40 underline-offset-4 hover:text-mkt-field focus-ring"
              >
                Lihat contoh
              </a>
            </motion.div>
          </div>

          <div
            id="contoh"
            className="relative isolate mx-auto w-full max-w-[23rem] scroll-mt-24"
          >
            <div aria-hidden="true" className="hero-aurora" />
            <div className="relative z-10">
              <p className="mb-2.5 text-center text-xs font-medium text-ink/75">
                Contoh nota, data simulasi
              </p>
              <PreviewStage />
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
