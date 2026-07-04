import { Bottle, Button, Eyebrow } from "../components/ui";
import { useCartStore } from "../store/stores";
const vials = [
  ["Pressure", "#4b3028"],
  ["Hunger", "#5b371e"],
  ["Stillness", "#38423e"],
  ["Legacy", "#3c2931"],
];
export default function Discovery() {
  const add = useCartStore((s) => s.add);
  return (
    <main className="min-h-screen px-5 pb-24 pt-36">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <Eyebrow>Four beginnings · 5ml each</Eyebrow>
            <h1 className="font-display text-7xl md:text-9xl">
              The Identity
              <br />
              <em className="text-gold">Study</em>
            </h1>
            <p className="mt-7 max-w-lg text-sm leading-7 text-ivory/70">
              Live with four expressions before choosing one. Wear each across a
              full day. Notice not only what you smell, but how you move.
            </p>
            <div className="mt-9 flex items-center gap-7">
              <p className="font-display text-5xl">₹999</p>
              <Button
                onClick={() =>
                  add({
                    key: "identity-study",
                    slug: "pressure",
                    name: "The Identity Study",
                    mode: "kit",
                    size: null,
                    quantity: 1,
                    price: 999,
                  })
                }
              >
                Add kit to cart
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 bg-charcoal p-5">
            {vials.map(([n, t]) => (
              <div key={n} className="bg-obsidian py-4">
                <Bottle name={n} tone={t} small />
              </div>
            ))}
          </div>
        </div>
        <div className="mt-24 border border-gold/25 p-8 md:p-14">
          <Eyebrow>Nothing wasted</Eyebrow>
          <h2 className="font-display text-5xl">
            ₹999 returns when you decide.
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-ivory/70">
            The full value of your study becomes credit toward your first 50ml
            or 100ml vessel. The kit is not a sample. It is the first part of
            the choice.
          </p>
        </div>
      </div>
    </main>
  );
}
