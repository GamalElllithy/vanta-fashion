
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useHydrated } from "@/lib/store";
import { introState } from "@/lib/motion";
import { COLLECTIONS } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);
const Ctx = createContext<{ go: (href: string) => void }>({ go: () => {} });
export const useGo = () => useContext(Ctx).go;

function initReveals() {
  document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-rv])").forEach((el) => {
    el.dataset.rv = "1";
    const d = parseFloat(el.dataset.delay || "0");
    let tw: gsap.core.Tween | undefined;
    tw = gsap.to(el, { opacity: 1, y: 0, duration: 1.1, delay: d, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%", onLeave: () => { tw?.progress(1); }, onEnter: () => { tw?.play(); } }, paused: false });
  });
  document.querySelectorAll<HTMLElement>("[data-split]:not([data-rv])").forEach((el) => {
    el.dataset.rv = "1";
    const d = parseFloat(el.dataset.delay || "0");
    let tw: gsap.core.Tween | undefined;
    tw = gsap.fromTo(el.querySelectorAll(".wi"), { yPercent: 110, opacity: 1 }, { yPercent: 0, duration: 1.1, stagger: 0.045, delay: d, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 88%", onLeave: () => { tw?.progress(1); } } });
  });
}

export default function Providers({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const pathname = useLocation().pathname;
  const pathRef = useRef(pathname); pathRef.current = pathname;
  const curtain = useRef<HTMLDivElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const [introOn, setIntroOn] = useState(true);
  useHydrated();

  // smooth scroll
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95 });
    (window as any).__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); };
  }, []);

  // intro
  useEffect(() => {
    const seen = sessionStorage.getItem("vanta-intro") === "1" ;
    const finish = () => { introState.done = true; window.dispatchEvent(new Event("vanta-intro")); setIntroOn(false); sessionStorage.setItem("vanta-intro", "1"); (window as any).__lenis?.start(); };
    if (seen || !intro.current) { finish(); return; }
    (window as any).__lenis?.stop();
    const el = intro.current;
    const tl = gsap.timeline({ onComplete: finish });
    tl.fromTo(el.querySelectorAll(".l"), { yPercent: 110 }, { yPercent: 0, duration: 1, stagger: 0.09, ease: "power4.out" }, 0.1)
      .fromTo(el.querySelector(".bar"), { scaleX: 0 }, { scaleX: 1, duration: 1.3, ease: "power2.inOut" }, 0.1)
      .fromTo(el.querySelector(".cnt"), { textContent: 0 }, { textContent: 100, duration: 1.3, snap: { textContent: 1 }, ease: "power2.inOut" }, 0.1)
      .to(el.querySelectorAll(".l"), { yPercent: -110, duration: 0.7, stagger: 0.05, ease: "power3.in" }, 1.6)
      .to(el, { yPercent: -100, duration: 0.9, ease: "power4.inOut" }, 2.0);
    return () => { tl.kill(); };
  }, []);

  // route change
  useEffect(() => {
    (window as any).__lenis?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
    const col = pathname.startsWith("/collections/") ? null : null;
    void col;
    const t1 = setTimeout(() => { ScrollTrigger.refresh(); initReveals(); }, 120);
    const t2 = setTimeout(() => { ScrollTrigger.refresh(); initReveals(); }, 900);
    if (busy.current && curtain.current) {
      gsap.to(curtain.current, { yPercent: -100, duration: 0.8, delay: 0.2, ease: "power4.inOut", onComplete: () => { busy.current = false; if (curtain.current) curtain.current.style.visibility = "hidden"; } });
    }
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [pathname]);

  // late-rendered reveals
  useEffect(() => {
    let to: any;
    const mo = new MutationObserver(() => { clearTimeout(to); to = setTimeout(() => { initReveals(); ScrollTrigger.refresh(); }, 80); });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => mo.disconnect();
  }, []);

  const go = useCallback((href: string) => {
    if (busy.current) return;
    const clean = (h: string) => h.replace(/\/$/, "");
    if (clean(href.split("#")[0]) === clean(pathRef.current)) { (window as any).__lenis?.scrollTo(0); return; }
    busy.current = true;
    const c = curtain.current!;
    c.style.visibility = "visible";
    gsap.fromTo(c, { yPercent: 100 }, { yPercent: 0, duration: 0.7, ease: "power4.inOut", onComplete: () => navigate(href) });
    setTimeout(() => { if (busy.current && curtain.current) { gsap.to(curtain.current, { yPercent: -100, duration: 0.6, onComplete: () => { busy.current = false; } }); } }, 4000);
  }, [navigate]);

  return (
    <Ctx.Provider value={{ go }}>
      {children}
      <div ref={curtain} style={{ visibility: "hidden", transform: "translateY(100%)" }} className="fixed inset-0 z-[90] bg-ink text-chalk flex items-center justify-center pointer-events-none">
        <span className="mega text-[14vw] md:text-[9vw] tracking-[.04em]">VANTA</span>
        <span className="absolute bottom-8 left-8 eyebrow" style={{ color: COLLECTIONS[2].accent }}>Collection 003</span>
      </div>
      {introOn && (
        <div ref={intro} className="fixed inset-0 z-[100] bg-ink text-chalk flex flex-col items-center justify-center">
          <div className="flex gap-[.02em] overflow-hidden mega text-[22vw] md:text-[13vw] leading-[1]" aria-label="VANTA">
            {"VANTA".split("").map((c, i) => <span key={i} className="l inline-block">{c}</span>)}
          </div>
          <div className="mt-6 eyebrow tracking-[.4em]">Beyond the ordinary</div>
          <div className="absolute bottom-10 left-8 right-8 flex items-end justify-between">
            <span className="eyebrow">Loading collection</span>
            <span className="mega text-6xl"><span className="cnt">0</span><span className="text-xl align-top">%</span></span>
          </div>
          <div className="bar absolute bottom-0 left-0 right-0 h-[3px] origin-left" style={{ background: COLLECTIONS[2].accent, transform: "scaleX(0)" }} />
        </div>
      )}
    </Ctx.Provider>
  );
}
