import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { HiArrowRight } from "react-icons/hi2";
export function Button({ to, children, className = "", ...p }) {
  const C = to ? Link : "button";
  return (
    <C
      to={to}
      className={`inline-flex items-center justify-center gap-3 bg-gold px-6 py-3 text-xs font-semibold uppercase tracking-[.18em] text-obsidian transition hover:bg-ivory ${className}`}
      {...p}
    >
      {children}
      <HiArrowRight />
    </C>
  );
}
export function Eyebrow({ children }) {
  return (
    <p className="mb-5 text-[10px] uppercase tracking-widest2 text-gold">
      {children}
    </p>
  );
}
export function Reveal({ children, className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65 }}
    >
      {children}
    </motion.div>
  );
}
export function Bottle({
  name = "SAAR",
  tone = "#3f3028",
  engraving = "",
  small = false,
}) {
  return (
    <div
      className={`bottle relative mx-auto ${small ? "h-52 w-32" : "h-[420px] w-64"}`}
      aria-label={`${name} fragrance bottle`}
      role="img"
    >
      <div className="absolute left-1/2 top-0 h-[12%] w-[38%] -translate-x-1/2 border border-gold/40 bg-charcoal" />
      <div
        className="absolute bottom-0 left-0 right-0 top-[10%] overflow-hidden rounded-t-[28%] border border-gold/40"
        style={{
          background: `radial-gradient(circle at 50% 25%,${tone},#0b0b0b 72%)`,
        }}
      >
        <div className="absolute inset-x-4 top-[42%] border-y border-gold/30 py-5 text-center">
          <span className="font-display text-3xl tracking-[.25em]">SAAR</span>
          <p className="mt-2 text-[8px] uppercase tracking-[.3em] text-ivory/70">
            {name}
          </p>
          {engraving && (
            <p className="mt-3 font-display text-sm italic text-gold">
              {engraving}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
