
import TLink from "./TLink";
import Split from "./Split";
import { COLLECTIONS, ARCHIVE_PIECES, img } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";
export default function ArchiveIndex() {
  return (
    <div className="pt-[68px]">
      <section className="wrap pt-20 md:pt-32 pb-16">
        <div className="eyebrow opacity-60 mb-6">The Drop Archive</div>
        <Split as="h1" className="mega text-[20vw] md:text-[13vw]" text={"Every drop,\nkept."} />
        <p className="max-w-md mt-8 opacity-70">Each collection has a number, a launch date, a campaign and a story. Open one to see the pieces that were released with it.</p>
      </section>
      <div>
        {[...COLLECTIONS].reverse().map((c) => (
          <TLink key={c.id} href={`/archive/${c.no}`} className="group block relative overflow-hidden text-chalk dark" style={{ background: "#111" }}>
            <div className="absolute inset-0 opacity-45 group-hover:opacity-70 transition-opacity duration-700"><img loading="lazy" decoding="async" src={img(c.cover)} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2000ms]" style={{ objectPosition: "50% 30%" }} /></div>
            <div className="relative wrap py-14 md:py-24 grid md:grid-cols-[auto_1fr_auto] gap-6 md:gap-16 items-end min-h-[48vh]">
              <div className="mega text-[28vw] md:text-[17vw] leading-[.8]" style={{ color: c.accent }}>{c.no}</div>
              <div><div className="eyebrow mb-3">{c.season} · Launched {c.launch}</div><div className="font-display text-4xl md:text-6xl mb-3">{c.name}</div><div className="text-sm opacity-70 max-w-md">{ARCHIVE_PIECES(c.id).length} pieces · accent {c.accentName}</div></div>
              <span className="w-14 h-14 rounded-full grid place-items-center transition-transform duration-500 group-hover:rotate-45" style={{ background: c.accent, color: "#111" }}><ArrowUpRight /></span>
            </div>
          </TLink>
        ))}
      </div>
    </div>
  );
}
