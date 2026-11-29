
import TLink from "./TLink";
import Split from "./Split";
import ShoppableImage from "./ShoppableImage";
import { LOOKS, byId, fmt, COLLECTIONS } from "@/lib/data";
export default function LookbookView() {
  return (
    <div className="pt-[68px]">
      <section className="wrap pt-20 md:pt-32 pb-16 md:pb-24">
        <div className="eyebrow opacity-60 mb-6">Shoppable lookbook · Collections 001 to 003</div>
        <Split as="h1" className="mega text-[20vw] md:text-[13vw]" text={"The\nLookbook"} />
        <p className="max-w-md mt-8 opacity-70">Six complete looks. Tap the + on any photo to open the piece, choose it and add it to your bag.</p>
      </section>
      <div className="flex flex-col gap-24 md:gap-40">
        {LOOKS.map((l, i) => {
          const right = i % 2 === 1;
          return (
            <section key={l.id} className="wrap grid md:grid-cols-12 gap-8 items-end">
              <div className={`md:col-span-7 ${right ? "md:order-2 md:col-start-6" : ""}`} data-reveal>
                <ShoppableImage look={l} className="aspect-[4/5] md:aspect-[5/6] bg-silver" />
              </div>
              <div className={`md:col-span-4 ${right ? "md:order-1" : "md:col-start-9"} pb-4`}>
                <div className="mega text-[22vw] md:text-[10vw] leading-none" style={{ color: COLLECTIONS[2].accent, WebkitTextStroke: "1px #111" }}>{l.no}</div>
                <h2 className="font-display text-4xl md:text-5xl mt-4 mb-4">{l.title}</h2>
                <p className="opacity-70 mb-8 max-w-sm">{l.note}</p>
                <div className="eyebrow opacity-60 mb-4">In this look</div>
                <div className="flex flex-col">
                  {l.styled.map((id) => { const p = byId(id)!; return (
                    <TLink key={id} href={`/product/${p.slug}`} className="group flex items-center gap-4 py-3 border-t border-ink/15 last:border-b">
                      <div className="ph w-14 aspect-[3/4]"><img loading="lazy" decoding="async" src={p.colors[0].images[0]} alt="" /></div>
                      <div className="flex-1"><div className="text-sm font-semibold link-u w-fit">{p.name}</div><div className="text-xs opacity-60">{fmt(p.price)}</div></div>
                      <span className="eyebrow text-[10px]">View</span>
                    </TLink>); })}
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
