import { MARKETING_H2 } from '../../../lib/ui/classes';

const PROOF_POINTS = [
  { title: 'Total otomatis', detail: 'Diskon & pajak ikut dihitung.' },
  { title: 'PDF A4', detail: 'Simpan dari pratinjau.' },
  { title: 'WhatsApp', detail: 'Lampirkan sendiri, lalu kirim.' },
  { title: 'Status nota', detail: 'Terkirim, lunas, atau batal.' },
] as const;

/** Product details, laid out as open columns rather than moving cards. */
export function ProductProof() {
  return (
    <section
      id="hasil"
      aria-labelledby="hasil-title"
      className="scroll-mt-20 border-t border-border bg-background py-14 sm:py-20"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <h2 id="hasil-title" className={MARKETING_H2}>
          Satu alur, nota beres.
        </h2>

        <div className="mt-9 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {PROOF_POINTS.map((item) => (
            <article key={item.title} className="border-t border-border pt-4">
              <p className="text-lg font-semibold text-mkt-field">{item.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
