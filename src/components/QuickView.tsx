
import { useState, useEffect } from "react";
import { X } from "lucide-react";
import TLink from "./TLink";
import { useQV } from "./ProductCard";
import { byId, fmt } from "@/lib/data";
import { useStore } from "@/lib/store";
import { useKey, useLockScroll } from "@/lib/motion";

export default function QuickView() {
  const { id, open } = useQV();
  const p = id ? byId(id) : null;
  const { add, setCart } = useStore();
  const [ci, setCi] = useState(0);
  const [size, setSize] = useState("");
  const [warn, setWarn] = useState(false);
  useEffect(() => { setCi(0); setSize(""); setWarn(false); }, [id]);
  useKey("Escape", () => open(null), !!p);
  useLockScroll(!!p);
  if (!p) return null;
  const c = p.colors[ci];
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-3 md:p-10" role="dialog" aria-label={`Quick view ${p.name}`}>
      <div className="absolute inset-0 bg-ink/60 backdrop-blur-sm fade-in" onClick={() => open(null)} />
      <div className="relative bg-chalk w-full max-w-5xl max-h-full overflow-auto md:grid md:grid-cols-2 fade-in" data-lenis-prevent>
        <button className="absolute right-4 top-4 z-10 w-10 h-10 grid place-items-center bg-chalk rounded-full" onClick={() => open(null)} aria-label="Close"><X size={20} /></button>
        <div className="ph aspect-[4/5] md:aspect-auto md:min-h-[560px]"><img loading="lazy" decoding="async" src={c.images[0]} alt={p.name} /></div>
        <div className="p-7 md:p-10 flex flex-col">
          <div className="eyebrow opacity-60 mb-3">{p.cat === "streetwear" ? "Street Culture" : p.cat}</div>
          <h3 className="mega text-4xl md:text-5xl mb-3">{p.name}</h3>
          <div className="text-lg font-semibold mb-5">{fmt(p.price)}</div>
          <p className="text-sm leading-relaxed opacity-75 mb-6">{p.tagline}</p>
          <div className="eyebrow mb-3">Colour: <span className="opacity-60">{c.name}</span></div>
          <div className="flex gap-2 mb-6">{p.colors.map((x, i) => <button key={x.name} onClick={() => setCi(i)} aria-label={x.name} className={`w-8 h-8 rounded-full border-2 ${i === ci ? "border-ink" : "border-transparent"} p-0.5`}><span className="block w-full h-full rounded-full border border-ink/20" style={{ background: x.hex }} /></button>)}</div>
          <div className="eyebrow mb-3">Size {warn && <span className="err inline ml-2">Select a size</span>}</div>
          <div className="flex flex-wrap gap-2 mb-8">{p.sizes.map((s) => <button key={s} disabled={p.soldOut.includes(s)} onClick={() => { setSize(s); setWarn(false); }} className={`chip ${size === s ? "on" : ""}`}>{s}</button>)}</div>
          <div className="mt-auto flex gap-3 flex-wrap">
            <button className="btn flex-1" onClick={() => { if (!size) return setWarn(true); add(p.id, c.name, size); open(null); setCart(true); }}>Add to bag</button>
            <TLink href={`/product/${p.slug}`} onClick={() => open(null)} className="btn btn-ghost">Full details</TLink>
          </div>
        </div>
      </div>
    </div>
  );
}
