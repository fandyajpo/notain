import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { MARKETING_BOX, MARKETING_SECTION } from '../../../lib/ui/classes';
import { EASE } from './reveal';
import { SectionHead } from './section-head';

/** The old way, crossed out one row at a time as the section comes in. */
const WITHOUT = [
  'Total dihitung di kalkulator',
  'Nama pelanggan dicari di chat',
  'PDF dibuat di aplikasi lain',
  'Status bayar diingat sendiri',
  'Rekap disusun dari buku',
] as const;

/** The same five, in Notain: one line each, ticked. */
const WITH = [
  'Total dihitung dari nota',
  'Pelanggan tinggal dipilih',
  'PDF A4 dari dialog cetak',
  'Lunas ditandai di nota',
  'Riwayat bisa diekspor',
] as const;

/**
 * `#kenapa`: one rule, two columns, and one movement — every old row is struck
 * through in order while the new rows tick in beside it. The words are three to
 * five each, because the movement says the rest.
 */
export function Why() {
  return (
    <section id="kenapa" className={MARKETING_SECTION}>
      <div className={MARKETING_BOX}>
        <SectionHead
          title="Kenapa pakai Notain?"
          description="Nota salah nama atau salah total bikin pelanggan bertanya ulang."
        />

        <div className="mt-7 grid gap-8 sm:grid-cols-2 sm:gap-12">
          <div className="border-t border-border pt-4">
            <p className="text-sm font-semibold text-muted">Cara lama</p>
            <ul className="mt-3 space-y-3">
              {WITHOUT.map((item, index) => (
                <li key={item} className="relative text-sm leading-relaxed text-muted">
                  {item}
                  <motion.span
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 0.4, delay: 0.2 + index * 0.12, ease: EASE }}
                    className="absolute inset-x-0 top-1/2 h-px origin-left bg-ink/40"
                  />
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t-2 border-mkt-field pt-4">
            <p className="text-sm font-semibold text-mkt-field">Dengan Notain</p>
            <ul className="mt-3 space-y-3">
              {WITH.map((item, index) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -6 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.35, delay: 0.45 + index * 0.1, ease: EASE }}
                  className="flex gap-2.5 text-sm leading-relaxed"
                >
                  <Check
                    size={16}
                    strokeWidth={2.5}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-mkt-field"
                  />
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
