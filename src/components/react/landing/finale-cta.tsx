import { MotionConfig } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { MagneticButton } from './interactive';
import { SplitWords } from './reveal';

/**
 * The page's last word: one clear action and a quieter way to compare prices.
 */
type Props = {
  landing?: boolean;
};

export function FinaleCta({ landing = false }: Props) {
  const facts = landing ? ['Gratis', 'PDF A4'] : ['Gratis', 'No kartu kredit', 'PDF A4'];
  const texture = landing ? '' : 'mkt-grid';

  return (
    <MotionConfig reducedMotion="user">
      <section
        className={`relative overflow-hidden rounded-t-[2rem] bg-mkt-field ${texture} text-white sm:rounded-t-[2.5rem]`}
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-7 px-5 py-12 sm:flex-row sm:items-end sm:justify-between sm:px-8 sm:py-16">
          <div className="max-w-lg">
            <h2 className="text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.04] tracking-[-0.03em]">
              <SplitWords text={landing ? 'Mulai dari satu nota.' : 'Gas bikin nota pertama.'} />
            </h2>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-mkt-signal">
              {facts.map((fact) => (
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
              className="button-interaction group inline-flex h-11 shrink-0 items-center gap-2 rounded-control bg-white px-5 text-sm font-semibold text-mkt-field shadow-button transition-colors hover:bg-white/90 focus-ring-on-field"
            >
              {landing ? 'Buat nota gratis' : 'Gas sekarang'}
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </MagneticButton>

            <a
              href="/pricing"
              className="button-interaction inline-flex h-11 items-center rounded-control border border-white/35 px-5 text-sm font-medium text-white transition-colors hover:border-white/70 hover:bg-white/10 focus-ring-on-field"
            >
              {landing ? 'Lihat harga' : 'Cek harga'}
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
