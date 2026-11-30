import { AnimatePresence, motion, useInView } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { Check, FileText, MessageCircle } from 'lucide-react';
import { formatRupiah } from '../../../core/shared/money';
import { MARKETING_BOX, MARKETING_SECTION } from '../../../lib/ui/classes';
import { SectionHead } from './section-head';
import { EASE } from './reveal';

/**
 * The bench: three steps and the nota they produce.
 *
 * The three demos are one section, not three: they are the same nota at three
 * moments (count it, send it, stamp it), so one frame tells the story and the
 * page stays short. Nothing fades in on scroll — the hero owns the page's one
 * entrance, and every other movement here answers a tap.
 */

/** A real sequence, so the numbers say the order rather than decorate it. */
const STEPS = [
  { title: 'Simpan sekali', body: 'Pelanggan & barang.' },
  { title: 'Susun nota', body: 'Diskon & pajak auto.' },
  { title: 'Kirim & lunas', body: 'PDF, WA, status.' },
] as const;

type Totals = { subtotal: number; discount: number; tax: number; total: number };

/** Honours the OS "reduce motion" setting for the two rAF loops on this page. */
function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(query.matches);
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

/**
 * Counts every figure from one eased progress, so subtotal, discount, tax and
 * total never disagree while they move — an animating subtotal next to a total
 * that already snapped is a wrong number on screen, not a slow one. Reduced
 * motion gets the new numbers immediately.
 */
function useAnimatedTotals(target: Totals): Totals {
  const [shown, setShown] = useState(target);
  const shownRef = useRef(target);
  const reduced = usePrefersReducedMotion();
  const { subtotal, discount, tax, total } = target;

  useEffect(() => {
    const from = shownRef.current;
    const to = { subtotal, discount, tax, total };
    if (reduced || (from.subtotal === subtotal && from.total === total)) {
      shownRef.current = to;
      setShown(to);
      return undefined;
    }

    const start = performance.now();
    let frame = 0;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / 420);
      const eased = 1 - Math.pow(1 - t, 3);
      const next = {
        subtotal: Math.round(from.subtotal + (subtotal - from.subtotal) * eased),
        discount: Math.round(from.discount + (discount - from.discount) * eased),
        tax: Math.round(from.tax + (tax - from.tax) * eased),
        total: Math.round(from.total + (total - from.total) * eased),
      };
      shownRef.current = next;
      setShown(next);
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [subtotal, discount, tax, total, reduced]);

  return shown;
}

const ROWS = [
  { name: 'Nasi Goreng Spesial', price: 25_000 },
  { name: 'Es Teh Manis', price: 8_000 },
  { name: 'Kerupuk Udang', price: 10_000 },
] as const;

const STEPPER =
  'inline-flex h-11 w-11 items-center justify-center rounded-item border border-rule text-sm transition-colors hover:border-ink/30 hover:bg-mkt-wash focus-ring';

