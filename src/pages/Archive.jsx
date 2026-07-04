import { Button, Eyebrow } from "../components/ui";
import { useUserStore } from "../store/stores";
const history = [
  ["2025", "Pressure", "The first ascent"],
  ["2026", "Hunger", "Desire became discipline"],
  ["2028", "Purpose", "Arrival became direction"],
];
export default function Archive() {
  const { loggedIn, bottles, toggle } = useUserStore();
  if (!loggedIn)
    return (
      <main className="flex min-h-screen items-center justify-center px-5 text-center">
        <div>
          <Eyebrow>Private archive</Eyebrow>
          <h1 className="font-display text-7xl">Your identity, remembered.</h1>
          <p className="mx-auto my-7 max-w-md text-sm text-ivory/70">
            Enter the mock portal to view your vessels, refills and the selves
            they witnessed.
          </p>
          <button
            onClick={toggle}
            className="bg-gold px-7 py-3 text-xs uppercase tracking-wider text-obsidian"
          >
            Enter archive
          </button>
        </div>
      </main>
    );
  const tier =
    bottles >= 8
      ? "Legacy Holder"
      : bottles >= 4
        ? "Ascendant"
        : "Inner Circle";
  return (
    <main className="min-h-screen px-5 pb-24 pt-36">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-8 md:flex-row">
          <div>
            <Eyebrow>Welcome back, Aryan</Eyebrow>
            <h1 className="font-display text-7xl">The Digital Archive</h1>
          </div>
          <div className="border border-gold/40 bg-gold/10 px-8 py-5">
            <p className="text-[9px] uppercase tracking-widest2 text-gold">
              Current tier
            </p>
            <p className="mt-2 font-display text-3xl">{tier}</p>
            <p className="text-xs text-ivory/70">
              {bottles} vessels registered
            </p>
          </div>
        </div>
        <div className="mt-20 grid gap-16 lg:grid-cols-[1fr_380px]">
          <section>
            <Eyebrow>Identity timeline</Eyebrow>
            <div className="relative border-l border-gold/40 pl-9">
              {history.map(([year, name, text], i) => (
                <div className="relative mb-14" key={year}>
                  <span className="absolute -left-[49px] flex h-6 w-6 items-center justify-center rounded-full border border-gold bg-obsidian text-[9px] text-gold">
                    {i + 1}
                  </span>
                  <p className="text-xs text-gold">{year}</p>
                  <h2 className="font-display text-4xl">{name}</h2>
                  <p className="text-sm text-ivory/70">{text}</p>
                </div>
              ))}
            </div>
          </section>
          <aside className="h-fit bg-charcoal p-8">
            <Eyebrow>Refill due · Pressure</Eyebrow>
            <h2 className="font-display text-4xl">The vessel is ready.</h2>
            <p className="my-5 text-sm leading-7 text-ivory/70">
              Your last refill was eight months ago. Continue the composition
              without replacing the object.
            </p>
            <Button to="/product/pressure">Review refill</Button>
          </aside>
        </div>
      </div>
    </main>
  );
}
