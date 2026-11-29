
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import TLink from "./TLink";
import Split from "./Split";
import ProductCard from "./ProductCard";
import ShoppableImage from "./ShoppableImage";
import Countdown from "./Countdown";
import Newsletter from "./Newsletter";
import { CATS, COLLECTIONS, LOOKS, PRODUCTS, JOURNAL, DROP_DATE, img } from "@/lib/data";
import { onIntro } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger, useGSAP);
const HERO = [{ i: img("24"), pos: "50% 30%" }, { i: img("05"), pos: "50% 40%" }, { i: img("33"), pos: "50% 30%" }];
const DROP = PRODUCTS.filter((p) => p.collection === 3).concat(PRODUCTS.filter((p) => p.collection === 2 && p.isNew)).slice(0, 8);
const WORDS = "Fashion is not about following. It is about defining.".split(" ");

export default function Home() {
  const root = useRef<HTMLDivElement>(null);
  const [slide, setSlide] = useState(0);
  const [lookIdx, setLookIdx] = useState(0);
  const [arch, setArch] = useState(2);

  useGSAP(() => {
    const q = gsap.utils.selector(root);
    // hero reveal after the intro
    gsap.set(q(".hero-img-wrap"), { clipPath: "inset(100% 0% 0% 0%)" });
    gsap.set(q(".hero-img"), { scale: 1.3 });
    gsap.set(q(".hero-word .hl"), { yPercent: 115 });
    gsap.set(q(".hero-fade"), { opacity: 0, y: 24 });
    const off = onIntro(() => {
      const tl = gsap.timeline({ delay: 0.1 });
      tl.to(q(".hero-img-wrap"), { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "power4.inOut" })
        .to(q(".hero-img"), { scale: 1, duration: 2.2, ease: "power3.out" }, 0)
        .to(q(".hero-word .hl"), { yPercent: 0, duration: 1.3, stagger: 0.08, ease: "power4.out" }, 0.5)
        .to(q(".hero-fade"), { opacity: 1, y: 0, duration: 1, stagger: 0.1, ease: "power3.out" }, 1);
    });
    // hero parallax
    gsap.to(q(".hero-img-wrap"), { yPercent: 12, ease: "none", scrollTrigger: { trigger: q(".hero")[0], start: "top top", end: "bottom top", scrub: true } });
    gsap.to(q(".hero-word"), { yPercent: -25, ease: "none", scrollTrigger: { trigger: q(".hero")[0], start: "top top", end: "bottom top", scrub: true } });

    // parallax images
    q("[data-parallax]").forEach((el: any) => {
      const s = parseFloat(el.dataset.parallax);
      gsap.fromTo(el, { yPercent: -s }, { yPercent: s, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
    });
    // statement words
    gsap.fromTo(q(".st-w"), { opacity: 0.12 }, { opacity: 1, stagger: 0.12, ease: "none", scrollTrigger: { trigger: q(".statement")[0], start: "top 70%", end: "bottom 60%", scrub: true } });

    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      // horizontal drop
      const track = q(".drop-track")[0] as HTMLElement;
      const dist = () => track.scrollWidth - window.innerWidth + 80;
      gsap.to(track, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: q(".drop")[0], pin: true, scrub: 0.8, start: "top top", end: () => "+=" + dist(), invalidateOnRefresh: true, anticipatePin: 1,
        onUpdate: (s) => { const b = q(".drop-bar")[0] as HTMLElement; if (b) b.style.transform = `scaleX(${s.progress})`; } } });
      // pinned lookbook
      const imgs = q(".lb-img");
      const n = LOOKS.length;
      const tl = gsap.timeline({ scrollTrigger: { trigger: q(".lookbook")[0], pin: true, scrub: 0.6, start: "top top", end: () => "+=" + n * 85 + "%", anticipatePin: 1,
        onUpdate: (s) => setLookIdx(Math.min(n - 1, Math.floor(s.progress * n * 0.999))) } });
      imgs.forEach((el: any, i: number) => {
        if (i === 0) return;
        tl.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "power2.inOut" });
        tl.fromTo(el.querySelector("img"), { scale: 1.25 }, { scale: 1, duration: 1, ease: "power2.out" }, "<");
        tl.to({}, { duration: 0.6 });
      });
    });
    return () => { off(); mm.revert(); };
  }, { scope: root });

  // hero slideshow
  useGSAP(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % HERO.length), 5200);
    return () => clearInterval(t);
  }, []);

  const colAcc = COLLECTIONS[2];
  return (
    <div ref={root}>
      {/* 01 CAMPAIGN HERO */}
      <section className="hero relative h-[100svh] min-h-[640px] bg-ink text-chalk overflow-hidden dark">
        <div className="hero-img-wrap absolute inset-0 w-full overflow-hidden">
          {HERO.map((h, i) => (
            <img key={i} src={h.i} alt="Collection 003 campaign" className="hero-img absolute inset-0 w-full h-full object-cover transition-opacity duration-[1400ms]" style={{ objectPosition: h.pos, opacity: slide === i ? 1 : 0 }} />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-ink/40 md:bg-gradient-to-r md:from-ink/85 md:via-ink/35 md:to-transparent" />
        </div>
        <div className="absolute inset-0 wrap pt-[110px] pb-10 flex flex-col justify-between pointer-events-none">
          <div className="hero-fade eyebrow flex gap-6 items-center"><span className="inline-block w-2 h-2 rounded-full" style={{ background: colAcc.accent }} />Collection 003<span className="hidden sm:inline"> · {colAcc.season}</span></div>
          <div>
            <div className="hero-fade max-w-xs md:max-w-sm mb-8 font-display text-xl md:text-2xl italic leading-snug">Street cuts meet formal fabric. One acid note runs through everything.</div>
            <div className="hero-fade flex flex-wrap gap-4 pointer-events-auto mb-8 md:mb-10">
              <TLink href="/collections/all" className="btn !bg-accent !text-ink !border-accent hover:!bg-chalk">Explore the collection <ArrowRight size={16} /></TLink>
              <TLink href="/lookbook" className="btn btn-ghost !text-chalk">Shoppable lookbook</TLink>
            </div>
            <div className="hero-word mega text-[23vw] md:text-[21vw] leading-[.8] mix-blend-difference whitespace-nowrap -ml-[.03em] overflow-hidden pb-[.06em]">
              {"VANTA".split("").map((c, i) => <span key={i} className="hl inline-block">{c}</span>)}
            </div>
          </div>
        </div>
        <div className="hero-fade absolute right-5 md:right-10 top-[150px] md:top-[100px] eyebrow z-10 tabular-nums">0{slide + 1} / 0{HERO.length}</div>
      </section>

      <div className="bg-ink text-chalk py-5 overflow-hidden border-t border-chalk/10">
        <div className="marquee mega text-4xl md:text-6xl whitespace-nowrap">
          {Array.from({ length: 2 }).map((_, k) => <span key={k} className="flex">{["Beyond the ordinary", "Collection 003", "Acid Season", "Free shipping over $300", "Fashion is defining"].map((t) => <span key={t} className="px-8 flex items-center gap-12">{t}<span style={{ color: colAcc.accent }}>✦</span></span>)}</span>)}
        </div>
      </div>

      {/* 02 THE COLLECTIONS */}
      <section className="wrap pt-28 md:pt-40">
        <div className="flex items-end justify-between mb-14 md:mb-24">
          <Split as="h2" className="mega text-[16vw] md:text-[9vw]" text={"The\nCollections"} />
          <TLink href="/collections/all" className="hidden md:inline-flex eyebrow link-u items-center gap-2">Shop all <ArrowUpRight size={14} /></TLink>
        </div>
        <div className="grid grid-cols-12 gap-x-4 md:gap-x-8 gap-y-14 md:gap-y-0 items-start">
          {[
            { c: CATS[0], cls: "col-span-12 md:col-span-6", ratio: "aspect-[4/5]", mt: "", pos: "50% 50%" },
            { c: CATS[1], cls: "col-span-10 col-start-3 md:col-span-4 md:col-start-8", ratio: "aspect-[3/4]", mt: "md:mt-44", pos: "50% 30%" },
            { c: CATS[2], cls: "col-span-10 md:col-span-4 md:col-start-2", ratio: "aspect-[3/4]", mt: "md:-mt-16", pos: "50% 30%" },
            { c: CATS[3], cls: "col-span-12 md:col-span-5 md:col-start-7", ratio: "aspect-[1/1]", mt: "md:mt-16", pos: "50% 30%" },
          ].map(({ c, cls, ratio, mt, pos }, i) => (
            <TLink key={c.id} href={`/collections/${c.id}`} className={`${cls} ${mt} group block`}>
              <div className={`ph ${ratio}`} data-reveal>
                <img loading="lazy" decoding="async" data-parallax="6" src={c.img} alt={c.label} className="!h-[116%] !-top-[8%] transition-transform duration-1000 group-hover:scale-[1.04]" style={{ objectPosition: pos }} />
              </div>
              <div className="flex items-end justify-between mt-4">
                <div><div className="eyebrow opacity-50 mb-2">0{i + 1}</div><div className="mega text-5xl md:text-7xl group-hover:italic transition-all">{c.label.toUpperCase()}</div></div>
                <ArrowUpRight className="mb-2 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
              <div className="text-sm opacity-60 mt-2 max-w-xs">{c.blurb}</div>
            </TLink>
          ))}
        </div>
      </section>

      {/* 03 THE LATEST DROP (horizontal) */}
      <section className="drop relative bg-chalk mt-32 md:mt-48 md:h-screen md:overflow-hidden md:flex md:flex-col md:justify-center py-16 md:py-0">
        <div className="wrap flex flex-wrap items-end justify-between gap-6 mb-8 md:mb-10">
          <div>
            <div className="eyebrow mb-4" style={{ color: "#6a7d12" }}>03 — The latest drop</div>
            <Split as="h2" className="mega text-[14vw] md:text-[7.5vw]" text="Collection 003" />
          </div>
          <div className="max-w-sm text-sm opacity-70 leading-relaxed">Eight pieces from the current drop. Scroll sideways, open any piece or add it straight to your bag.</div>
        </div>
        <div className="md:overflow-visible overflow-x-auto noscroll-x">
          <div className="drop-track flex gap-5 md:gap-8 wrap w-max pb-6">
            {DROP.map((p, i) => (
              <div key={p.id} className="w-[72vw] sm:w-[44vw] md:w-[24vw] shrink-0" style={{ scrollSnapAlign: "start", marginTop: i % 2 ? 40 : 0 }}><ProductCard p={p} i={i} ratio="aspect-[3/4]" /></div>
            ))}
            <TLink href="/collections/all" className="w-[60vw] md:w-[22vw] shrink-0 mega text-5xl md:text-7xl flex flex-col justify-center gap-4 border-l border-ink/15 pl-8">View all <ArrowRight size={44} /></TLink>
          </div>
        </div>
        <div className="hidden md:block wrap mt-4"><div className="h-px bg-ink/15"><div className="drop-bar h-[3px] -mt-px bg-ink origin-left" style={{ transform: "scaleX(0)" }} /></div></div>
      </section>

      {/* 04 THE LOOKBOOK (pinned, shoppable) */}
      <section className="lookbook relative bg-ink text-chalk dark md:h-screen md:overflow-hidden mt-24">
        <div className="hidden md:grid grid-cols-[minmax(300px,34%)_1fr] h-full">
          <div className="wrap flex flex-col justify-between py-24">
            <div>
              <div className="eyebrow mb-5" style={{ color: colAcc.accent }}>04 — The Lookbook</div>
              <h2 className="mega text-[6vw]">Shop<br />the look.</h2>
              <p className="text-sm opacity-60 max-w-xs mt-5">Tap the + on any look to open the piece and add it to your bag.</p>
            </div>
            <div>
              <div className="mega text-[11vw] leading-none tabular-nums" style={{ color: colAcc.accent }}>{LOOKS[lookIdx].no}</div>
              <div className="font-display text-3xl mt-1 transition-all">{LOOKS[lookIdx].title}</div>
              <div className="text-sm opacity-60 mt-2 max-w-xs min-h-[3em]">{LOOKS[lookIdx].note}</div>
              <div className="flex gap-2 mt-6">{LOOKS.map((l, i) => <span key={l.id} className="h-[3px] flex-1 transition-colors duration-500" style={{ background: i <= lookIdx ? colAcc.accent : "rgba(241,240,236,.2)" }} />)}</div>
              <TLink href="/lookbook" className="eyebrow link-u inline-block mt-6">Open the full lookbook</TLink>
            </div>
          </div>
          <div className="relative my-10 mr-10 overflow-hidden">
            {LOOKS.map((l, i) => (
              <div key={l.id} className="lb-img absolute inset-0" style={{ zIndex: i + 1 }}>
                <ShoppableImage look={l} className="!absolute inset-0" hotspots={i === lookIdx} />
              </div>
            ))}
          </div>
        </div>
        {/* mobile */}
        <div className="md:hidden wrap py-16">
          <div className="eyebrow mb-4" style={{ color: colAcc.accent }}>04 — The Lookbook</div>
          <h2 className="mega text-7xl mb-10">Shop the look.</h2>
          <div className="flex flex-col gap-10">
            {LOOKS.slice(0, 4).map((l) => (
              <div key={l.id}><ShoppableImage look={l} className="aspect-[4/5]" /><div className="flex justify-between items-baseline mt-3"><span className="font-display text-2xl">{l.title}</span><span className="eyebrow opacity-50">{l.no}</span></div></div>
            ))}
          </div>
          <TLink href="/lookbook" className="btn btn-ghost !text-chalk mt-10 w-full">Full lookbook</TLink>
        </div>
      </section>

      {/* 05 STATEMENT */}
      <section className="statement wrap py-40 md:py-64 text-center">
        <div className="eyebrow mb-10 opacity-60">05 — The VANTA statement</div>
        <p className="mega text-[13vw] md:text-[8.5vw] max-w-[16ch] mx-auto">{WORDS.map((w, i) => <span key={i} className="st-w inline-block mr-[.22em]">{w}</span>)}</p>
      </section>

      {/* NEXT DROP countdown */}
      <section className="bg-ink text-chalk dark py-24 md:py-36 wrap relative overflow-hidden">
        <div className="absolute -right-20 -top-20 w-[420px] h-[420px] rounded-full blur-[110px] opacity-30" style={{ background: colAcc.accent }} />
        <div className="relative grid md:grid-cols-2 gap-12 items-end">
          <div><div className="eyebrow mb-5" style={{ color: colAcc.accent }}>Next drop</div><h2 className="mega text-6xl md:text-[6.5vw]">Collection 004<br /><span className="font-display italic font-normal">is coming.</span></h2></div>
          <div><Countdown to={DROP_DATE} /><p className="text-sm opacity-60 mt-6 max-w-sm">18 December, 18:00 Cairo time. Join the list below for early access.</p></div>
        </div>
      </section>

      {/* 06 THE ARCHIVE */}
      <section className="wrap py-28 md:py-44">
        <div className="flex items-end justify-between mb-14"><div><div className="eyebrow opacity-60 mb-4">06 — The Archive</div><Split as="h2" className="mega text-[16vw] md:text-[8vw]" text="Every drop, kept." /></div><TLink href="/archive" className="hidden md:inline-flex eyebrow link-u items-center gap-2">Open the archive <ArrowUpRight size={14} /></TLink></div>
        <div className="grid md:grid-cols-[1.2fr_1fr] gap-12">
          <div className="border-t border-ink/20">
            {[...COLLECTIONS].reverse().map((c) => (
              <TLink key={c.id} href={`/archive/${c.no}`} onMouseEnter={() => setArch(c.id - 1)} className="group flex items-center justify-between py-8 md:py-10 border-b border-ink/20">
                <div className="flex items-baseline gap-6 md:gap-10"><span className="mega text-5xl md:text-8xl tabular-nums group-hover:italic transition-all" style={{ WebkitTextStroke: "0px" }}>{c.no}</span><div><div className="font-display text-2xl md:text-3xl">{c.name}</div><div className="eyebrow opacity-50 mt-2">{c.season}</div></div></div>
                <span className="w-5 h-5 md:w-8 md:h-8 rounded-full shrink-0 transition-transform group-hover:scale-125" style={{ background: c.accent }} title={c.accentName} />
              </TLink>
            ))}
          </div>
          <div className="hidden md:block ph aspect-[4/5] sticky top-28">
            {COLLECTIONS.map((c, i) => <img loading="lazy" decoding="async" key={c.id} src={img(c.cover)} alt={c.name} className="transition-opacity duration-700" style={{ opacity: arch === i ? 1 : 0, objectPosition: "50% 30%" }} />)}
          </div>
        </div>
      </section>

      {/* 07 JOURNAL */}
      <section className="wrap pb-10">
        <div className="flex items-end justify-between mb-12"><div><div className="eyebrow opacity-60 mb-4">07 — VANTA Journal</div><Split as="h2" className="mega text-[16vw] md:text-[8vw]" text="Read." /></div><TLink href="/journal" className="eyebrow link-u">All stories</TLink></div>
        <div className="grid md:grid-cols-3 gap-8">
          {JOURNAL.slice(0, 3).map((j, i) => (
            <TLink key={j.slug} href={`/journal/${j.slug}`} className={`group block ${i === 1 ? "md:mt-16" : ""}`}>
              <div className="ph aspect-[4/5] mb-5" data-reveal><img loading="lazy" decoding="async" src={j.image} alt={j.title} className="transition-transform duration-1000 group-hover:scale-105" /></div>
              <div className="eyebrow opacity-50 mb-3">{j.tag} · {j.read}</div><div className="font-display text-2xl md:text-3xl leading-tight link-u">{j.title}</div>
            </TLink>
          ))}
        </div>
      </section>
    </div>
  );
}