/** The calculator, not a screenshot of one: the steppers change the total. */
function CalculatorPanel() {
  // Starts at the same total the rest of the page quotes (Rp88.578), so no two
  // sections price the same sample nota differently.
  const [counts, setCounts] = useState([2, 3, 1]);

  const lines = ROWS.map((row, index) => ({
    ...row,
    count: counts[index] ?? 0,
    subtotal: row.price * (counts[index] ?? 0),
  }));
  const subtotal = lines.reduce((sum, line) => sum + line.subtotal, 0);
  const discount = Math.round(subtotal * 0.05);
  const tax = Math.round((subtotal - discount) * 0.11);
  const total = subtotal - discount + tax;
  const shown = useAnimatedTotals({ subtotal, discount, tax, total });

  function bump(index: number, delta: number) {
    setCounts((current) =>
      current.map((count, position) =>
        position === index ? Math.min(99, Math.max(0, count + delta)) : count,
      ),
    );
  }

  return (
    <div>
      <p className="flex items-baseline justify-between gap-3 border-b border-rule pb-2">
        <span className="text-sm font-semibold">Nota contoh</span>
        <span className="till-figure text-xs text-muted">INV-2026-001</span>
      </p>

      <ul className="divide-y divide-rule">
        {lines.map((line, index) => (
          <li key={line.name} className="py-2.5">
            {/* Phone: the name and its amount on one line, then the unit price
                and the 44px stepper beneath. From `sm` the same facts sit on one
                line, so a 1100px-wide panel is not three rows with 700px of
                emptiness in the middle of each. */}
            <div className="flex items-baseline justify-between gap-3 sm:hidden">
              <span className="min-w-0 truncate text-sm font-medium">{line.name}</span>
              <span className="till-figure shrink-0 text-sm">{formatRupiah(line.subtotal)}</span>
            </div>

            <div className="mt-1 flex items-center justify-between gap-3 sm:mt-0">
              <span className="hidden min-w-0 flex-1 truncate text-sm font-medium sm:block">
                {line.name}
              </span>
              <span className="till-figure text-xs text-muted sm:w-28 sm:shrink-0 sm:text-right">
                {formatRupiah(line.price)} / item
              </span>

              {/* `shrink-0`: the name column gives way, never the 44px targets. */}
              <span className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={() => bump(index, -1)}
                  aria-label={`Kurangi ${line.name}`}
                  className={STEPPER}
                >
                  −
                </button>
                <motion.span
                  key={line.count}
                  // Scale only, never opacity: before hydration the server's
                  // inline style is all a reader sees, and a faded digit looks
                  // like a disabled one.
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                  className="till-figure w-6 text-center text-sm font-medium"
                >
                  {line.count}
                </motion.span>
                <button
                  type="button"
                  onClick={() => bump(index, 1)}
                  aria-label={`Tambah ${line.name}`}
                  className={STEPPER}
                >
                  +
                </button>
              </span>
              <span className="till-figure hidden shrink-0 text-right text-sm sm:block sm:w-24">
                {formatRupiah(line.subtotal)}
              </span>
            </div>
          </li>
        ))}
      </ul>

      <dl className="mt-1 space-y-1 border-t border-rule pt-2.5 text-sm">
        <div className="flex justify-between">
          <dt className="text-muted">Subtotal</dt>
          <dd className="till-figure">{formatRupiah(shown.subtotal)}</dd>
        </div>
        {/* The words and inks the nota itself prints: discount red, tax ink. */}
        <div className="flex justify-between">
          <dt className="text-muted">Diskon (5%)</dt>
          <dd className="till-figure text-danger">−{formatRupiah(shown.discount)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">Pajak (11%)</dt>
          <dd className="till-figure">+{formatRupiah(shown.tax)}</dd>
        </div>
        <div className="flex items-baseline justify-between border-t border-rule pt-2">
          <dt className="font-medium">Total</dt>
          <dd className="till-figure text-base font-semibold text-mkt-field">
            {formatRupiah(shown.total)}
          </dd>
        </div>
      </dl>
    </div>
  );
}

const MESSAGE_TO = 'Budi Santoso';
const MESSAGE =
  'Halo Budi Santoso, berikut nota INV-2026-001 dari Warung Maju Jaya sebesar Rp88.578. Terima kasih.';

/** Types the WhatsApp message once, when the panel is open and on screen. */
function useTypedMessage(active: boolean): { text: string; done: boolean } {
  const [index, setIndex] = useState(0);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    // Reduced motion: the message is simply there, no typing.
    if (!active || reduced) {
      if (active) setIndex(MESSAGE.length);
      return undefined;
    }
    const timer = window.setInterval(() => {
      setIndex((current) => {
        if (current >= MESSAGE.length) {
          window.clearInterval(timer);
          return current;
        }
        return current + 1;
      });
    }, 22);
    return () => window.clearInterval(timer);
  }, [active, reduced]);

  return { text: MESSAGE.slice(0, index), done: index >= MESSAGE.length };
}

