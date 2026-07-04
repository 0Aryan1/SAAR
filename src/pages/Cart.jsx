import { useState } from "react";
import { Link } from "react-router-dom";
import { HiMinus, HiPlus, HiTrash } from "react-icons/hi2";
import { useCartStore } from "../store/stores";
import { Button, Eyebrow } from "../components/ui";
export default function Cart() {
  const items = useCartStore((s) => s.items),
    remove = useCartStore((s) => s.remove),
    setQuantity = useCartStore((s) => s.setQuantity),
    clear = useCartStore((s) => s.clear),
    [confirmed, setConfirmed] = useState(false);
  const total = items.reduce((a, x) => a + x.price * x.quantity, 0);
  if (confirmed)
    return (
      <main className="flex min-h-screen items-center justify-center px-5 text-center">
        <div>
          <Eyebrow>Order confirmed · SAAR-260704</Eyebrow>
          <h1 className="font-display text-7xl">
            Your next self is in motion.
          </h1>
          <p className="mx-auto mt-6 max-w-md text-sm text-ivory/70">
            This is a prototype confirmation. No payment was processed.
          </p>
          <Link
            to="/"
            className="mt-8 inline-block border-b border-gold pb-2 text-xs uppercase tracking-wider text-gold"
          >
            Return home
          </Link>
        </div>
      </main>
    );
  return (
    <main className="min-h-screen px-5 pb-24 pt-36">
      <div className="mx-auto max-w-6xl">
        <Eyebrow>The ritual, reviewed</Eyebrow>
        <h1 className="font-display text-7xl">Your Cart</h1>
        {!items.length ? (
          <div className="py-24">
            <p className="font-display text-4xl">
              Nothing chosen. Everything possible.
            </p>
            <Button to="/collections/ascension" className="mt-8">
              Explore the house
            </Button>
          </div>
        ) : (
          <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_360px]">
            <div className="space-y-3">
              {items.map((x) => (
                <div
                  key={x.key}
                  className="flex items-center justify-between gap-4 bg-charcoal p-5"
                >
                  <div>
                    <Link
                      to={`/product/${x.slug}`}
                      className="font-display text-3xl"
                    >
                      {x.name}
                    </Link>
                    <p className="mt-1 text-xs uppercase tracking-wider text-gold">
                      {x.mode === "refill"
                        ? "Essence refill only"
                        : `Full vessel · ${x.size}ml`}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border border-ivory/20">
                      <button
                        aria-label="Decrease"
                        onClick={() => setQuantity(x.key, x.quantity - 1)}
                        className="p-2"
                      >
                        <HiMinus />
                      </button>
                      <span className="text-xs">{x.quantity}</span>
                      <button
                        aria-label="Increase"
                        onClick={() => setQuantity(x.key, x.quantity + 1)}
                        className="p-2"
                      >
                        <HiPlus />
                      </button>
                    </div>
                    <p className="w-24 text-right text-sm">
                      ₹{(x.price * x.quantity).toLocaleString("en-IN")}
                    </p>
                    <button
                      aria-label={`Remove ${x.name}`}
                      onClick={() => remove(x.key)}
                    >
                      <HiTrash />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <aside className="h-fit border border-gold/25 p-7">
              <h2 className="font-display text-3xl">Order Summary</h2>
              <div className="my-6 flex justify-between border-y border-ivory/10 py-5 text-sm">
                <span>Total</span>
                <span>₹{total.toLocaleString("en-IN")}</span>
              </div>
              <Button
                className="w-full"
                onClick={() => {
                  setConfirmed(true);
                  clear();
                }}
              >
                Mock checkout
              </Button>
              <p className="mt-4 text-[11px] leading-5 text-ivory/70">
                Taxes included. Payment and fulfillment are intentionally
                stubbed.
              </p>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
