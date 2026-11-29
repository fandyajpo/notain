import { motion } from 'motion/react';
import { CalendarDays, CircleDollarSign, FileText, Phone } from 'lucide-react';
import { MARKETING_BOX, MARKETING_SECTION } from '../../../lib/ui/classes';
import { SectionHead } from './section-head';

/** Four objects, one per occasion: a phone, a file, a bill, a month. */
const MOMENTS = [
  {
    icon: Phone,
    when: 'Pelanggan selesai pesan',
    body: 'Kirim nota sebelum mereka pergi.',
    uses: 'Hitung dan kirim',
  },
  {
    icon: FileText,
    when: 'Pesanan dikirim kurir',
    body: 'PDF langsung terlampir.',
    uses: 'PDF dan WhatsApp',
  },
  {
    icon: CircleDollarSign,
    when: 'Tagihan belum dibayar',
    body: 'Kirim ulang, lalu tandai lunas.',
    uses: 'Status lunas',
  },
  {
    icon: CalendarDays,
    when: 'Akhir bulan',
    body: 'Ekspor rekap ke Excel.',
    uses: 'Riwayat dan ekspor',
  },
] as const;

/**
 * `#kapan`: four objects on four rules — an icon tile, a moment, one line.
 * The icon lifts and tilts on hover, so the section moves under the hand.
 */
export function Moments() {
  return (
    <section id="kapan" className={MARKETING_SECTION}>
      <div className={MARKETING_BOX}>
        <SectionHead
          title="Kapan kamu butuh Notain?"
          description="Empat momen, semuanya selesai di satu akun."
        />

        <div className="mt-7 grid gap-x-12 sm:grid-cols-2">
          {MOMENTS.map((moment) => (
            <article
              key={moment.when}
              className="group border-t border-border py-5 transition-colors hover:bg-mkt-wash"
            >
              <motion.span
                aria-hidden="true"
                whileHover={{ y: -3, rotate: -6 }}
                transition={{ type: 'spring', stiffness: 380, damping: 20 }}
                className="flex size-10 items-center justify-center rounded-item border border-border bg-white text-mkt-field group-hover:border-mkt-field"
              >
                <moment.icon size={18} />
              </motion.span>
              <h3 className="mt-3 text-base font-semibold">{moment.when}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{moment.body}</p>
              <p className="mt-2 text-xs font-medium text-mkt-field">{moment.uses}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
