
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useEffect, useState } from "react";
import { byId, PRODUCTS } from "./data";

export type CartItem = { key: string; id: string; color: string; size: string; qty: number };
export type Order = { number: string; items: CartItem[]; subtotal: number; shipping: number; total: number; name: string; email: string; city: string; date: string; method: string };
type S = {
  cart: CartItem[]; wishlist: string[]; recent: string[]; variant: Record<string, { color: string; size: string }>; order: Order | null;
  cartOpen: boolean; searchOpen: boolean;
  add: (id: string, color: string, size: string, qty?: number) => void;
  setQty: (key: string, qty: number) => void; remove: (key: string) => void; clear: () => void;
  toggleWish: (id: string) => void; view: (id: string) => void; setVariant: (id: string, v: { color?: string; size?: string }) => void;
  setCart: (o: boolean) => void; setSearch: (o: boolean) => void; setOrder: (o: Order | null) => void;
};
export const useStore = create<S>()(
  persist(
    (set) => ({
      cart: [], wishlist: [], recent: [], variant: {}, order: null, cartOpen: false, searchOpen: false,
      add: (id, color, size, qty = 1) => set((s) => {
        const key = `${id}|${color}|${size}`;
        const ex = s.cart.find((i) => i.key === key);
        return { cart: ex ? s.cart.map((i) => (i.key === key ? { ...i, qty: Math.min(9, i.qty + qty) } : i)) : [...s.cart, { key, id, color, size, qty }] };
      }),
      setQty: (key, qty) => set((s) => ({ cart: qty <= 0 ? s.cart.filter((i) => i.key !== key) : s.cart.map((i) => (i.key === key ? { ...i, qty: Math.min(9, qty) } : i)) })),
      remove: (key) => set((s) => ({ cart: s.cart.filter((i) => i.key !== key) })),
      clear: () => set({ cart: [] }),
      toggleWish: (id) => set((s) => ({ wishlist: s.wishlist.includes(id) ? s.wishlist.filter((x) => x !== id) : [id, ...s.wishlist] })),
      view: (id) => set((s) => ({ recent: [id, ...s.recent.filter((x) => x !== id)].slice(0, 8) })),
      setVariant: (id, v) => set((s) => ({ variant: { ...s.variant, [id]: { ...(s.variant[id] ?? { color: "", size: "" }), ...v } as { color: string; size: string } } })),
      setCart: (o) => set({ cartOpen: o }), setSearch: (o) => set({ searchOpen: o }), setOrder: (o) => set({ order: o }),
    }),
    { name: "vanta-store", skipHydration: true, partialize: (s) => ({ cart: s.cart, wishlist: s.wishlist, recent: s.recent, variant: s.variant, order: s.order }) }
  )
);

/** Rehydrate persisted state on the client only, avoiding SSR hydration mismatch. */
export function useHydrated() {
  const [h, setH] = useState(false);
  useEffect(() => { useStore.persist.rehydrate(); setH(true); }, []);
  return h;
}
export function useReady() {
  const [h, setH] = useState(false);
  useEffect(() => { setH(useStore.persist.hasHydrated()); return useStore.persist.onFinishHydration(() => setH(true)); }, []);
  return h;
}
export const lineTotal = (i: CartItem) => (byId(i.id)?.price ?? 0) * i.qty;
export const totals = (cart: CartItem[]) => {
  const subtotal = cart.reduce((a, i) => a + lineTotal(i), 0);
  const shipping = subtotal === 0 || subtotal >= 300 ? 0 : 18;
  return { subtotal, shipping, total: subtotal + shipping, count: cart.reduce((a, i) => a + i.qty, 0) };
};
export const FREE_SHIP = 300;
export { PRODUCTS };
