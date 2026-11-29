
import { Minus, Plus } from "lucide-react";
import TLink from "./TLink";
import ProductCard from "./ProductCard";
import { useStore, totals, useReady, FREE_SHIP } from "@/lib/store";
import { byId, fmt, PRODUCTS } from "@/lib/data";
export default function CartView() {
  const { cart, setQty, remove, recent } = useStore(); const ready = useReady();
  const items = ready ? cart : []; const t = totals(items);
  const rec = (ready ? recent : []).map((id) => PRODUCTS.find((p) => p.id === id)!).filter(Boolean).slice(0, 4);
  return (
    <div className={`pt-[68px] wrap ${ready && items.length === 0 ? "" : "min-h-[80vh]"}`}>
      <div className={`pt-16 md:pt-24 ${ready && items.length === 0 ? "pb-6" : "pb-12"}`}><div className="eyebrow opacity-60 mb-5">{t.count} {t.count === 1 ? "item" : "items"}</div><h1 className="mega text-[20vw] md:text-[11vw]">Your bag</h1></div>
      {ready && items.length === 0 ? (
        <div className="pb-20"><p className="font-display text-3xl mb-8">Your bag is empty.</p><TLink href="/collections/all" className="btn">Shop the collection</TLink></div>
      ) : (
        <div className="grid lg:grid-cols-[1.7fr_1fr] gap-14">
          <div className="border-t border-ink/20">
            {items.map((i) => { const p = byId(i.id)!; const c = p.colors.find((x) => x.name === i.color) ?? p.colors[0]; return (
              <div key={i.key} className="flex gap-5 md:gap-8 py-7 border-b border-ink/15 fade-in">
                <TLink href={`/product/${p.slug}`} className="ph w-28 md:w-40 aspect-[3/4] shrink-0"><img loading="lazy" decoding="async" src={c.images[0]} alt={p.name} /></TLink>
                <div className="flex-1 flex flex-col">
                  <div className="flex justify-between gap-4"><TLink href={`/product/${p.slug}`} className="font-display text-2xl md:text-3xl link-u">{p.name}</TLink><span className="font-semibold">{fmt(p.price * i.qty)}</span></div>
                  <div className="text-sm opacity-60 mt-2">{i.color} / {i.size} · {fmt(p.price)} each</div>
                  <div className="mt-auto flex items-center justify-between pt-6">
                    <div className="flex items-center border border-ink/25"><button aria-label="Decrease" className="w-10 h-10 grid place-items-center" onClick={() => setQty(i.key, i.qty - 1)}><Minus size={14} /></button><span className="w-9 text-center">{i.qty}</span><button aria-label="Increase" className="w-10 h-10 grid place-items-center" onClick={() => setQty(i.key, i.qty + 1)}><Plus size={14} /></button></div>
                    <button className="text-sm underline opacity-60" onClick={() => remove(i.key)}>Remove</button>
                  </div>
                </div>
              </div>); })}
          </div>
          <aside className="lg:sticky lg:top-24 self-start bg-ink text-chalk dark p-8 md:p-10">
            <div className="eyebrow mb-8">Order summary</div>
            <div className="flex justify-between mb-3"><span className="opacity-70">Subtotal</span><span>{fmt(t.subtotal)}</span></div>
            <div className="flex justify-between mb-3"><span className="opacity-70">Shipping</span><span>{t.shipping ? fmt(t.shipping) : "Free"}</span></div>
            {t.subtotal < FREE_SHIP && <div className="text-xs opacity-60 mb-3">Add {fmt(FREE_SHIP - t.subtotal)} more for free shipping.</div>}
            <div className="line my-6" /><div className="flex justify-between items-baseline mb-8"><span className="eyebrow">Total</span><span className="mega text-5xl">{fmt(t.total)}</span></div>
            <TLink href="/checkout" className="btn w-full !bg-accent !text-ink !border-accent hover:!bg-chalk">Checkout</TLink>
            <TLink href="/collections/all" className="block text-center eyebrow link-u mt-6 w-full">Continue shopping</TLink>
          </aside>
        </div>
      )}
      {rec.length > 0 && <div className="py-24"><div className="eyebrow opacity-60 mb-8">Recently viewed</div><div className="grid grid-cols-2 md:grid-cols-4 gap-6">{rec.map((p, i) => <ProductCard key={p.id} p={p} i={i} />)}</div></div>}
    </div>
  );
}
