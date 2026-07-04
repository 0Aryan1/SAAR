import { create } from "zustand";
export const useCartStore = create((set) => ({
  items: [],
  add: (item) =>
    set((s) => {
      const found = s.items.find((x) => x.key === item.key);
      return {
        items: found
          ? s.items.map((x) =>
              x.key === item.key
                ? { ...x, quantity: x.quantity + item.quantity }
                : x,
            )
          : [...s.items, item],
      };
    }),
  remove: (key) =>
    set((s) => ({ items: s.items.filter((x) => x.key !== key) })),
  setQuantity: (key, quantity) =>
    set((s) => ({
      items: s.items.map((x) =>
        x.key === key ? { ...x, quantity: Math.max(1, quantity) } : x,
      ),
    })),
  clear: () => set({ items: [] }),
}));
export const useQuizStore = create((set) => ({
  answers: {},
  setAnswer: (id, value) =>
    set((s) => ({ answers: { ...s.answers, [id]: value } })),
  reset: () => set({ answers: {} }),
}));
export const useUserStore = create((set) => ({
  loggedIn: true,
  bottles: 5,
  toggle: () => set((s) => ({ loggedIn: !s.loggedIn })),
}));
