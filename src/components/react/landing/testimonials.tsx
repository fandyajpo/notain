import { MARKETING_BOX, MARKETING_SECTION } from '../../../lib/ui/classes';
import { SectionHead } from './section-head';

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
 * `#testimoni`: quotes written on the same paper as everything else — a dashed
 * top edge, no card, no shadow.
 *
 * A snap rail on a phone (one quote per swipe) and three columns from `sm` up:
 * the same markup, so the section never renders twice. Each figure is a column
 * whose quote takes the slack, so the three attributions sit on one line however
 * long the quotes are.
 */
export function Testimonials() {
  return (
    <section id="testimoni" className={MARKETING_SECTION}>
      <div className={MARKETING_BOX}>
        <SectionHead
          title="Yang pemilik usaha katakan"
          description="Tiga kutipan pemilik usaha."
        />

        <div className="-mx-5 mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-1 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-8 sm:overflow-visible sm:px-0">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.name}
              className="flex min-w-[82%] shrink-0 snap-start flex-col border-t border-dashed border-rule pt-4 sm:h-full sm:min-w-0"
            >
              <blockquote className="flex-1 text-[0.975rem] leading-relaxed">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-3 text-sm">
                <span className="font-medium">{item.name}</span>
                <span className="mt-0.5 block text-xs text-muted">{item.business}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
