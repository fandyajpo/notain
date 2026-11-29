/**
 * `#untuk-siapa`: who the product is for.
 *
 * A shop's nota is the same document behind a warung counter and in a
 * developer's terminal, so this is a sentence rather than a band of scrolling
 * chips: the reader gets the whole list at a glance instead of waiting for a
 * marquee to come round.
 *
 * It carries two lines, not one: a single 14px line in a full-width band reads
 * as a strip that lost the rest of its content.
 *
 * The footer links here, so the section has to be a section: an id, a name and a
 * heading. A jump target with no title looks like a link that does nothing.
 */
export function Audience() {
  return (
    <section
      id="untuk-siapa"
      aria-labelledby="untuk-siapa-title"
      className="scroll-mt-20 border-b border-border bg-white"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-5 py-5 sm:flex-row sm:items-baseline sm:gap-4 sm:px-8">
        <h2 id="untuk-siapa-title" className="shrink-0 text-sm font-semibold">
          Dipakai oleh
        </h2>
        <p className="text-sm leading-relaxed text-muted">
          warung, toko online, katering, salon, jasa servis, pekerja lepas, dan developer.
        </p>
        <p className="text-xs leading-relaxed text-muted sm:ml-auto sm:text-right">
          Satu akun untuk pelanggan, katalog, nota, dan status pembayaran.
        </p>
      </div>
    </section>
  );
}
