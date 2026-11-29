
import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { Heart, Plus, Minus, Ruler, Check } from "lucide-react";
import TLink from "./TLink";
import ProductCard from "./ProductCard";
import SizeGuide from "./SizeGuide";
import Viewer, { Pic, picStyle } from "./Viewer";
import { bySlug, completeTheLook, COLLECTIONS, fmt, PRODUCTS } from "@/lib/data";
import { useStore, useReady } from "@/lib/store";

function Acc({ t, children, open }: { t: string; children: React.ReactNode; open?: boolean }) {
  const [o, setO] = useState(!!open);
  return (<div className="border-t border-ink/15"><button className="w-full flex justify-between items-center py-5 eyebrow" onClick={() => setO(!o)} aria-expanded={o}>{t}{o ? <Minus size={15} /> : <Plus size={15} />}</button>
    <div className={`grid transition-all duration-500 ${o ? "grid-rows-[1fr] opacity-100 pb-6" : "grid-rows-[0fr] opacity-0"}`}><div className="overflow-hidden text-sm leading-relaxed opacity-80">{children}</div></div></div>);
}

export default function ProductView({ slug }: { slug: string }) {
  const p = bySlug(slug)!;
  const col = COLLECTIONS[p.collection - 1];
  const { add, setCart, wishlist, toggleWish, view, recent, variant, setVariant } = useStore();
  const ready = useReady();
  const [ci, setCi] = useState(0);
  const [size, setSize] = useState("");
  const [warn, setWarn] = useState(false);
  const [guide, setGuide] = useState(false);
  const [view_, setViewer] = useState<number | null>(null);
  const [added, setAdded] = useState(false);
  const [pick, setPick] = useState<Record<string, string>>({});
  const gal = useRef<HTMLDivElement>(null);
  const look = useMemo(() => completeTheLook(p), [p]);

  useEffect(() => { if (ready) { view(p.id); const v = variant[p.id]; if (v) { const i = p.colors.findIndex((c) => c.name === v.color); if (i >= 0) setCi(i); if (v.size && !p.soldOut.includes(v.size)) setSize(v.size); } } /* eslint-disable-next-line */ }, [ready, p.id]);
  useEffect(() => { setPick(Object.fromEntries(look.map((l) => [l.id, "1"]))); }, [look]);
  useEffect(() => { if (gal.current) gsap.fromTo(gal.current.querySelectorAll(".gimg"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, stagger: 0.08, duration: 0.8, ease: "power3.out" }); }, [ci]);

  const c = p.colors[ci];
  const pics: Pic[] = [
    ...c.images.map((s, i) => ({ src: s, label: i === 0 ? "Front" : "Alternate" })),
    { src: c.images[0], pos: "50% 22%", zoom: 2.3, label: "Detail, neckline" },
    { src: c.images[0], pos: "50% 72%", zoom: 2.3, label: "Detail, hem and fabric" },
  ];
  const wished = ready && wishlist.includes(p.id);
  const unavailable = p.soldOut.length >= p.sizes.length;
  const doAdd = () => {
    if (!size) { setWarn(true); return; }
    add(p.id, c.name, size); setAdded(true); setTimeout(() => setAdded(false), 1800); setCart(true);
  };
  const defaultSize = (x: typeof p) => x.sizes.find((s) => (s === "M" || s === "One size") && !x.soldOut.includes(s)) ?? x.sizes.find((s) => !x.soldOut.includes(s)) ?? x.sizes[0];
  const chosen = look.filter((l) => pick[l.id]);
  const lookTotal = chosen.reduce((a, l) => a + l.price, 0) + p.price;
  const similar = PRODUCTS.filter((x) => x.cat === p.cat && x.id !== p.id).slice(0, 4);
  const recents = (ready ? recent : []).filter((id) => id !== p.id).slice(0, 4).map((id) => PRODUCTS.find((x) => x.id === id)!).filter(Boolean);

  return (
    <div style={{ ["--accent" as any]: col.accent }}>
      <div className="wrap pt-[96px] md:pt-[104px] pb-8 grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[1.35fr_1fr] gap-10 lg:gap-16">
        {/* gallery */}
        <div>
          <div className="eyebrow opacity-60 mb-6 flex gap-2"><TLink href="/collections/all" className="link-u">Shop</TLink>/<TLink href={`/collections/${p.cat}`} className="link-u capitalize">{p.cat === "streetwear" ? "Street Culture" : p.cat}</TLink>/<span>{p.name}</span></div>
          {/* mobile swipe */}
          <div className="lg:hidden noscroll-x flex gap-2 -mx-[18px] px-[18px]">
            {pics.map((x, i) => <div key={i + c.name} className="ph w-[82vw] aspect-[4/5] shrink-0 cursor-zoom" style={{ scrollSnapAlign: "start" }} onClick={() => setViewer(i)}><img loading="lazy" decoding="async" src={x.src} alt={`${p.name} ${x.label}`} style={{ ...picStyle(x), objectFit: "cover" }} /></div>)}
          </div>
          <div ref={gal} className="hidden lg:grid grid-cols-2 gap-3">
            {pics.map((x, i) => (
              <div key={i + c.name} className={`gimg ph cursor-zoom-in group ${i === 0 ? "col-span-2 aspect-[4/5]" : "aspect-[4/5]"}`} onClick={() => setViewer(i)}>
                <img loading="lazy" decoding="async" src={x.src} alt={`${p.name} ${x.label}`} style={{ ...picStyle(x), objectFit: "cover" }} className="transition-transform duration-[1400ms] group-hover:!scale-[1.08]" />
                <span className="absolute left-3 bottom-3 eyebrow text-[9px] bg-chalk/90 px-2.5 py-1.5">{x.label}</span>
              </div>
            ))}
          </div>
        </div>
        {/* info */}
        <div className="lg:sticky lg:top-24 self-start">
          <div className="flex items-center gap-3 eyebrow mb-4"><span className="w-3 h-3 rounded-full" style={{ background: col.accent }} /> Collection {col.no} · {col.name}</div>
          <h1 className="mega text-5xl md:text-7xl mb-4">{p.name}</h1>
          <div className="flex items-baseline gap-4 mb-6"><span className="text-2xl font-semibold">{fmt(p.price)}</span>{p.isNew && <span className="eyebrow bg-ink text-chalk px-2 py-1 text-[9px]">New</span>}</div>
          <p className="text-[15px] leading-relaxed opacity-75 mb-8 max-w-md">{p.tagline}</p>
          <div className="eyebrow mb-3">Colour · <span className="opacity-60">{c.name}</span></div>
          <div className="flex gap-3 mb-8">{p.colors.map((x, i) => <button key={x.name} aria-label={x.name} aria-pressed={i === ci} onClick={() => { setCi(i); setVariant(p.id, { color: x.name }); }} className={`w-10 h-10 rounded-full p-[3px] border-2 transition-all ${i === ci ? "border-ink" : "border-transparent hover:border-ink/30"}`}><span className="block w-full h-full rounded-full border border-ink/20" style={{ background: x.hex }} /></button>)}</div>
          <div className="eyebrow mb-3 flex justify-between items-center"><span>Size {warn && <span className="err inline ml-3 normal-case tracking-normal">Please choose a size</span>}</span><button className="flex items-center gap-2 link-u" onClick={() => setGuide(true)}><Ruler size={14} /> Size guide</button></div>
          <div className="flex flex-wrap gap-2 mb-8">{p.sizes.map((s) => <button key={s} disabled={p.soldOut.includes(s)} aria-pressed={size === s} onClick={() => { setSize(s); setWarn(false); setVariant(p.id, { size: s }); }} className={`chip min-w-[52px] ${size === s ? "on" : ""}`}>{s}</button>)}</div>
          <div className="flex gap-3 mb-3">
            <button className="btn flex-1" disabled={unavailable} onClick={doAdd}>{added ? <><Check size={16} /> Added</> : unavailable ? "Sold out" : "Add to bag"}</button>
            <button className="btn btn-ghost !px-5" aria-label="Wishlist" aria-pressed={wished} onClick={() => toggleWish(p.id)}><Heart size={18} fill={wished ? "currentColor" : "none"} /></button>
          </div>
          <div className="text-xs opacity-60 mb-10">{p.soldOut.length > 0 && `Sold out in ${p.soldOut.join(", ")}. `}Free shipping over $300. Free returns within 30 days.</div>
          <Acc t="Materials" open><ul className="list-disc pl-5">{p.fabric.map((f) => <li key={f}>{f}</li>)}</ul><p className="mt-3">Fit: {p.fit}</p></Acc>
          <Acc t="Care">{<ul className="list-disc pl-5">{p.care.map((f) => <li key={f}>{f}</li>)}</ul>}</Acc>
          <Acc t="Shipping and returns"><p>Orders ship within 2 working days. Standard delivery takes 3 to 6 days and is free over $300, otherwise $18. Returns are free within 30 days if the piece is unworn with its tags.</p></Acc>
          <div className="border-t border-ink/15" />
        </div>
      </div>

      {/* complete the look */}
      {look.length > 0 && (
        <section className="bg-ink text-chalk dark mt-20 py-20 md:py-28 wrap">
          <div className="grid lg:grid-cols-[1fr_2.2fr] gap-12">
            <div><div className="eyebrow mb-4" style={{ color: col.accent }}>Complete the look</div><h2 className="mega text-5xl md:text-7xl mb-6">Wear it<br />together.</h2><p className="text-sm opacity-60 max-w-xs mb-8">Pick the pieces you want. We choose a size M or one size where it is available, change it on each product page.</p>
              <div className="text-xs opacity-60 mb-2">{chosen.length + 1} pieces</div><div className="mega text-5xl mb-6">{fmt(lookTotal)}</div>
              <button className="btn !bg-accent !text-ink !border-accent hover:!bg-chalk" onClick={() => { const sz = defaultSize(p); add(p.id, c.name, size || sz); chosen.forEach((l) => add(l.id, l.colors[0].name, defaultSize(l))); setCart(true); }}>Add the look to bag</button></div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="relative"><div className="ph aspect-[3/4]"><img loading="lazy" decoding="async" src={c.images[0]} alt="" /></div><div className="text-sm mt-3 font-semibold">{p.name}</div><div className="eyebrow opacity-60 mt-1 text-[10px]">This piece</div></div>
              {look.map((l) => (
                <label key={l.id} className="relative cursor-pointer group">
                  <div className="ph aspect-[3/4]"><img loading="lazy" decoding="async" src={l.colors[0].images[0]} alt={l.name} className={`transition-all duration-700 ${pick[l.id] ? "" : "opacity-40 grayscale"}`} /></div>
                  <input type="checkbox" className="absolute top-3 right-3 w-5 h-5 accent-[var(--accent)]" checked={!!pick[l.id]} onChange={() => setPick({ ...pick, [l.id]: pick[l.id] ? "" : "1" })} aria-label={`Include ${l.name}`} />
                  <TLink href={`/product/${l.slug}`} className="text-sm mt-3 font-semibold block link-u w-fit">{l.name}</TLink><div className="text-xs opacity-60 mt-1">{fmt(l.price)}</div>
                </label>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="wrap py-20 md:py-28">
        <div className="eyebrow opacity-60 mb-4">You may also like</div>
        <h2 className="mega text-5xl md:text-7xl mb-12">More from {p.cat === "streetwear" ? "Street Culture" : p.cat[0].toUpperCase() + p.cat.slice(1)}</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-10">{similar.map((x, i) => <ProductCard key={x.id} p={x} i={i} />)}</div>
      </section>
      {recents.length > 0 && (
        <section className="wrap pb-10"><div className="eyebrow opacity-60 mb-8">Recently viewed</div><div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-10">{recents.map((x, i) => <ProductCard key={x.id} p={x} i={i} />)}</div></section>
      )}
      <SizeGuide open={guide} onClose={() => setGuide(false)} onPick={(s) => { if (p.sizes.includes(s) && !p.soldOut.includes(s)) { setSize(s); setWarn(false); } }} />
      <Viewer pics={pics} start={view_} onClose={() => setViewer(null)} />
    </div>
  );
}
