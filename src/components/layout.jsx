import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { HiBars3, HiOutlineShoppingBag, HiXMark } from "react-icons/hi2";
import { useCartStore } from "../store/stores";
import { useFinePointer } from "../hooks/usePointerType";
const links = [
  ["Collections", "/collections/ascension"],
  ["Discovery Kit", "/discovery-kit"],
  ["Scent Finder", "/quiz"],
  ["Archive", "/archive"],
  ["Our House", "/about"],
];
export function Navbar() {
  const [open, setOpen] = useState(false),
    items = useCartStore((s) => s.items),
    loc = useLocation();
  useEffect(() => setOpen(false), [loc]);
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-ivory/10 bg-obsidian/85 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        <button
          aria-label="Open menu"
          className="lg:hidden"
          onClick={() => setOpen(true)}
        >
          <HiBars3 size={24} />
        </button>
        <Link to="/" className="font-display text-2xl tracking-[.3em]">
          SAAR
        </Link>
        <div className="hidden items-center gap-7 lg:flex">
          {links.map(([x, to]) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `text-[10px] uppercase tracking-[.18em] transition hover:text-gold ${isActive ? "text-gold" : "text-ivory/70"}`
              }
            >
              {x}
            </NavLink>
          ))}
        </div>
        <Link
          to="/cart"
          aria-label={`Cart with ${items.length} items`}
          className="relative"
        >
          <HiOutlineShoppingBag size={21} />
          {items.length > 0 && (
            <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-gold text-[9px] text-obsidian">
              {items.length}
            </span>
          )}
        </Link>
      </nav>
      {open && (
        <div className="fixed inset-0 z-50 min-h-screen bg-obsidian p-6 lg:hidden">
          <button
            aria-label="Close menu"
            className="ml-auto block"
            onClick={() => setOpen(false)}
          >
            <HiXMark size={28} />
          </button>
          <div className="mt-16 flex flex-col gap-8">
            {links.map(([x, to]) => (
              <Link className="font-display text-4xl" key={to} to={to}>
                {x}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
export function Footer() {
  return (
    <footer className="border-t border-ivory/10 px-5 py-16">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row">
        <div>
          <p className="font-display text-4xl tracking-[.25em]">SAAR</p>
          <p className="mt-3 text-xs text-ivory/70">
            House of Identity · New Delhi
          </p>
        </div>
        <p className="max-w-sm text-sm leading-7 text-ivory/70">
          Fragrance is not decoration. It is evidence of the person you chose to
          become.
          
        </p>
      </div>
    </footer>
  );
}
export function CursorDot() {
  const fine = useFinePointer(),
    [p, setP] = useState({ x: -20, y: -20 });
  useEffect(() => {
    if (!fine) return;
    const move = (e) => setP({ x: e.clientX, y: e.clientY });
    addEventListener("pointermove", move);
    return () => removeEventListener("pointermove", move);
  }, [fine]);
  return fine ? (
    <div
      className="pointer-events-none fixed z-[100] h-2 w-2 rounded-full bg-gold mix-blend-difference"
      style={{ transform: `translate3d(${p.x - 4}px,${p.y - 4}px,0)` }}
    />
  ) : null;
}
