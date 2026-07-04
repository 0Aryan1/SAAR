import { useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import { HiMinus, HiPlus } from "react-icons/hi2";
import { products, collections } from "../data/products";
import { useCartStore } from "../store/stores";
import { Bottle, Button, Eyebrow } from "../components/ui";
import { Pyramid, ScentMeter } from "../components/sections";
export default function Product() {
  const { slug } = useParams(),
    p = products.find((x) => x.slug === slug),
    add = useCartStore((s) => s.add),
    [mode, setMode] = useState("full"),
    [size, setSize] = useState(50),
    [qty, setQty] = useState(1),
    [engraving, setEngraving] = useState("");
  if (!p) return <Navigate to="/" />;
  const price =
    mode === "refill" ? p.refillPrice : p.price + (size === 100 ? 3500 : 0);
  const submit = () =>
    add({
      key: `${p.slug}-${mode}-${size}`,
      slug: p.slug,
      name: p.name,
      mode,
      size: mode === "full" ? size : null,
      quantity: qty,
      price,
    });
  return (
    <main className="pb-24 pt-32">
      <section className="px-5">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div>
            <Eyebrow>
              {collections[p.collection].name} · {p.trait}
            </Eyebrow>
            <h1 className="font-display text-8xl md:text-9xl">{p.name}</h1>
            <blockquote className="mt-8 max-w-lg font-display text-3xl italic leading-tight text-ivory/80">
              “{p.story}”
            </blockquote>
            <p className="mt-8 max-w-md text-sm leading-7 text-ivory/70">
              A composition shaped around {p.family.toLowerCase()}, made to
              evolve on skin and remain after the room has changed.
            </p>
          </div>
          <div className="bg-charcoal py-10">
            <Bottle name={p.name} tone={p.tone} />
          </div>
        </div>
      </section>
      <section className="mt-28 border-y border-ivory/10 px-5 py-24">
        <div className="mx-auto grid max-w-6xl gap-20 md:grid-cols-2">
          <div>
            <Eyebrow>Olfactive architecture</Eyebrow>
            <Pyramid notes={p.notes} />
          </div>
          <div>
            <Eyebrow>Presence on skin</Eyebrow>
            <ScentMeter profile={p.profile} />
          </div>
        </div>
      </section>
      <section className="px-5 py-24">
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-2">
          <div>
            <Eyebrow>Make the vessel yours</Eyebrow>
            <div className="bg-charcoal py-8">
              <Bottle name={p.name} tone={p.tone} engraving={engraving} />
            </div>
            <label className="mt-5 block text-xs uppercase tracking-wider">
              Engraving preview
              <input
                maxLength="18"
                value={engraving}
                onChange={(e) => setEngraving(e.target.value)}
                placeholder="Your name or serial"
                className="mt-3 w-full border border-ivory/20 bg-transparent p-4 text-sm normal-case tracking-normal placeholder:text-ivory/40"
              />
            </label>
          </div>
          <div className="self-center border border-gold/25 p-7 md:p-10">
            <Eyebrow>Choose your ritual</Eyebrow>
            <div className="grid grid-cols-2 border border-ivory/20 p-1">
              {[
                ["full", "Full Vessel"],
                ["refill", "Essence Refill"],
              ].map(([v, x]) => (
                <button
                  key={v}
                  onClick={() => setMode(v)}
                  className={`p-3 text-xs ${mode === v ? "bg-gold text-obsidian" : "text-ivory/70"}`}
                >
                  {x}
                </button>
              ))}
            </div>
            {mode === "full" && (
              <div className="mt-7">
                <p className="mb-3 text-[10px] uppercase tracking-wider text-ivory/70">
                  Size
                </p>
                <div className="flex gap-3">
                  {[50, 100].map((x) => (
                    <button
                      key={x}
                      onClick={() => setSize(x)}
                      className={`border px-5 py-3 text-xs ${size === x ? "border-gold text-gold" : "border-ivory/20"}`}
                    >
                      {x}ml
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div className="my-8 flex items-center justify-between">
              <p className="font-display text-4xl">
                ₹{price.toLocaleString("en-IN")}
              </p>
              <div className="flex items-center border border-ivory/20">
                <button
                  aria-label="Decrease quantity"
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="p-3"
                >
                  <HiMinus />
                </button>
                <span className="w-8 text-center text-sm">{qty}</span>
                <button
                  aria-label="Increase quantity"
                  onClick={() => setQty(qty + 1)}
                  className="p-3"
                >
                  <HiPlus />
                </button>
              </div>
            </div>
            <Button onClick={submit} className="w-full">
              {mode === "refill" ? "Add Refill to Cart" : "Add to Cart"}
            </Button>
            <p className="mt-4 text-xs leading-5 text-ivory/70">
              Complimentary engraving on full vessels. Refills arrive in
              recyclable protective casing.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
