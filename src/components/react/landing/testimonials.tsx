import { MARKETING_H2 } from '../../../lib/ui/classes';

/**
 * Three quotes, one per kind of small business.
 *
 * The copy here is illustrative: replace it with real quotes (name, business,
 * city) before the page is promoted. An attributed testimonial is a claim about
 * a person, and only the owner of the business can confirm it.
 */
const TESTIMONIALS = [
  {
    quote: 'Notanya terkirim sebelum pelanggan pergi.',
    name: 'Rina',
    business: 'Katering Dapur Rina, Bandung',
  },
  {
    quote: 'Dibuka dari HP, tanpa laptop.',
    name: 'Bayu',
    business: 'Toko Bangunan Bayu, Sleman',
  },
  {
    quote: 'Yang belum lunas langsung kelihatan.',
    name: 'Sari',
    business: 'Salon Sari, Malang',
  },
] as const;

/**
 * `#testimoni`: a band of quote objects that never stops.
 *
 * The row is two copies of the same list, so translating it by half loops with
 * no seam. It pauses under a pointer and `prefers-reduced-motion` freezes it;
 * the second copy is hidden from assistive tech so no quote is read twice.
 */
export function Testimonials() {
  return (
    <section
      id="testimoni"
      aria-labelledby="testimoni-title"
      className="scroll-mt-20 overflow-hidden border-t border-border bg-white py-10 sm:py-14"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <h2 id="testimoni-title" className={MARKETING_H2}>
          Kata pemilik usaha
        </h2>
      </div>

      <div className="mt-6 overflow-hidden">
        <div className="flex w-max animate-mkt-marquee gap-4 hover:[animation-play-state:paused] [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1 ? 'true' : undefined}
              className="flex gap-4"
            >
              {TESTIMONIALS.map((item) => (
                <figure
                  key={`${copy}-${item.name}`}
                  className="w-[19rem] shrink-0 rounded-card border border-border p-5"
                >
                  <blockquote className="text-sm leading-relaxed">
                    “{item.quote}”
                  </blockquote>
                  <figcaption className="mt-3 text-sm">
                    <span className="font-medium">{item.name}</span>
                    <span className="mt-0.5 block text-xs text-muted">{item.business}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
