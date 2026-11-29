
import { X, Minus, Plus } from "lucide-react";
import TLink from "./TLink";
import { useStore, totals, useReady, FREE_SHIP } from "@/lib/store";
import { byId, fmt } from "@/lib/data";
import { useKey, useLockScroll } from "@/lib/motion";

export default function CartDrawer() {
  const { cart, cartOpen, setCart, setQty, remove } = useStore();
  const ready = useReady();
  const t = totals(ready ? cart : []);
  useKey("Escape", () => setCart(false), cartOpen);
  useLockScroll(cartOpen);
  const left = Math.max(0, FREE_SHIP - t.subtotal);
  return (
    <>
      <div className={`fixed inset-0 z-[60] bg-ink/50 backdrop-blur-[2px] transition-opacity duration-500 ${cartOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`} onClick={() => setCart(false)} />
      <aside aria-label="Shopping bag" className={`fixed top-0 right-0 bottom-0 z-[61] w-full max-w-[460px] bg-chalk flex flex-col transition-transform duration-700 ease-[cubic-bezier(.7,0,.2,1)] ${cartOpen ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex items-center justify-between px-7 h-[68px] border-b border-ink/10">
          <span className="eyebrow">Bag ({t.count})</span>
          <button onClick={() => setCart(false)} aria-label="Close bag"><X size={21} /></button>
        </div>
        <div className="px-7 py-4 border-b border-ink/10 text-xs">
          {t.subtotal === 0 ? "Free shipping on orders over $300." : left > 0 ? <>Add <b>{fmt(left)}</b> for free shipping.</> : <b>You have free shipping.</b>}
          <div className="h-[3px] bg-ink/10 mt-3"><div className="h-full bg-ink transition-all duration-700" style={{ width: `${Math.min(100, (t.subtotal / FREE_SHIP) * 100)}%` }} /></div>
        </div>
        <div className="flex-1 overflow-auto px-7" data-lenis-prevent>
          {ready && cart.length === 0 && (
            <div className="py-20 text-center">
              <div className="mega text-5xl mb-4">Empty.</div>
              <p className="text-sm opacity-60 mb-8">Your bag has nothing in it yet.</p>
              <TLink href="/collections/all" onClick={() => setCart(false)} className="btn">Shop the collection</TLink>
            </div>
          )}
          {ready && cart.map((i) => {
            const p = byId(i.id)!; const c = p.colors.find((x) => x.name === i.color) ?? p.colors[0];
            return (
              <div key={i.key} className="flex gap-4 py-5 border-b border-ink/10 fade-in">
                <div className="ph w-24 aspect-[3/4] shrink-0"><img loading="lazy" decoding="async" src={c.images[0]} alt="" /></div>
                <div className="flex-1 flex flex-col">
                  <div className="flex justify-between gap-3"><TLink href={`/product/${p.slug}`} onClick={() => setCart(false)} className="text-sm font-semibold">{p.name}</TLink><span className="text-sm">{fmt(p.price * i.qty)}</span></div>
                  <div className="text-xs opacity-60 mt-1">{i.color} / {i.size}</div>
                  <div className="mt-auto flex items-center justify-between">
                    <div className="flex items-center border border-ink/25">
                      <button className="w-8 h-8 grid place-items-center" aria-label="Decrease" onClick={() => setQty(i.key, i.qty - 1)}><Minus size={13} /></button>
                      <span className="w-7 text-center text-sm">{i.qty}</span>
                      <button className="w-8 h-8 grid place-items-center" aria-label="Increase" onClick={() => setQty(i.key, i.qty + 1)}><Plus size={13} /></button>
                    </div>
                    <button className="text-xs underline opacity-60" onClick={() => remove(i.key)}>Remove</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {ready && cart.length > 0 && (
          <div className="px-7 py-6 border-t border-ink/10 bg-chalk">
            <div className="flex justify-between text-sm mb-1"><span>Subtotal</span><span>{fmt(t.subtotal)}</span></div>
            <div className="flex justify-between text-sm mb-4 opacity-60"><span>Shipping</span><span>{t.shipping ? fmt(t.shipping) : "Free"}</span></div>
            <div className="flex justify-between font-semibold text-lg mb-5"><span>Total</span><span>{fmt(t.total)}</span></div>
            <div className="grid grid-cols-2 gap-3">
              <TLink href="/cart" onClick={() => setCart(false)} className="btn btn-ghost">View bag</TLink>
              <TLink href="/checkout" onClick={() => setCart(false)} className="btn">Checkout</TLink>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
