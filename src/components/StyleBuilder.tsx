
import { useState } from "react";
import { Shuffle, X } from "lucide-react";
import Split from "./Split";
import { PRODUCTS, Slot, fmt, COLLECTIONS, Product } from "@/lib/data";
import { useStore } from "@/lib/store";
import TLink from "./TLink";

const SLOTS: { id: Slot; label: string }[] = [{ id: "outerwear", label: "Outerwear" }, { id: "top", label: "Top or full look" }, { id: "bottom", label: "Bottom" }, { id: "extras", label: "Footwear and extras" }];
const START: Record<Slot, string | null> = { outerwear: "oxblood-wool-coat", top: "heavy-tee", bottom: "wide-stripe-trouser", extras: "court-sneaker" };
const ds = (x: Product) => x.sizes.find((s) => (s === "M" || s === "One size") && !x.soldOut.includes(s)) ?? x.sizes.find((s) => !x.soldOut.includes(s)) ?? x.sizes[0];

export default function StyleBuilder() {
  const [sel, setSel] = useState<Record<Slot, string | null>>(START);
  const [slot, setSlot] = useState<Slot>("outerwear");
  const { add, setCart } = useStore();
  const chosen = SLOTS.map((s) => sel[s.id] ? PRODUCTS.find((p) => p.id === sel[s.id])! : null);
  const total = chosen.reduce((a, p) => a + (p?.price ?? 0), 0);
  const count = chosen.filter(Boolean).length;
  const shuffle = () => { const o: any = {}; SLOTS.forEach((s) => { const pool = PRODUCTS.filter((p) => p.slot === s.id); o[s.id] = pool[Math.floor(Math.random() * pool.length)].id; }); setSel(o); };
  const pool = PRODUCTS.filter((p) => p.slot === slot);
  const frame = (i: number, cls: string) => {
    const p = chosen[i];
    return (
      <div className={`ph ${cls} transition-all duration-700`} key={SLOTS[i].id}>
        {p ? <img loading="lazy" decoding="async" key={p.id} src={p.colors[0].images[0]} alt={p.name} className="fade-in" /> : <div className="absolute inset-0 grid place-items-center eyebrow opacity-40 text-center p-4">{SLOTS[i].label}<br />empty</div>}
        <div className="absolute left-2 bottom-2 eyebrow text-[9px] bg-chalk/90 px-2 py-1">{SLOTS[i].label}</div>
        {p && <button className="absolute right-2 top-2 w-7 h-7 grid place-items-center bg-chalk rounded-full" aria-label={`Remove ${p.name}`} onClick={() => setSel({ ...sel, [SLOTS[i].id]: null })}><X size={14} /></button>}
      </div>
    );
  };
  return (
    <div className="pt-[68px]">
      <section className="wrap pt-16 md:pt-24 pb-10">
        <div className="eyebrow opacity-60 mb-5">Style Builder</div>
        <Split as="h1" className="mega text-[17vw] md:text-[9vw]" text="Build your look." />
        <p className="max-w-md mt-6 opacity-70 text-sm">Choose a piece for each slot and see the outfit come together. Add the whole look to your bag in one tap.</p>
      </section>
      <section className="wrap grid lg:grid-cols-[1.1fr_1fr] gap-10 pb-10">
        <div className="bg-ink dark p-4 md:p-8 lg:sticky lg:top-24 self-start">
          <div className="grid grid-cols-2 gap-3 md:gap-4">
            <div className="flex flex-col gap-3 md:gap-4">{frame(0, "aspect-[3/4]")}{frame(2, "aspect-[4/5]")}</div>
            <div className="flex flex-col gap-3 md:gap-4 mt-8 md:mt-14">{frame(1, "aspect-[4/5]")}{frame(3, "aspect-[3/4]")}</div>
          </div>
          <div className="flex items-end justify-between text-chalk mt-6 flex-wrap gap-4">
            <div><div className="eyebrow opacity-60 mb-1">{count} pieces</div><div className="mega text-5xl md:text-6xl">{fmt(total)}</div></div>
            <div className="flex gap-3"><button className="btn btn-ghost !text-chalk" onClick={shuffle}><Shuffle size={14} /> Surprise me</button><button className="btn !bg-accent !text-ink !border-accent hover:!bg-chalk" disabled={!count} onClick={() => { chosen.forEach((p) => p && add(p.id, p.colors[0].name, ds(p))); setCart(true); }}>Add look to bag</button></div>
          </div>
        </div>
        <div>
          <div className="flex gap-2 flex-wrap mb-8">{SLOTS.map((s) => <button key={s.id} onClick={() => setSlot(s.id)} className={`chip ${slot === s.id ? "on" : ""}`}>{s.label}</button>)}</div>
          <div className="grid grid-cols-3 gap-3 md:gap-4">
            {pool.map((p) => { const on = sel[slot] === p.id; return (
              <button key={p.id} onClick={() => setSel({ ...sel, [slot]: on ? null : p.id })} className="text-left group" aria-pressed={on}>
                <div className={`ph aspect-[3/4] outline outline-2 outline-offset-2 transition-all ${on ? "outline-ink" : "outline-transparent"}`}><img loading="lazy" decoding="async" src={p.colors[0].images[0]} alt={p.name} className="group-hover:scale-105 transition-transform duration-700" /></div>
                <div className="text-xs font-semibold mt-2 leading-tight">{p.name}</div><div className="text-xs opacity-60">{fmt(p.price)}</div>
              </button>); })}
          </div>
          <p className="text-xs opacity-60 mt-8">Sizes default to M (or one size). Change them in the bag or on each product page. <TLink href="/lookbook" className="underline">See the shoppable lookbook</TLink> for looks styled by us.</p>
        </div>
      </section>
    </div>
  );
}
