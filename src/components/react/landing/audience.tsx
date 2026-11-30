/** The shop types as objects on a band that slides; no sentence. */
const TYPES = [
  'Warung',
  'Toko online',
  'Katering',
  'Salon',
  'Jasa servis',
  'Pekerja lepas',
  'Developer',
] as const;

/**
 * `#untuk-siapa`: a band of objects rather than a list of words.
 *
 * The band is two copies of the same row, so translating it by half loops with no
 * seam. It pauses under a pointer, and `prefers-reduced-motion` freezes it. The
 * heading stays for the footer's jump target and for screen readers, hidden from
 * the page: the objects are the section.
 */
export function Audience() {
  return (
    <section
      id="untuk-siapa"
      aria-labelledby="untuk-siapa-title"
      className="scroll-mt-20 overflow-hidden border-y border-ink/10 bg-mkt-signal/45 py-5"
    >
      <h2 id="untuk-siapa-title" className="sr-only">
        Dipakai oleh
      </h2>

      <div className="flex w-max animate-mkt-marquee items-center gap-3 hover:[animation-play-state:paused] [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy === 1 ? 'true' : undefined}
            className="flex items-center gap-3"
          >
            {TYPES.map((type) => (
              <span
                key={`${copy}-${type}`}
                className="inline-flex items-center gap-2 rounded-control border border-ink/15 bg-white/80 px-4 py-2.5 text-sm font-medium text-ink"
              >
                <span aria-hidden="true" className="size-1.5 rounded-pill bg-mkt-field" />
                {type}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
