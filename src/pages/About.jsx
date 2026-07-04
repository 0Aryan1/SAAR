import { Eyebrow } from "../components/ui";
export default function About() {
  return (
    <main>
      <section className="grain flex min-h-[85vh] items-end px-5 pb-24 pt-36">
        <div className="mx-auto w-full max-w-7xl">
          <Eyebrow>Our house · New Delhi</Eyebrow>
          <h1 className="max-w-5xl font-display text-7xl leading-[.88] md:text-[9rem]">
            Identity is not found.
            <br />
            <em className="text-gold">It is authored.</em>
          </h1>
        </div>
      </section>
      <section className="bg-charcoal px-5 py-28">
        <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-2">
          <p className="font-display text-4xl leading-tight">
            SAAR is the essential self—the part left when expectation,
            inheritance and performance fall away.
          </p>
          <div className="space-y-6 text-sm leading-7 text-ivory/70">
            <p>
              We compose fragrance around states of becoming: Pressure. Hunger.
              Stillness. Purpose. Each name is a mirror, each formula an
              architecture for presence.
            </p>
            <p>
              Our vessels are permanent by design. Our essences can change as
              you do. Luxury should leave a legacy, not a pile of objects.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
