
import TLink from "./TLink";
import Split from "./Split";
import { img, COLLECTIONS } from "@/lib/data";
export default function AboutView() {
  return (
    <div className="pt-[68px]">
      <section className="wrap pt-20 md:pt-32 pb-16"><div className="eyebrow opacity-60 mb-6">About VANTA</div><Split as="h1" className="mega text-[17vw] md:text-[11vw]" text={"Beyond the\nordinary."} /></section>
      <section className="wrap grid md:grid-cols-12 gap-8 pb-24">
        <div className="md:col-span-5 ph aspect-[4/5]" data-reveal><img loading="lazy" decoding="async" src={img("13")} alt="" /></div>
        <div className="md:col-span-5 md:col-start-8 flex flex-col justify-end gap-6 prose-v"><p data-reveal className="font-display text-3xl md:text-4xl !leading-snug !max-w-none">VANTA is a fashion house built around one idea: clothes should feel like a world, not a catalogue.</p><p data-reveal>We make coats, tailoring, street pieces and essentials in small runs. Every season has a number, a colour and a story, and every piece in it is designed to sit next to the others.</p></div>
      </section>
      <section className="bg-ink text-chalk dark py-24 md:py-36 wrap">
        <div className="grid md:grid-cols-3 gap-14">
          {[["Cut first", "We start with the pattern. If a shape does not work in plain cloth, no print or colour will save it."], ["Small runs", "Each piece is made in limited numbers. When a size sells out, it sells out."], ["One accent", "Every collection has one colour that appears on a stitch, a lining or a whole piece. It is the signature of that season."]].map(([t, d], i) => (
            <div key={t} data-reveal data-delay={i * 0.1}><div className="mega text-6xl mb-5" style={{ color: COLLECTIONS[i].accent }}>0{i + 1}</div><div className="font-display text-3xl mb-3">{t}</div><p className="text-sm opacity-70 leading-relaxed">{d}</p></div>
          ))}
        </div>
      </section>
      <section className="wrap py-28 text-center"><Split as="p" className="mega text-[11vw] md:text-[7vw]" text="See what is new." /><TLink href="/collections/all" className="btn mt-10">Shop the collection</TLink></section>
    </div>
  );
}
