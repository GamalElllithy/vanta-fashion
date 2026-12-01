
import { Heart, Eye } from "lucide-react";
import TLink from "./TLink";
import { Product, fmt, COLLECTIONS } from "@/lib/data";
import { useStore, useReady } from "@/lib/store";
import { create } from "zustand";

export const useQV = create<{ id: string | null; open: (id: string | null) => void }>((set) => ({ id: null, open: (id) => set({ id }) }));

export default function ProductCard({ p, i = 0, ratio = "aspect-[3/4]", hover = true }: { p: Product; i?: number; ratio?: string; hover?: boolean }) {
  const { wishlist, toggleWish } = useStore();
  const ready = useReady();
  const open = useQV((s) => s.open);
  const wished = ready && wishlist.includes(p.id);
  const main = p.colors[0].images[0];
  const alt = p.colors[0].images[1] ?? p.colors[1]?.images[0];
  // Single-photo products still get a visible hover state: a close detail crop of the same photo.
  const detail = !alt;
  const col = COLLECTIONS[p.collection - 1];
  return (
    <div className="pcard group relative">
      <TLink href={`/product/${p.slug}`} className="block">
        <div className={`ph ${ratio}`}>
          <img loading="lazy" decoding="async" src={main} alt={p.name} className="pimg" />
          {hover && alt && <img loading="eager" decoding="async" src={alt} alt="" className="alt" />}
          {hover && detail && <img loading="eager" decoding="async" src={main} alt="" className="alt alt-detail" />}
          <div className="absolute left-3 top-3 flex gap-2">
            {p.isNew && <span className="eyebrow bg-ink text-chalk px-2.5 py-1.5 text-[9px]">New</span>}
            {p.soldOut.length >= p.sizes.length && <span className="eyebrow bg-chalk px-2.5 py-1.5 text-[9px]">Sold out</span>}
          </div>
        </div>
      </TLink>
      <button aria-label="Wishlist" onClick={() => toggleWish(p.id)} className="absolute right-3 top-3 w-9 h-9 grid place-items-center rounded-full bg-chalk/90 hover:bg-accent transition-colors">
        <Heart size={16} fill={wished ? "currentColor" : "none"} />
      </button>
      <button onClick={() => open(p.id)} className="absolute left-3 right-3 bottom-[76px] eyebrow text-[10px] bg-chalk/95 py-3 flex items-center justify-center gap-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 max-md:hidden">
        <Eye size={14} /> Quick view
      </button>
      <div className="pt-4 flex justify-between gap-4">
        <div>
          <TLink href={`/product/${p.slug}`} className="text-sm font-semibold link-u">{p.name}</TLink>
          <div className="flex items-center gap-1.5 mt-2">
            {p.colors.map((c) => <span key={c.name} title={c.name} className="w-3 h-3 rounded-full border border-ink/25" style={{ background: c.hex }} />)}
            <span className="text-[11px] opacity-50 ml-1">{col.accentName}</span>
          </div>
        </div>
        <div className="text-sm font-semibold">{fmt(p.price)}</div>
      </div>
    </div>
  );
}