/** `#kirim`: the WhatsApp message that writes itself, and the PDF that follows. */
function SendPanel() {
  const ref = useRef<HTMLDivElement>(null);
  // `once`: the message types itself the first time this panel is on screen,
  // and stays whole while the reader is looking at it.
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const { text, done } = useTypedMessage(inView);

  return (
    <div ref={ref}>
      <p className="flex items-center gap-2 border-b border-rule pb-2.5 text-sm font-semibold">
        <span className="flex size-7 items-center justify-center rounded-full bg-mkt-signal/50 text-mkt-field">
          <MessageCircle size={14} aria-hidden="true" />
        </span>
        {MESSAGE_TO}
        <span className="ml-auto text-xs font-normal text-muted">online</span>
      </p>

      <div className="mt-3 sm:grid sm:grid-cols-[minmax(0,1fr)_13rem] sm:items-start sm:gap-4">
        <p className="rounded-item bg-mkt-wash p-3 text-sm leading-relaxed">
          {text}
          {!done && <span aria-hidden="true" className="ml-0.5 inline-block w-1.5 bg-mkt-field" />}
        </p>

        {/* Always in the layout, only invisible until the message is done: a chip
            that mounted at the end would shove the panel taller mid-sentence.
            Beside the message from `sm`: under it, the right half of the panel
            was empty and a 60px gap sat between the bubble and the footnote. */}
        <motion.div
          initial={false}
          animate={done ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          aria-hidden={!done}
          className="mt-3 flex items-center gap-2 rounded-item border border-rule px-3 py-2 text-sm sm:mt-0 sm:flex-col sm:items-start sm:gap-1"
        >
          <FileText size={15} aria-hidden="true" className="text-mkt-field" />
          INV-2026-001.pdf
          <span className="till-figure ml-auto text-xs text-muted sm:ml-0 sm:mt-0.5">
            A4, 1 halaman
          </span>
        </motion.div>
      </div>

      <p className="mt-3 flex items-center gap-1.5 text-xs text-muted">
        <Check size={13} aria-hidden="true" className="text-mkt-field" />
        Tanpa API WhatsApp: WA dibuka, kamu tinggal kirim.
      </p>
    </div>
  );
}

const STATUS_FLOW = ['sent', 'paid', 'void'] as const;
type StatusFlow = (typeof STATUS_FLOW)[number];

const STATUS_COPY: Record<StatusFlow, { label: string; hint: string; stamp: string }> = {
  sent: { label: 'Terkirim', hint: 'Nota sudah dikirim, pembayaran belum masuk.', stamp: 'Terkirim' },
  paid: { label: 'Lunas', hint: 'Uang sudah diterima dan dicatat di nota.', stamp: 'Lunas' },
  void: { label: 'Batal', hint: 'Nota dibatalkan, tidak ditagih lagi.', stamp: 'Batal' },
};

/** `#lunas`: the status stamp you set on a nota, switched by a tap. */
function StatusPanel() {
  const [status, setStatus] = useState<StatusFlow>('sent');
  const copy = STATUS_COPY[status];

  return (
    <div>
      {/* `aria-pressed` buttons, not a second tablist: these pick a value inside
          the bench, they do not switch the bench itself. */}
      <div role="group" aria-label="Status nota" className="flex items-center gap-1 border-b border-rule pb-1">
        {STATUS_FLOW.map((value) => {
          const active = value === status;
          return (
            <button
              key={value}
              type="button"
              aria-pressed={active}
              onClick={() => setStatus(value)}
              className={`rounded-item px-4 py-3 text-sm font-medium transition-colors focus-ring ${
                active ? 'bg-ink text-white' : 'text-muted hover:bg-mkt-wash hover:text-ink'
              }`}
            >
              {STATUS_COPY[value].label}
            </button>
          );
        })}
      </div>

      <div className="relative mt-4 overflow-hidden rounded-item border border-rule p-3.5">
        <p className="text-sm font-medium">Nota INV-2026-001</p>
        <p className="till-figure mt-0.5 text-xs text-muted">Budi Santoso, Rp88.578</p>

        <motion.span
          key={status}
          aria-hidden="true"
          initial={{ scale: 1.3, opacity: 0, rotate: -14 }}
          animate={{ scale: 1, opacity: 0.9, rotate: -8 }}
          transition={{ type: 'spring', stiffness: 340, damping: 20 }}
          className="receipt-stamp absolute right-3 top-2.5 text-danger"
        >
          {copy.stamp}
        </motion.span>

        <p className="mt-6 border-t border-rule pt-2.5 text-xs text-muted">{copy.hint}</p>
      </div>
    </div>
  );
}

const BENCH_IDS = ['hitung', 'kirim', 'lunas'] as const;

type BenchTab = (typeof BENCH_IDS)[number];

function isBenchTab(value: string): value is BenchTab {
  return (BENCH_IDS as readonly string[]).includes(value);
}

/**
 * One tab of the bench.
 *
 * The ids are written at the call site — `<BenchTabButton id="kirim" />` —
 * rather than mapped from a list, because the footer links to `#kirim` and
 * `tests/landing-anchors.test.ts` reads this source for those ids.
 * `scroll-mt-24` keeps the tab clear of the sticky header when a footer link
 * lands on it.
 */
function BenchTabButton({
  id,
  label,
  active,
  onSelect,
}: {
  id: BenchTab;
  label: string;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      id={id}
      type="button"
      role="tab"
      aria-selected={active}
      aria-controls={`panel-${id}`}
      onClick={onSelect}
      className={`relative scroll-mt-24 px-3 py-3 text-sm font-medium transition-colors focus-ring ${
        active ? 'text-ink' : 'text-muted hover:text-ink'
      }`}
    >
      {label}
      {active && (
        <motion.span
          layoutId="bench-tab"
          className="absolute inset-x-2 -bottom-px h-0.5 bg-mkt-field"
          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
        />
      )}
    </button>
  );
}

/**
 * The bench: three steps, then one nota at three moments. The tabs carry the
 * ids the footer links to, so a jump scrolls here *and* opens the panel that
 * link names.
 */
export function Bench() {
  const [tab, setTab] = useState<BenchTab>('hitung');

  useEffect(() => {
    const applyHash = () => {
      const id = window.location.hash.slice(1);
      if (isBenchTab(id)) setTab(id);
    };
    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, []);

  return (
    <section id="cara-kerja" className={MARKETING_SECTION}>
      <div className={MARKETING_BOX}>
        <SectionHead
          title="Tiga langkah, coba sendiri."
          description="Angkanya beneran berubah."
        />
        <p className="mt-5 text-xs font-medium text-muted">
          Data simulasi. Ubah jumlah untuk melihat total.
        </p>

        <ol className="mt-8 grid gap-x-12 sm:grid-cols-3">
          {STEPS.map((step, index) => (
            <li key={step.title} className="pt-5">
              {/* Each rule is drawn across its column, one after another, then
                  the number pops: the page prints the sequence. */}
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.5, delay: index * 0.12, ease: EASE }}
                className="block h-0.5 origin-left bg-ink/15"
              />
              <motion.span
                initial={{ scale: 0.7, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{
                  type: 'spring',
                  stiffness: 380,
                  damping: 18,
                  delay: 0.2 + index * 0.12,
                }}
                className="till-figure mt-3 inline-block text-xs font-semibold text-mkt-field"
              >
                {index + 1}
              </motion.span>
              <h3 className="mt-2 text-base font-semibold">{step.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{step.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-base font-semibold">Coba sendiri: satu nota.</h3>

          <div role="tablist" aria-label="Bagian nota" className="flex items-center gap-1">
            <BenchTabButton
              id="hitung"
              label="Hitung"
              active={tab === 'hitung'}
              onSelect={() => setTab('hitung')}
            />
            <BenchTabButton
              id="kirim"
              label="Kirim"
              active={tab === 'kirim'}
              onSelect={() => setTab('kirim')}
            />
            <BenchTabButton
              id="lunas"
              label="Lunas"
              active={tab === 'lunas'}
              onSelect={() => setTab('lunas')}
            />
          </div>
        </div>

        {/* One panel at a time, each at its own height: the sheet shrinks to the
            nota it is showing instead of reserving room for the tallest one. */}
        <div
          role="tabpanel"
          id={`panel-${tab}`}
          aria-labelledby={tab}
          className="receipt-sheet mt-6 min-h-[19rem] rounded-card p-6"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: EASE }}
            >
              {tab === 'hitung' && <CalculatorPanel />}
              {tab === 'kirim' && <SendPanel />}
              {tab === 'lunas' && <StatusPanel />}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* `#fitur`: the six things that already work, as tags on the same
            section — the product is one block, not three. */}
        <div id="fitur" className="mt-12 border-t border-border pt-8">
          <p className="text-sm font-medium">Yang udah jalan</p>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {[
              'Diskon & pajak auto',
              'PDF A4',
              'Pesan WA auto isi',
              'Data pelanggan kelar',
              'Import Excel / CSV',
              'Logo usaha sendiri',
            ].map((feature) => (
              <li
                key={feature}
                className="flex items-center gap-1.5 rounded-pill border border-border px-4 py-2.5 text-sm transition-colors hover:border-mkt-field hover:text-mkt-field"
              >
                <Check
                  size={14}
                  strokeWidth={2.5}
                  aria-hidden="true"
                  className="shrink-0 text-mkt-field"
                />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

