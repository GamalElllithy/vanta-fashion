
import { useState } from "react";
import { Plus, X } from "lucide-react";
import TLink from "./TLink";
import { Look, byId, fmt } from "@/lib/data";
import { useStore } from "@/lib/store";

export default function ShoppableImage({ look, className = "", hotspots = true }: { look: Look; className?: string; hotspots?: boolean }) {
  const [open, setOpen] = useState<string | null>(null);
  const { add, setCart } = useStore();
  const p = open ? byId(open) : null;
  const h = look.hot.find((x) => x.id === open);
  const flip = h ? h.x > 55 : false;
  return (
    <div className={`relative ${className}`}>
      <img loading="lazy" decoding="async" src={look.image} alt={look.title} className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: look.pos }} />
      {hotspots && look.hot.map((x, i) => (
        <button key={x.id} aria-label={`Shop ${byId(x.id)?.name}`} className="hot" style={{ left: `${x.x}%`, top: `${x.y}%` }} onClick={(e) => { e.stopPropagation(); setOpen(open === x.id ? null : x.id); }}>
          {open === x.id ? <X size={16} /> : <Plus size={17} />}{i < 0 && null}
        </button>
      ))}
      {p && h && (
        <div className="absolute z-10 w-[240px] bg-chalk text-ink p-3 shadow-2xl fade-in" style={{ left: `${h.x}%`, top: `${h.y}%`, transform: `translate(${flip ? "calc(-100% - 28px)" : "28px"}, -50%)` }} onClick={(e) => e.stopPropagation()}>
          <div className="flex gap-3">
            <div className="ph w-16 aspect-[3/4] shrink-0"><img loading="lazy" decoding="async" src={p.colors[0].images[0]} alt="" /></div>
            <div className="flex flex-col justify-between"><div><div className="text-sm font-semibold leading-tight">{p.name}</div><div className="text-xs opacity-60 mt-1">{fmt(p.price)}</div></div>
              <TLink href={`/product/${p.slug}`} className="eyebrow text-[10px] link-u w-fit">View piece</TLink></div>
          </div>
          <button className="btn w-full mt-3 !py-3 !text-[10px]" onClick={() => { const size = p.sizes.find((s) => !p.soldOut.includes(s) && (s === "M" || s === "One size")) ?? p.sizes.find((s) => !p.soldOut.includes(s))!; add(p.id, p.colors[0].name, size); setCart(true); setOpen(null); }}>Quick add</button>
        </div>
      )}
    </div>
  );
}
