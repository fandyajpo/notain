/** The business types Notain is built for, shown as a quiet text strip. */
const TYPES = [
  'Warung',
  'Toko online',
  'Katering',
  'Salon',
  'Jasa servis',
  'Pekerja lepas',
  'Developer',
] as const;

export function Audience() {
  return (
    <section
      id="untuk-siapa"
      aria-labelledby="untuk-siapa-title"
      className="scroll-mt-20 bg-white py-6 sm:py-7"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-2 items-center gap-x-6 gap-y-4 px-5 sm:grid-cols-4 sm:px-8 xl:grid-cols-[auto_1fr] xl:gap-x-12">
        <h2
          id="untuk-siapa-title"
          className="col-span-2 text-sm font-medium text-muted sm:col-span-4 xl:col-span-1"
        >
          Untuk berbagai jenis usaha
        </h2>

        <ul className="col-span-2 grid grid-cols-2 gap-x-4 gap-y-3 sm:col-span-4 sm:grid-cols-4 xl:col-span-1 xl:grid-cols-7 xl:gap-x-3">
          {TYPES.map((type) => (
            <li
              key={type}
              className="text-center text-sm font-medium text-foreground last:col-span-2 sm:last:col-span-2 xl:last:col-span-1"
            >
              {type}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
