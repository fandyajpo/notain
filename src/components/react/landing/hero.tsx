import { motion, MotionConfig } from 'motion/react';
import { useMemo, useState } from 'react';
import { ArrowRight, CheckCheck, FileText, MessageCircle } from 'lucide-react';
import { calculateTotals } from '../../../core/invoice/calculator';
import { createSampleInvoice } from '../../../core/invoice/sample';
import { formatRupiah } from '../../../core/shared/money';
import { BUILTIN_TEMPLATES } from '../../../core/template/builtins';
import { resolveTemplate } from '../../../core/template/resolve';
import { SplitWords } from './reveal';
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
              className={`relative px-2.5 py-3 text-sm font-medium transition-colors focus-ring-on-field ${
                active ? 'text-white' : 'text-mkt-signal hover:text-white'
              }`}
            >
              {item.label}
              {active && (
                <motion.span
                  layoutId="hero-template-tab"
                  className="absolute inset-x-2 -bottom-px h-0.5 bg-white"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-4">
        <TiltCard max={3}>
          <div className="rounded-card border border-rule bg-white p-5 text-ink">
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
                  <p className="till-figure mt-0.5 text-xs text-muted">
                    {sample.draft.invoiceNumber}
                  </p>
                </div>
              </div>

              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-pill bg-mkt-signal/50 px-2.5 py-1 text-xs font-semibold text-mkt-field">
                <CheckCheck size={12} aria-hidden="true" />
                Lunas
              </span>
            </div>

            <div className="mt-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                Rincian
              </p>
              <ul className="space-y-2 text-sm">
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
              <span className="text-sm font-medium text-muted">Total</span>
              <span
                className="till-figure text-lg font-semibold"
                style={{ color: template.theme.accent }}
              >
                {formatRupiah(totals.grandTotal)}
              </span>
            </div>

            <div className="mt-3 border-t border-rule pt-3">
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-muted">
                Pelanggan
              </p>
              <p className="mt-1 text-sm font-medium">{sample.draft.customerName}</p>
              <p className="till-figure mt-0.5 text-xs text-muted">
                {sample.draft.customerPhone}
              </p>
            </div>
          </div>
        </TiltCard>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
        {CHIPS.map((chip) => (
          <span
            key={chip.label}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-mkt-signal"
          >
            <chip.icon size={13} aria-hidden="true" className="text-mkt-signal" />
            {chip.label}
          </span>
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
      <section className="relative bg-mkt-field text-white">
        <div className="mx-auto grid w-full max-w-6xl gap-7 px-5 py-9 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(18rem,0.9fr)] lg:items-start lg:gap-12 xl:grid-cols-[minmax(22rem,1.4fr)_minmax(18rem,1fr)_minmax(13rem,0.65fr)] xl:gap-8">
          <div className="min-w-0">
            <h1 className="text-balance text-[clamp(2.8rem,5vw,4.25rem)] font-medium leading-[0.94] tracking-[-0.04em]">
              <SplitWords text="Nota rapi." className="block" delay={0.05} immediate />
              <SplitWords text="Urusan beres." className="block" delay={0.18} immediate />
            </h1>

            <p className="mt-5 max-w-md text-base leading-relaxed text-mkt-signal">
              Susun nota dengan total yang dihitung otomatis. Simpan sebagai PDF, lalu lampirkan sendiri saat mengirim lewat WhatsApp.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <MagneticButton
                href={ctaHref}
                className="button-interaction group inline-flex h-11 items-center gap-2 rounded-control bg-white px-5 text-sm font-semibold text-mkt-field shadow-button transition-colors hover:bg-white/90 focus-ring-on-field"
              >
                {ctaLabel}
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="text-mkt-field transition-transform duration-300 group-hover:translate-x-1"
                />
              </MagneticButton>

              <a
                href="#contoh"
                className="button-interaction inline-flex h-11 items-center rounded-control border border-white/40 px-4 text-sm font-semibold text-white transition-colors hover:border-white/70 hover:bg-white/10 focus-ring-on-field"
              >
                Lihat contoh
              </a>
            </div>
          </div>

          <div id="contoh" className="mx-auto w-full max-w-[23rem] scroll-mt-24">
            <p className="mb-2.5 text-center text-xs font-medium text-mkt-signal">
              Contoh nota, data simulasi
            </p>
            <PreviewStage />
          </div>

          <aside aria-label="Fitur Notain" className="hidden xl:block">
            <ul className="space-y-7 border-l border-white/25 pl-5">
              <li>
                <p className="text-sm font-semibold">Total otomatis</p>
                <p className="mt-1 text-sm leading-relaxed text-mkt-signal">
                  Diskon dan pajak langsung dihitung.
                </p>
              </li>
              <li>
                <p className="text-sm font-semibold">PDF A4</p>
                <p className="mt-1 text-sm leading-relaxed text-mkt-signal">
                  Simpan nota dari pratinjau.
                </p>
              </li>
              <li>
                <p className="text-sm font-semibold">WhatsApp</p>
                <p className="mt-1 text-sm leading-relaxed text-mkt-signal">
                  Lampirkan PDF, lalu kirim sendiri.
                </p>
              </li>
            </ul>
          </aside>
        </div>
      </section>
    </MotionConfig>
  );
}
