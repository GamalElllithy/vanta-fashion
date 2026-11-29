
import { useEffect, useMemo, useRef, useState } from "react";
import { X, Search } from "lucide-react";
import TLink from "./TLink";
import { useStore } from "@/lib/store";
import { PRODUCTS, fmt } from "@/lib/data";
import { useKey, useLockScroll } from "@/lib/motion";

export default function SearchOverlay() {
  const { searchOpen, setSearch } = useStore();
  const [q, setQ] = useState("");
  const ref = useRef<HTMLInputElement>(null);
  useKey("Escape", () => setSearch(false), searchOpen);
  useLockScroll(searchOpen);
  useEffect(() => { if (searchOpen) setTimeout(() => ref.current?.focus(), 350); else setQ(""); }, [searchOpen]);
  const res = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return [];
    return PRODUCTS.filter((p) => [p.name, p.cat, p.tagline, ...p.colors.map((c) => c.name + " " + c.family), ...p.fabric].join(" ").toLowerCase().includes(s));
  }, [q]);
  return (
    <div className={`fixed inset-0 z-[80] bg-ink text-chalk dark transition-transform duration-700 ease-[cubic-bezier(.7,0,.2,1)] ${searchOpen ? "translate-y-0" : "-translate-y-full"}`} role="dialog" aria-label="Search">
      <div className="wrap h-[68px] flex items-center justify-between"><span className="eyebrow">Search</span><button onClick={() => setSearch(false)} aria-label="Close search"><X size={22} /></button></div>
      <div className="wrap pt-6 md:pt-12 h-[calc(100%-68px)] overflow-auto pb-10" data-lenis-prevent>
        <div className="flex items-center gap-4 border-b border-chalk/30 pb-3"><Search size={28} /><input ref={ref} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search the collection" className="bg-transparent outline-none w-full mega text-4xl md:text-7xl placeholder:text-chalk/25" /></div>
        {!q && <div className="mt-10 flex flex-wrap gap-3">{["Coat", "Leather", "Suit", "Yellow", "Wool", "Black", "Dress", "Tee"].map((t) => <button key={t} className="chip" onClick={() => setQ(t)}>{t}</button>)}</div>}
        {q && res.length === 0 && <p className="mt-10 font-display text-3xl opacity-60">Nothing found for "{q}".</p>}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-5 mt-10">
          {res.map((p) => (
            <TLink key={p.id} href={`/product/${p.slug}`} onClick={() => setSearch(false)} className="group fade-in">
              <div className="ph aspect-[3/4] mb-3"><img loading="lazy" decoding="async" src={p.colors[0].images[0]} alt={p.name} className="group-hover:scale-105 transition-transform duration-1000" /></div>
              <div className="text-sm font-semibold">{p.name}</div><div className="text-xs opacity-60">{fmt(p.price)}</div>
            </TLink>
          ))}
        </div>
      </div>
    </div>
  );
}
