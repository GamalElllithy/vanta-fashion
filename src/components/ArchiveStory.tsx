
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import TLink from "./TLink";
import ProductCard from "./ProductCard";
import { COLLECTIONS, ARCHIVE_PIECES, img } from "@/lib/data";
gsap.registerPlugin(ScrollTrigger, useGSAP);
const SCENES = ["Scene one: the material", "Scene two: the cut", "Scene three: the colour"];
export default function ArchiveStory({ no }: { no: string }) {
  const c = COLLECTIONS.find((x) => x.no === no)!;
  const pieces = ARCHIVE_PIECES(c.id);
  const root = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const others = COLLECTIONS.filter((x) => x.id !== c.id);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      const imgs = q(".sc-img");
      const tl = gsap.timeline({ scrollTrigger: { trigger: q(".story")[0], pin: true, scrub: 0.6, start: "top top", end: "+=250%", anticipatePin: 1, onUpdate: (s) => setIdx(Math.min(2, Math.floor(s.progress * 3 * 0.999))) } });
      imgs.forEach((el: any, i: number) => { if (!i) return; tl.fromTo(el, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "power2.inOut" }); tl.fromTo(el.querySelector("img"), { scale: 1.3 }, { scale: 1, duration: 1 }, "<"); tl.to({}, { duration: 0.5 }); });
    });
    return () => mm.revert();
  }, { scope: root });
  const texts = [
    c.story.split(". ").slice(0, 1).join(". ") + ".",
    c.story.split(". ").slice(1, 2).join(". ") + ".",
    c.story.split(". ").slice(2).join(". "),
  ];
  return (
    <div ref={root} style={{ ["--accent" as any]: c.accent }}>
      <section className="relative h-[92svh] min-h-[600px] bg-ink text-chalk dark overflow-hidden flex items-end">
        <img loading="lazy" decoding="async" src={img(c.cover)} alt="" className="absolute inset-0 w-full h-full object-cover opacity-60" style={{ objectPosition: "50% 30%" }} />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
        <div className="relative wrap pb-14 w-full">
          <div className="eyebrow mb-4" style={{ color: c.accent }}>The Fashion Story · {c.season}</div>
          <div className="flex items-end justify-between gap-6 flex-wrap"><h1 className="mega text-[19vw] md:text-[14vw]">{c.no}</h1><div className="max-w-sm pb-4"><div className="font-display text-4xl mb-3">{c.name}</div><div className="text-sm opacity-70">Launched {c.launch}. Accent: {c.accentName}.</div></div></div>
        </div>
      </section>
      <section className="story relative bg-ink text-chalk dark md:h-screen md:overflow-hidden">
        <div className="hidden md:grid grid-cols-2 h-full">
          <div className="wrap flex flex-col justify-between py-24">
            <div className="eyebrow" style={{ color: c.accent }}>{SCENES[idx]}</div>
            <div className="mega text-[16vw] leading-none opacity-30">0{idx + 1}</div>
            <p className="font-display text-3xl md:text-4xl leading-snug min-h-[9em]">{texts[idx]}</p>
          </div>
          <div className="relative">{c.photos.map((p, i) => <div key={p} className="sc-img absolute inset-0" style={{ zIndex: i + 1 }}><img loading="lazy" decoding="async" src={img(p)} alt="" className="w-full h-full object-cover" /></div>)}</div>
        </div>
        <div className="md:hidden wrap py-16 flex flex-col gap-10">{c.photos.map((p, i) => <div key={p}><div className="ph aspect-[4/5]"><img loading="lazy" decoding="async" src={img(p)} alt="" /></div><div className="eyebrow mt-4 mb-2" style={{ color: c.accent }}>{SCENES[i]}</div><p className="font-display text-2xl">{texts[i]}</p></div>)}</div>
      </section>
      <section className="wrap py-24 md:py-36">
        <div className="eyebrow opacity-60 mb-4">The pieces</div>
        <h2 className="mega text-6xl md:text-[8vw] mb-14">Explore Collection {c.no}</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-10">{pieces.map((p, i) => <ProductCard key={p.id} p={p} i={i} />)}</div>
      </section>
      <section className="wrap pb-10 grid md:grid-cols-2 gap-6">
        {others.map((o) => <TLink key={o.id} href={`/archive/${o.no}`} className="group relative block aspect-[16/9] overflow-hidden bg-ink text-chalk"><img loading="lazy" decoding="async" src={img(o.cover)} alt="" className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-80 group-hover:scale-105 transition-all duration-1000" style={{ objectPosition: "50% 30%" }} /><div className="relative p-8 h-full flex flex-col justify-end"><div className="eyebrow mb-2" style={{ color: o.accent }}>Next in the archive</div><div className="mega text-6xl">{o.no} <span className="font-display italic text-3xl font-normal">{o.name}</span></div></div></TLink>)}
      </section>
    </div>
  );
}
