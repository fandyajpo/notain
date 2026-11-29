import { motion, MotionConfig } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { MagneticButton } from './interactive';
import { SplitWords } from './reveal';

/**
 * The page's last word, back on the field it opened with: the headline, one
 * action, and one quieter way to the price list.
 *
 * The stamp lands when the band is in view — the only movement down here, and
 * the same one the hero makes, so the page closes the way it opened.
 */
export function FinaleCta() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="relative overflow-hidden bg-mkt-field mkt-grid text-white">
        <motion.span
          aria-hidden="true"
          initial={{ opacity: 0, scale: 1.6, rotate: -16 }}
          whileInView={{ opacity: 0.9, scale: 1, rotate: -8 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ type: 'spring', stiffness: 300, damping: 18, delay: 0.25 }}
          className="receipt-stamp pointer-events-none absolute right-6 top-6 hidden bg-mkt-signal text-ink lg:block"
        >
          Gratis
        </motion.span>

        <div className="mx-auto flex w-full max-w-6xl flex-col gap-7 px-5 py-12 sm:flex-row sm:items-end sm:justify-between sm:px-8 sm:py-16">
          <div className="max-w-lg">
            <h2 className="text-[clamp(1.7rem,3.6vw,2.5rem)] font-bold leading-[1.04] tracking-[-0.04em]">
              <SplitWords text="Buat nota pertamamu." />
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/90">
              Akunmu menyimpan pelanggan, katalog, nota, dan status pembayaran.
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-white/80">
              {['Gratis selamanya', 'Tanpa kartu kredit', 'PDF A4 siap cetak'].map((fact) => (
                <li key={fact} className="flex items-center gap-1.5">
                  <Check size={13} aria-hidden="true" className="shrink-0 text-mkt-signal" />
                  {fact}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <MagneticButton
              href="/register"
              className="group inline-flex h-12 shrink-0 items-center gap-2 rounded-control bg-mkt-signal px-5 text-sm font-semibold text-ink transition-colors hover:bg-mkt-signal/90 focus-ring"
            >
              Buat nota gratis
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </MagneticButton>

            <a
              href="/pricing"
              className="inline-flex h-12 items-center rounded-control border border-white/35 px-4 text-sm font-medium text-white transition-colors hover:border-white/70 focus-ring"
            >
              Lihat harga
            </a>
          </div>
        </div>

        <div aria-hidden="true" className="mx-auto w-full max-w-6xl px-5 pb-5 sm:px-8">
          <div className="h-0 border-t-2 border-dashed border-white/25" />
        </div>
      </section>
    </MotionConfig>
  );
}
