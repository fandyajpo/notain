import { MARKETING_H2 } from '../../../lib/ui/classes';

const PROOF_POINTS = [
  { title: 'Total otomatis', detail: 'Diskon dan pajak dihitung saat kamu menyusun nota.' },
  { title: 'PDF A4', detail: 'Simpan nota sebagai PDF ukuran A4 dari pratinjau.' },
  { title: 'WhatsApp', detail: 'Lampirkan PDF sendiri, lalu kirim pesan yang sudah disiapkan.' },
  { title: 'Status nota', detail: 'Catat status Terkirim, Lunas, atau Batal sesuai transaksi.' },
] as const;

/** Product details, laid out as open columns rather than moving cards. */
export function ProductProof() {
  return (
    <section
      id="hasil"
      aria-labelledby="hasil-title"
      className="scroll-mt-20 border-t border-border bg-background py-10 sm:py-16"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <h2 id="hasil-title" className={MARKETING_H2}>
          Satu alur, nota beres.
        </h2>

        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-5 sm:gap-x-8 sm:gap-y-6 lg:grid-cols-4">
          {PROOF_POINTS.map((item) => (
            <article key={item.title} className="border-t border-border pt-3">
              <p className="text-base font-semibold text-mkt-field">{item.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
