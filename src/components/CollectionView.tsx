
import { useMemo, useState } from "react";
import { SlidersHorizontal, Search, X } from "lucide-react";
import ProductCard from "./ProductCard";
import Split from "./Split";
import { PRODUCTS, CATS, COLLECTIONS, FAMILY_HEX, img } from "@/lib/data";
import TLink from "./TLink";

const SIZES = ["XS", "S", "M", "L", "XL"];
const INTRO: Record<string, { t: string; d: string; i: string; pos: string }> = {
  all: { t: "Shop all", d: "Every piece from the three collections.", i: img("24"), pos: "50% 30%" },
  new: { t: "New in", d: "The newest pieces, straight from the current drop.", i: img("05"), pos: "50% 40%" },
  women: { t: "Women", d: "Coats, dresses and quiet tailoring.", i: img("08"), pos: "50% 40%" },
  men: { t: "Men", d: "Suits, leather and clean outerwear.", i: img("26"), pos: "50% 25%" },
  streetwear: { t: "Street Culture", d: "Puffers, track sets and cargo in formal fabric.", i: img("02"), pos: "50% 35%" },
  essentials: { t: "Essentials", d: "Tees, knits and the basics we wear every day.", i: img("14"), pos: "50% 30%" },
};

export default function CollectionView({ slug }: { slug: string }) {
  const intro = INTRO[slug] ?? INTRO.all;
  const base = useMemo(() => PRODUCTS.filter((p) => (slug === "all" ? true : slug === "new" ? p.isNew || p.collection === 3 : p.cat === slug)), [slug]);
  const [cats, setCats] = useState<string[]>([]);
  const [fams, setFams] = useState<string[]>([]);
  const [sizes, setSizes] = useState<string[]>([]);
  const [cols, setCols] = useState<number[]>([]);
  const [max, setMax] = useState(1000);
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("featured");
  const [panel, setPanel] = useState(false);
  const tgl = <T,>(arr: T[], v: T, set: (a: T[]) => void) => set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
  const families = useMemo(() => Array.from(new Set(base.flatMap((p) => p.colors.map((c) => c.family)))), [base]);
  const list = useMemo(() => {
    let l = base.filter((p) =>
      (!cats.length || cats.includes(p.cat)) && (!fams.length || p.colors.some((c) => fams.includes(c.family))) &&
      (!sizes.length || sizes.some((s) => p.sizes.includes(s) && !p.soldOut.includes(s))) && (!cols.length || cols.includes(p.collection)) &&
      p.price <= max && (!q || (p.name + p.cat + p.colors.map((c) => c.name).join(" ")).toLowerCase().includes(q.toLowerCase())));
    if (sort === "low") l = [...l].sort((a, b) => a.price - b.price);
    if (sort === "high") l = [...l].sort((a, b) => b.price - a.price);
    if (sort === "new") l = [...l].sort((a, b) => b.collection - a.collection);
    return l;
  }, [base, cats, fams, sizes, cols, max, q, sort]);
  const active = cats.length + fams.length + sizes.length + cols.length + (max < 1000 ? 1 : 0) + (q ? 1 : 0);
  const reset = () => { setCats([]); setFams([]); setSizes([]); setCols([]); setMax(1000); setQ(""); };

  const Filters = (
    <div className="flex flex-col gap-9">
      <div className="relative"><Search size={15} className="absolute left-0 top-4 opacity-50" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search this collection" className="field !pl-7" /></div>
      {slug === "all" && <div><div className="eyebrow mb-4">Type</div><div className="flex flex-wrap gap-2">{CATS.map((c) => <button key={c.id} onClick={() => tgl(cats, c.id, setCats)} className={`chip ${cats.includes(c.id) ? "on" : ""}`}>{c.label}</button>)}</div></div>}
      <div><div className="eyebrow mb-4 flex justify-between"><span>Price</span><span className="opacity-60">Up to ${max}</span></div><input type="range" min={100} max={1000} step={10} value={max} onChange={(e) => setMax(+e.target.value)} aria-label="Maximum price" /></div>
      <div><div className="eyebrow mb-4">Colour</div><div className="flex flex-wrap gap-3">{families.map((f) => <button key={f} onClick={() => tgl(fams, f, setFams)} title={f} aria-label={f} aria-pressed={fams.includes(f)} className={`w-8 h-8 rounded-full p-[3px] border-2 transition-all ${fams.includes(f) ? "border-ink scale-110" : "border-transparent"}`}><span className="block w-full h-full rounded-full border border-ink/20" style={{ background: FAMILY_HEX[f] }} /></button>)}</div></div>
      <div><div className="eyebrow mb-4">Size</div><div className="flex flex-wrap gap-2">{SIZES.map((s) => <button key={s} onClick={() => tgl(sizes, s, setSizes)} className={`chip ${sizes.includes(s) ? "on" : ""}`}>{s}</button>)}</div></div>
      <div><div className="eyebrow mb-4">Collection</div><div className="flex flex-col gap-3">{COLLECTIONS.map((c) => <label key={c.id} className="flex items-center gap-3 text-sm cursor-pointer"><input type="checkbox" checked={cols.includes(c.id)} onChange={() => tgl(cols, c.id, setCols)} className="accent-black w-4 h-4" /><span className="w-3 h-3 rounded-full" style={{ background: c.accent }} />{c.no} · {c.name}</label>)}</div></div>
      {active > 0 && <button className="eyebrow underline w-fit" onClick={reset}>Clear all filters</button>}
    </div>
  );
  return (
    <div>
      <section className="relative pt-[68px] bg-ink text-chalk dark overflow-hidden">
        <div className="absolute inset-0"><img loading="lazy" decoding="async" src={intro.i} alt="" className="w-full h-full object-cover opacity-70" style={{ objectPosition: intro.pos }} /><div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/50 to-ink/10" /></div>
        <div className="relative min-h-[46vh] md:min-h-[52vh] flex">
          <div className="wrap flex flex-col justify-end pb-10 md:pb-14 pt-24">
            <div className="eyebrow mb-5 opacity-60">VANTA / {intro.t}</div>
            <Split as="h1" className="mega text-[19vw] md:text-[10vw]" text={intro.t} />
            <p className="mt-6 max-w-sm opacity-70 text-sm">{intro.d}</p>
          </div>
        </div>
      </section>
      <section className="wrap py-10 md:py-16">
        <div className="flex items-center justify-between mb-8 gap-4">
          <div className="text-sm opacity-60" aria-live="polite">{list.length} {list.length === 1 ? "piece" : "pieces"}</div>
          <div className="flex gap-4 items-center">
            <button className="lg:hidden eyebrow flex items-center gap-2 border border-ink/30 px-4 py-3" onClick={() => setPanel(true)}><SlidersHorizontal size={14} /> Filters{active ? ` (${active})` : ""}</button>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="eyebrow bg-transparent border border-ink/30 px-4 py-3 outline-none" aria-label="Sort">
              <option value="featured">Featured</option><option value="new">Newest collection</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option>
            </select>
          </div>
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[260px_minmax(0,1fr)] gap-12">
          <aside className="hidden lg:block sticky top-24 self-start max-h-[calc(100vh-120px)] overflow-auto pr-2" data-lenis-prevent>{Filters}</aside>
          <div>
            {list.length === 0 ? (
              <div className="py-24 text-center"><div className="mega text-6xl mb-4">Nothing here.</div><p className="opacity-60 mb-6">No pieces match those filters.</p><button className="btn" onClick={reset}>Clear filters</button></div>
            ) : (
              <div className="grid grid-cols-2 xl:grid-cols-3 gap-x-4 md:gap-x-6 gap-y-10 md:gap-y-14">
                {list.map((p, i) => <div key={p.id} className={i % 7 === 3 ? "xl:mt-12" : ""}><ProductCard p={p} i={i} /></div>)}
              </div>
            )}
          </div>
        </div>
      </section>
      <div className={`fixed inset-0 z-[65] lg:hidden transition-opacity ${panel ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
        <div className="absolute inset-0 bg-ink/50" onClick={() => setPanel(false)} />
        <div className={`absolute left-0 top-0 bottom-0 w-[88%] max-w-sm bg-chalk p-7 overflow-auto transition-transform duration-500 ${panel ? "translate-x-0" : "-translate-x-full"}`} data-lenis-prevent>
          <div className="flex justify-between mb-8"><span className="eyebrow">Filters</span><button onClick={() => setPanel(false)} aria-label="Close"><X /></button></div>
          {Filters}
          <button className="btn w-full mt-10" onClick={() => setPanel(false)}>Show {list.length} pieces</button>
        </div>
      </div>
    </div>
  );
}
