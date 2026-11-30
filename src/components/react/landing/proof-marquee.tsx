import { MARKETING_H2 } from '../../../lib/ui/classes';

const PROOF_POINTS = [
  { title: 'Total otomatis', detail: 'Diskon & pajak ikut dihitung.' },
  { title: 'PDF A4', detail: 'Simpan dari pratinjau.' },
  { title: 'WhatsApp', detail: 'Lampirkan sendiri, lalu kirim.' },
  { title: 'Status nota', detail: 'Terkirim, lunas, atau batal.' },
] as const;

/** A moving strip of real product details, not invented customer testimonials. */
export function ProofMarquee() {
  return (
    <section
      id="hasil"
      aria-labelledby="hasil-title"
      className="overflow-hidden bg-mkt-field py-12 text-white sm:py-16"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <h2 id="hasil-title" className={MARKETING_H2}>
          Satu alur, nota beres.
        </h2>
      </div>

      <div className="mt-8 overflow-hidden">
        <div
          className="flex w-max animate-mkt-marquee hover:[animation-play-state:paused] [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
        >
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1 ? 'true' : undefined}
              className="flex"
            >
              {PROOF_POINTS.map((item) => (
                <article
                  key={`${copy}-${item.title}`}
                  className="w-[18rem] shrink-0 border-r border-white/25 px-6 py-1 first:pl-8"
                >
                  <p className="text-xl font-semibold">{item.title}</p>
                  <p className="mt-1 text-sm text-white/85">{item.detail}</p>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
