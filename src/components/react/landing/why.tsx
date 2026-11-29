import { Check, Minus } from 'lucide-react';
import { MARKETING_BOX, MARKETING_SECTION } from '../../../lib/ui/classes';
import { SectionHead } from './section-head';

/**
 * The same five jobs, done twice: once the way most small shops do them today,
 * once in Notain. A comparison rather than three feature cards, because the
 * question a visitor is actually asking is "what changes for me".
 */
const WITHOUT = [
  'Total dihitung di kalkulator, lalu ditulis ulang untuk pelanggan.',
  'Nama dan nomor pelanggan dicari lagi di riwayat chat.',
  'PDF dibuat di aplikasi lain, lalu diunggah manual ke WhatsApp.',
  'Status bayar diingat sendiri, atau dicatat di buku.',
  'Rekap akhir bulan disusun ulang dari catatan yang tercecer.',
] as const;

const WITH = [
  'Total dihitung dari baris nota, termasuk diskon dan pajak.',
  'Pelanggan tersimpan: tinggal dipilih, nomornya sudah ada.',
  'PDF A4 dari dialog cetak browser, tanpa aplikasi tambahan.',
  'Tandai lunas atau batal di notanya, kapan pun.',
  'Riwayat nota bisa diekspor ke Excel atau CSV.',
] as const;

/**
 * `#kenapa`: why this exists, as the before-and-after the reader lives in.
 *
 * Two columns on a top rule, with no cell padding of their own: the rows start
 * at the same left edge as the heading above them, so the comparison reads as
 * one document instead of as two cards indented inside it.
 */
export function Why() {
  return (
    <section id="kenapa" className={MARKETING_SECTION}>
      <div className={MARKETING_BOX}>
        <SectionHead
          title="Kenapa pakai Notain?"
          description="Karena nota yang salah nama atau salah total bukan cuma memalukan: pelanggan menanyakan ulang, dan kamu harus mencari jawabannya di chat."
        />

        <div className="mt-7 grid gap-8 sm:grid-cols-2 sm:gap-12">
          <div className="border-t border-border pt-4">
            <p className="text-sm font-semibold text-muted">Cara lama</p>
            <ul className="mt-3 space-y-3">
              {WITHOUT.map((item) => (
                <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                  <Minus size={16} aria-hidden="true" className="mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t-2 border-mkt-field pt-4">
            <p className="text-sm font-semibold text-mkt-field">Dengan Notain</p>
            <ul className="mt-3 space-y-3">
              {WITH.map((item) => (
                <li key={item} className="flex gap-2.5 text-sm leading-relaxed">
                  <Check
                    size={16}
                    strokeWidth={2.5}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-mkt-field"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
