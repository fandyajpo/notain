import { motion, MotionConfig } from 'motion/react';
import { useMemo, useState } from 'react';
import { ArrowRight, Check, CheckCheck, FileText, MessageCircle } from 'lucide-react';
import { InvoicePreview } from '../invoice/invoice-preview';
import { createSampleInvoice } from '../../../core/invoice/sample';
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

/**
 * The nota on the blue field: the whole sheet, never cropped.
 *
 * It used to sit in a fixed frame with a fade at the bottom, and the cut landed
 * on a row of the document — which reads as a broken sheet, not as a preview.
 * The hero now shows one page's worth: letterhead, customer, items, total,
 * payment. The greeting and the note stay in the app, so the sheet is A4-shaped
 * and fits without a frame.
 */
function PreviewStage() {
  const [templateId, setTemplateId] = useState(BUILTIN_TEMPLATES[0]?.id ?? '');
  const sample = useMemo(() => createSampleInvoice(new Date(Date.UTC(2026, 9, 8))), []);

  // One page: the same numbers the sections quote (Rp88.578), without the two
  // paragraphs that would push the sheet past a page.
  const draft = useMemo(
    () => ({
      ...sample.draft,
      sections: { header: '', content: '', footer: sample.draft.sections.footer },
      notes: '',
    }),
    [sample],
  );

  return (
    <div className="relative mx-auto w-full max-w-[22rem]">
      {/* The template switch is a rule with words on it: the sheet below is the
          subject, so the control does not get a pill or a box of its own. */}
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

      <div className="relative mt-5">
        {/* A CSS animation, not a motion component: it starts on the first paint,
            so the sheet is on the page even before the island hydrates. Reduced
            motion collapses it to its end state. */}
        <div className="animate-receipt-print">
          <TiltCard max={3}>
            <div className="receipt-sheet rounded-[1rem] p-2 shadow-[0_28px_64px_-28px_rgba(6,15,60,0.7)]">
              <InvoicePreview
                business={sample.business}
                invoice={draft}
                template={resolveTemplate(templateId)}
                className="shadow-none"
                compact
              />
            </div>
          </TiltCard>
        </div>

        {/* Stamped on the sheet's lower corner, the way a shop stamps a nota —
            it moves with the sheet and never overlaps a line of it. */}
        <motion.span
          aria-hidden="true"
          initial={{ opacity: 0, scale: 1.4, rotate: -14 }}
          whileInView={{ opacity: 1, scale: 1, rotate: -8 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ type: 'spring', stiffness: 320, damping: 18, delay: 0.5 }}
          className="receipt-stamp absolute -bottom-3 right-4 bg-mkt-signal text-ink"
        >
          {sample.business.name}
        </motion.span>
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
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 pb-10 pt-10 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:items-center lg:gap-16 lg:pb-14 lg:pt-16">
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
