import { BOUQUETS } from "./bouquets";

export default function Home() {
  return (
    <main className="mx-auto max-w-[var(--width)] px-4 py-10">
      <h1 className="font-heading text-4xl font-bold">Fiori Rosa</h1>
      <p className="mt-2 text-lg text-muted">Fresh flowers, tied by hand, in the middle of town.</p>
      <p className="mt-4 rounded-kit border border-line bg-surface p-3 font-bold">Closed on 8 December.</p>

      <h2 className="mt-10 font-heading text-2xl font-bold">Our bouquets</h2>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-bouquets>
        {BOUQUETS.map((b) => (
          <li key={b.id} className="rounded-kit border border-line bg-surface p-4">
            <h3 className="font-heading text-xl font-bold">{b.name}</h3>
            <p className="text-muted">{b.flowers}</p>
            <p className="mt-2 text-lg">€{b.priceEuros}</p>
          </li>
        ))}
      </ul>

      <h2 className="mt-10 font-heading text-2xl font-bold">Opening hours</h2>
      <ul className="mt-3 list-disc pl-5" data-hours>
        <li>Tuesday to Saturday, 8:30 to 18:30</li>
        <li>Sunday, 9:00 to 13:00</li>
        <li>Monday, closed</li>
      </ul>

      <p className="mt-10 text-muted">
        Fiori Rosa is made up for a course. The shop, its flowers, prices and hours are not real.
      </p>
    </main>
  );
}
