import { MARKETING_BOX, MARKETING_SECTION } from '../../../lib/ui/classes';
import { SectionHead } from './section-head';

/**
 * The four occasions a nota is actually needed. Each one names the part of the
 * app that answers it, so "when do I use this" has an answer and not a slogan.
 */
const MOMENTS = [
  {
    when: 'Pelanggan selesai memesan',
    body: 'Catat barangnya, hitung total, lalu kirim notanya sebelum pelanggan pergi.',
    uses: 'Hitung dan kirim',
  },
  {
    when: 'Pesanan dikirim kurir',
    body: 'Lampirkan PDF ke WhatsApp. Nama, nomor, dan totalnya sudah ada di pesan.',
    uses: 'PDF dan WhatsApp',
  },
  {
    when: 'Tagihan belum dibayar',
    body: 'Buka nota lamanya, kirim ulang, lalu tandai lunas saat uangnya masuk.',
    uses: 'Status lunas',
  },
  {
    when: 'Akhir bulan',
    body: 'Lihat nota bulan ini, cari yang belum lunas, lalu ekspor rekapnya.',
    uses: 'Riwayat dan ekspor',
  },
] as const;

/** `#kapan`: the moments, ruled like a form instead of four floating cards. */
export function Moments() {
  return (
    <section id="kapan" className={MARKETING_SECTION}>
      <div className={MARKETING_BOX}>
        <SectionHead
          title="Kapan kamu butuh Notain?"
          description="Empat momen yang paling sering terjadi di usaha kecil. Semuanya selesai di satu akun."
        />

        <div className="mt-7 grid gap-px bg-border sm:grid-cols-2">
          {MOMENTS.map((moment) => (
            <article
              key={moment.when}
              className="bg-white p-5 transition-colors hover:bg-mkt-wash"
            >
              <h3 className="text-base font-semibold">{moment.when}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{moment.body}</p>
              <p className="mt-3 text-xs font-medium text-mkt-field">{moment.uses}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
