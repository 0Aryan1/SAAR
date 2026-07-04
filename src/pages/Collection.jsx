import { useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { HiAdjustmentsHorizontal } from "react-icons/hi2";
import { Bottle, Eyebrow } from "../components/ui";
import { collections, products } from "../data/products";
const groups = {
  family: ["Oud", "Amber", "Woody", "Floral"],
  trait: ["Relentless", "Calm", "Obsessive", "Status"],
  concentration: ["Extrait de Parfum", "EDP"],
};
export default function Collection() {
  const { slug } = useParams(),
    c = collections[slug] || collections.ascension,
    [filters, setFilters] = useState({
      family: [],
      trait: [],
      concentration: [],
    }),
    [max, setMax] = useState(15000),
    [show, setShow] = useState(false);
  const toggle = (g, v) =>
    setFilters((s) => ({
      ...s,
      [g]: s[g].includes(v) ? s[g].filter((x) => x !== v) : [...s[g], v],
    }));
  const list = useMemo(
    () =>
      products.filter(
        (p) =>
          p.collection === (collections[slug] ? slug : "ascension") &&
          p.price <= max &&
          Object.entries(filters).every(
            ([g, vals]) => !vals.length || vals.includes(p[g]),
          ),
      ),
    [slug, filters, max],
  );
  const Filters = () => (
    <div className="space-y-8">
      {Object.entries(groups).map(([g, vals]) => (
        <fieldset key={g}>
          <legend className="mb-3 text-[10px] uppercase tracking-[.2em] text-gold">
            {g}
          </legend>
          {vals.map((v) => (
            <label
              className="mb-3 flex items-center gap-3 text-sm text-ivory/70"
              key={v}
            >
              <input
                type="checkbox"
                checked={filters[g].includes(v)}
                onChange={() => toggle(g, v)}
                className="accent-gold"
              />
              {v}
            </label>
          ))}
        </fieldset>
      ))}
      <label className="block text-[10px] uppercase tracking-[.2em] text-gold">
        Maximum price{" "}
        <span className="float-right text-ivory">
          ₹{max.toLocaleString("en-IN")}
        </span>
        <input
          aria-label="Maximum price"
          className="range mt-4 w-full"
          type="range"
          min="10000"
          max="15000"
          step="500"
          value={max}
          onChange={(e) => setMax(+e.target.value)}
        />
      </label>
    </div>
  );
  return (
    <main className="min-h-screen px-5 pb-24 pt-36">
      <div className="mx-auto max-w-7xl">
        <Eyebrow>Collection</Eyebrow>
        <h1 className="font-display text-7xl md:text-8xl">{c.name}</h1>
        <p className="mt-5 max-w-xl text-sm leading-7 text-ivory/70">
          {c.copy}
        </p>
        <button
          onClick={() => setShow(!show)}
          className="mt-10 flex items-center gap-2 border border-gold/40 px-4 py-3 text-xs uppercase tracking-wider lg:hidden"
        >
          <HiAdjustmentsHorizontal />
          Refine
        </button>
        {show && (
          <div className="mt-6 bg-charcoal p-6 lg:hidden">
            <Filters />
          </div>
        )}
        <div className="mt-16 grid gap-10 lg:grid-cols-[220px_1fr]">
          <aside className="hidden border-r border-ivory/10 pr-8 lg:block">
            <Filters />
          </aside>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {list.map((p) => (
              <Link
                to={`/product/${p.slug}`}
                key={p.slug}
                className="group bg-charcoal p-5"
              >
                <Bottle name={p.name} tone={p.tone} small />
                <div className="mt-5 flex items-end justify-between">
                  <div>
                    <h2 className="font-display text-3xl group-hover:text-gold">
                      {p.name}
                    </h2>
                    <p className="text-xs text-ivory/70">
                      {p.trait} · {p.family}
                    </p>
                  </div>
                  <p className="text-xs">
                    From ₹{p.price.toLocaleString("en-IN")}
                  </p>
                </div>
              </Link>
            ))}
            {!list.length && (
              <div className="col-span-full py-24 text-center">
                <p className="font-display text-4xl">
                  This identity resists the frame.
                </p>
                <p className="mt-3 text-sm text-ivory/70">
                  Release one filter. Let another facet emerge.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
