import { motion, MotionConfig } from 'motion/react';
import { useMemo, useState } from 'react';
import { ArrowRight, Check, CheckCheck, FileText, MessageCircle } from 'lucide-react';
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

const PROOF = ['Gratis', 'Tanpa install', 'Ada di akunmu'] as const;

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
 * The nota in the hero: a ticket, not the whole document.
 *
 * The full sheet is two screens tall next to the pitch, and a frame around it
 * always ends up cutting a row. The hero shows the part a buyer recognises —
 * who, what, how much, paid — and the demo below is where the whole document
 * and its calculator live. The template tabs change its ink, which is what a
 * template actually changes.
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
    <div className="relative mx-auto w-full max-w-[22rem]">
      <div
        role="tablist"
        aria-label="Pilih tampilan nota"
        className="flex items-center gap-1 border-b border-white/25"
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
                active ? 'text-white' : 'text-white/80 hover:text-white'
              }`}
            >
              {item.label}
              {active && (
                <motion.span
                  layoutId="hero-template-tab"
                  className="absolute inset-x-2 -bottom-px h-0.5 bg-mkt-signal"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* A CSS animation, not a motion component: it starts on the first paint,
          so the ticket is on the page even before the island hydrates. */}
      <div className="animate-receipt-print mt-5">
        <TiltCard max={4}>
          <div className="receipt-sheet rounded-[1rem] px-5 py-4 shadow-[0_28px_64px_-28px_rgba(6,15,60,0.7)]">
            <div className="flex items-start justify-between gap-3 border-b border-rule pb-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <span
                  className="flex size-9 shrink-0 items-center justify-center rounded-control text-xs font-semibold"
                  style={{ backgroundColor: template.theme.accentSoft, color: template.theme.accent }}
                >
                  {initials(issuer)}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{issuer}</p>
                  <p className="till-figure text-xs text-muted">{sample.draft.invoiceNumber}</p>
                </div>
              </div>

              {/* The stamp lands when the ticket does. */}
              <motion.span
                initial={{ opacity: 0, scale: 1.4, rotate: -14 }}
                whileInView={{ opacity: 1, scale: 1, rotate: -8 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ type: 'spring', stiffness: 320, damping: 18, delay: 0.45 }}
                className="receipt-stamp shrink-0 bg-mkt-signal text-ink"
              >
                Lunas
              </motion.span>
            </div>

            <ul className="mt-3 space-y-1.5 text-sm">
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

            <div className="mt-3 flex items-baseline justify-between border-t border-rule pt-2">
              <span className="text-sm font-medium">Total</span>
              <span
                className="till-figure text-lg font-semibold"
                style={{ color: template.theme.accent }}
              >
                {formatRupiah(totals.total)}
              </span>
            </div>

            <p className="till-figure mt-2 truncate text-xs text-muted">
              {sample.draft.customerName} · {sample.draft.customerPhone}
            </p>
          </div>
        </TiltCard>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-end gap-2">
        {CHIPS.map((chip, index) => (
          <motion.span
            key={chip.label}
            initial={false}
            animate={{ y: [0, -4, 0] }}
            transition={{
              duration: 3 + index * 0.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: index * 0.35,
            }}
            className="inline-flex items-center gap-1.5 rounded-pill border border-white/30 px-2.5 py-1.5 text-xs text-white"
          >
            <chip.icon size={12} aria-hidden="true" className="text-mkt-signal" />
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

/**
 * The first screen: the pitch and the brand on the left, the nota on the right,
 * both standing on the page's one blue field.
 */
export function Hero({ ctaHref, ctaLabel }: Props) {
  return (
    <MotionConfig reducedMotion="user">
      <section className="relative bg-mkt-field mkt-grid text-white">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 pb-10 pt-10 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:items-center lg:gap-16 lg:pb-12 lg:pt-14">
          <div>
            <h1 className="text-balance text-[clamp(2.1rem,5.4vw,3.4rem)] font-bold leading-[1.02] tracking-[-0.04em]">
              <SplitWords text="Bikin nota, hitung auto," className="block" delay={0.05} immediate />
              <SplitWords text="langsung kirim." className="block" delay={0.2} immediate />
            </h1>

            <motion.p
              initial={false}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4, ease: EASE }}
              className="mt-4 max-w-md text-[0.975rem] leading-relaxed text-white/90"
            >
              Nota, total, PDF, WhatsApp. Semua beres dari HP, tanpa install.
            </motion.p>

            <motion.div
              initial={false}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5, ease: EASE }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <MagneticButton
                href={ctaHref}
                className="group inline-flex h-12 items-center gap-2 rounded-control bg-mkt-signal px-5 text-sm font-semibold text-ink transition-colors hover:bg-mkt-signal/90 focus-ring"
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
                className="inline-flex h-12 items-center rounded-control border border-white/35 px-4 text-sm font-medium text-white transition-colors hover:border-white/70 focus-ring"
              >
                Intip contohnya
              </a>
            </motion.div>

            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-xs text-white/80">
              {PROOF.map((fact) => (
                <li key={fact} className="flex items-center gap-1.5">
                  <Check size={13} aria-hidden="true" className="shrink-0 text-mkt-signal" />
                  {fact}
                </li>
              ))}
            </ul>
          </div>

          <div id="contoh" className="scroll-mt-24">
            <PreviewStage />
          </div>
        </div>

        {/* The tear line of the roll: the field ends where a receipt does. */}
        <div aria-hidden="true" className="mx-auto w-full max-w-6xl px-5 pb-5 sm:px-8">
          <div className="h-0 border-t-2 border-dashed border-white/25" />
        </div>
      </section>
    </MotionConfig>
  );
}
