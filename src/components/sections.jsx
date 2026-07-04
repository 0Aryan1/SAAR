import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { HiArrowRight } from "react-icons/hi2";
import { Bottle, Button, Eyebrow, Reveal } from "./ui";
import { collections, products } from "../data/products";
export function Hero() {
  const reduce = useReducedMotion(),
    items = {
      hidden: { opacity: 0, y: 18 },
      show: (i) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.14, duration: 0.75 },
      }),
    };
  return (
    <section className="grain relative flex min-h-screen items-center overflow-hidden px-5 pt-24">
      <div className="absolute right-[-8rem] top-32 h-96 w-96 rounded-full bg-gold/10 blur-[100px]" />
      <div className="mx-auto grid w-full max-w-7xl items-center gap-8 lg:grid-cols-[1.25fr_.75fr]">
        <div className="relative z-10">
          <motion.p
            custom={0}
            variants={items}
            initial={reduce ? false : "hidden"}
            animate="show"
            className="mb-6 text-[10px] uppercase tracking-widest2 text-gold"
          >
            House of Identity · New Delhi
          </motion.p>
          <motion.h1
            custom={1}
            variants={items}
            initial={reduce ? false : "hidden"}
            animate="show"
            className="font-display text-[18vw] font-medium leading-[.75] tracking-[-.055em] sm:text-8xl lg:text-[9.2rem]"
          >
            Who Are You
            <br />
            <span className="ml-[8vw] italic text-gold lg:ml-28">
              Becoming?
            </span>
          </motion.h1>
          <motion.p
            custom={2}
            variants={items}
            initial={reduce ? false : "hidden"}
            animate="show"
            className="mt-9 max-w-md text-sm leading-7 text-ivory/70"
          >
            Fragrance composed as a declaration. Not who you were. Not who they
            named you. The identity you chose.
          </motion.p>
          <motion.div
            custom={3}
            variants={items}
            initial={reduce ? false : "hidden"}
            animate="show"
            className="mt-9"
          >
            <Button to="/quiz">Find your essence</Button>
          </motion.div>
        </div>
        <div className="relative hidden lg:block">
          <div className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/20" />
          <Bottle name="PRESSURE" />
        </div>
      </div>
    </section>
  );
}
export function Marquee() {
  return (
    <div className="overflow-hidden border-y border-gold/20 py-5">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none motion-reduce:justify-center">
        {[0, 1].map((i) => (
          <p
            key={i}
            className="whitespace-nowrap px-8 font-display text-2xl italic text-gold md:text-3xl"
          >
            Wear Your Essence · Become Your SAAR · Wear Your Essence · Become
            Your SAAR ·{" "}
          </p>
        ))}
      </div>
    </div>
  );
}
export function CollectionTabs() {
  const [active, setActive] = useState("ascension"),
    c = collections[active],
    list = products.filter((p) => p.collection === active);
  return (
    <section className="px-5 py-28">
      <div className="mx-auto max-w-7xl">
        <Eyebrow>Three expressions of self</Eyebrow>
        <div
          role="tablist"
          className="flex gap-5 overflow-x-auto border-b border-ivory/10"
        >
          {Object.entries(collections).map(([k, v]) => (
            <button
              role="tab"
              aria-selected={active === k}
              key={k}
              onClick={() => setActive(k)}
              className={`whitespace-nowrap pb-4 font-display text-2xl transition ${active === k ? "border-b border-gold text-gold" : "text-ivory/70"}`}
            >
              {v.name}
            </button>
          ))}
        </div>
        <div className="min-h-[520px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid gap-10 pt-12 lg:grid-cols-[.75fr_1.25fr]"
            >
              <div>
                <h2 className="font-display text-6xl">{c.line}</h2>
                <p className="mt-6 text-sm leading-7 text-ivory/70">{c.copy}</p>
                <Link
                  to={`/collections/${active}`}
                  className="mt-8 inline-flex items-center gap-3 border-b border-gold pb-2 text-xs uppercase tracking-[.2em] text-gold"
                >
                  Enter collection <HiArrowRight />
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                {list.map((p) => (
                  <Link
                    to={`/product/${p.slug}`}
                    key={p.slug}
                    className="bg-charcoal p-4 transition hover:-translate-y-1"
                  >
                    <Bottle name={p.name} tone={p.tone} small />
                    <p className="mt-4 font-display text-2xl">{p.name}</p>
                    <p className="text-xs text-ivory/70">{p.trait}</p>
                  </Link>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
export function RefillExplainer() {
  return (
    <Reveal className="bg-charcoal px-5 py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">
        <div>
          <Eyebrow>The Refill Revolution</Eyebrow>
          <h2 className="font-display text-6xl leading-none">
            The vessel remains.
            <br />
            <em className="text-gold">You evolve.</em>
          </h2>
          <p className="mt-7 max-w-md text-sm leading-7 text-ivory/70">
            A SAAR vessel is designed for permanence. Replace only the essence
            within—less waste, less excess, no compromise in ritual.
          </p>
        </div>
        <div className="relative mx-auto flex h-72 w-72 items-center justify-center">
          <div className="absolute h-44 w-72 animate-infinity rounded-[50%] border border-gold [will-change:transform]" />
          <div className="absolute h-44 w-72 -rotate-45 animate-infinity rounded-[50%] border border-gold/40 [animation-direction:reverse] [will-change:transform]" />
          <span className="font-display text-5xl italic">∞</span>
        </div>
      </div>
    </Reveal>
  );
}
export function Pyramid({ notes }) {
  return (
    <div className="mx-auto max-w-xl space-y-3">
      {[
        ["Top", notes.top, "w-2/3"],
        ["Heart", notes.heart, "w-5/6"],
        ["Base", notes.base, "w-full"],
      ].map(([x, n, w]) => (
        <div
          className={`${w} mx-auto border border-gold/30 bg-charcoal p-5 text-center`}
          key={x}
        >
          <p className="text-[9px] uppercase tracking-widest2 text-gold">{x}</p>
          <p className="mt-2 font-display text-xl">{n.join(" · ")}</p>
        </div>
      ))}
    </div>
  );
}
export function ScentMeter({ profile }) {
  return (
    <div className="space-y-6">
      {["Longevity", "Projection", "Seasonality"].map((x, i) => (
        <div key={x}>
          <div className="mb-2 flex justify-between text-[10px] uppercase tracking-[.18em]">
            <span>{x}</span>
            <span className="text-gold">{profile[i]}</span>
          </div>
          <div className="h-1 bg-ivory/10">
            <div
              className="h-full bg-gold"
              style={{ width: `${profile[i]}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
