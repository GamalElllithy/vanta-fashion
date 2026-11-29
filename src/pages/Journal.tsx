import { useEffect } from "react";
import { useParams, Navigate } from "react-router-dom";
import TLink from "@/components/TLink";
import Split from "@/components/Split";
import { JOURNAL } from "@/lib/data";

export function JournalIndex() {
  const [first, ...rest] = JOURNAL;
  return (
    <div className="pt-[68px]">
      <section className="wrap pt-20 md:pt-32 pb-16"><div className="eyebrow opacity-60 mb-6">VANTA Journal</div><Split as="h1" className="mega text-[22vw] md:text-[13vw]" text="Journal" /></section>
      <section className="wrap">
        <TLink href={`/journal/${first.slug}`} className="group grid md:grid-cols-2 gap-8 items-end mb-24">
          <div className="ph aspect-[4/5] md:aspect-[5/4]"><img loading="lazy" decoding="async" src={first.image} alt={first.title} className="group-hover:scale-105 transition-transform duration-1000" /></div>
          <div><div className="eyebrow opacity-50 mb-4">{first.tag} · {first.date}</div><div className="font-display text-4xl md:text-6xl leading-tight link-u mb-5">{first.title}</div><p className="opacity-70 max-w-md">{first.body[0]}</p></div>
        </TLink>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-14">
          {rest.map((j) => (
            <TLink key={j.slug} href={`/journal/${j.slug}`} className="group block"><div className="ph aspect-[4/5] mb-5"><img loading="lazy" decoding="async" src={j.image} alt={j.title} className="group-hover:scale-105 transition-transform duration-1000" /></div><div className="eyebrow opacity-50 mb-3">{j.tag} · {j.read}</div><div className="font-display text-2xl leading-tight link-u">{j.title}</div></TLink>
          ))}
        </div>
      </section>
    </div>
  );
}

export function JournalPost() {
  const { slug = "" } = useParams(); const j = JOURNAL.find((x) => x.slug === slug); if (!j) return <Navigate to="/journal" replace />;
  const more = JOURNAL.filter((x) => x.slug !== slug).slice(0, 2);
  useEffect(() => { if (j) document.title = `${j.title} | VANTA`; }, [j]);
  return (
    <article className="pt-[68px]">
      <header className="wrap pt-20 md:pt-28 pb-12 max-w-5xl"><div className="eyebrow opacity-60 mb-6">{j.tag} · {j.date} · {j.read} read</div><h1 className="mega text-[13vw] md:text-[7.5vw]">{j.title}</h1></header>
      <div className="wrap"><div className="ph aspect-[4/5] md:aspect-[21/9]"><img loading="lazy" decoding="async" src={j.image} alt={j.title} style={{ objectPosition: "50% 35%" }} /></div></div>
      <div className="wrap py-16 md:py-24 prose-v md:ml-[25%]">{j.body.map((p, i) => <p key={i} className={i === 0 ? "first-letter:font-display first-letter:text-7xl first-letter:float-left first-letter:mr-3 first-letter:leading-[.8]" : ""}>{p}</p>)}</div>
      <section className="wrap pb-10"><div className="eyebrow opacity-60 mb-6">Keep reading</div><div className="grid md:grid-cols-2 gap-6">{more.map((m) => <TLink key={m.slug} href={`/journal/${m.slug}`} className="group block"><div className="ph aspect-[16/9] mb-4"><img loading="lazy" decoding="async" src={m.image} alt="" className="group-hover:scale-105 transition-transform duration-1000" /></div><div className="font-display text-3xl link-u">{m.title}</div></TLink>)}</div></section>
    </article>
  );
}
