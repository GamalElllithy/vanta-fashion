
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Search, Heart, ShoppingBag, Menu, X } from "lucide-react";
import TLink from "./TLink";
import { useStore, totals } from "@/lib/store";
import { CATS, img } from "@/lib/data";
import { useLockScroll } from "@/lib/motion";

const NAV = [{ h: "/lookbook", l: "Lookbook" }, { h: "/style-builder", l: "Style Builder" }, { h: "/archive", l: "Archive" }, { h: "/journal", l: "Journal" }, { h: "/about", l: "About" }];

export default function Header() {
  const path = useLocation().pathname;
  const { cart, wishlist, setCart, setSearch } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [hide, setHide] = useState(false);
  const [menu, setMenu] = useState(false);
  const [shop, setShop] = useState(false);
  const [mounted, setMounted] = useState(false);
  useLockScroll(menu);
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    let last = 0;
    const f = () => { const y = window.scrollY; setScrolled(y > 40); setHide(y > last && y > 400); last = y; };
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => { setMenu(false); setShop(false); }, [path]);
  const dark = (path === "/" || path.startsWith("/collections")) && !scrolled && !menu;
  const n = mounted ? totals(cart).count : 0;
  const w = mounted ? wishlist.length : 0;
  return (
    <>
      <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${hide && !menu ? "-translate-y-full" : ""} ${scrolled || menu ? "bg-chalk/92 backdrop-blur-md text-ink" : dark ? "text-chalk" : "text-ink"}`}
        onMouseLeave={() => setShop(false)}>
        <div className="wrap h-[68px] grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center">
          <nav className="hidden lg:flex gap-8 eyebrow">
            <button className="link-u eyebrow" onMouseEnter={() => setShop(true)} onClick={() => setShop(!shop)}>Shop</button>
            {NAV.slice(0, 3).map((n) => <TLink key={n.h} href={n.h} className={`link-u ${path.startsWith(n.h) ? "on" : ""}`}>{n.l}</TLink>)}
          </nav>
          <button className="lg:hidden justify-self-start" aria-label="Menu" onClick={() => setMenu(!menu)}>{menu ? <X size={22} /> : <Menu size={22} />}</button>
          <TLink href="/" className="mega text-[26px] md:text-[32px] tracking-[.12em] pl-[.12em]">VANTA</TLink>
          <div className="flex items-center justify-end gap-3.5 sm:gap-5">
            <nav className="hidden lg:flex gap-8 eyebrow mr-4">
              {NAV.slice(3).map((n) => <TLink key={n.h} href={n.h} className={`link-u ${path.startsWith(n.h) ? "on" : ""}`}>{n.l}</TLink>)}
            </nav>
            <button aria-label="Search" onClick={() => setSearch(true)}><Search size={19} /></button>
            <TLink href="/wishlist" aria-label="Wishlist" className="relative hidden sm:block"><Heart size={19} />{w > 0 && <span className="absolute -top-2 -right-2.5 text-[10px] font-bold bg-accent text-ink rounded-full min-w-4 h-4 grid place-items-center px-1">{w}</span>}</TLink>
            <button aria-label="Bag" onClick={() => setCart(true)} className="relative"><ShoppingBag size={19} />{n > 0 && <span className="absolute -top-2 -right-2.5 text-[10px] font-bold bg-accent text-ink rounded-full min-w-4 h-4 grid place-items-center px-1">{n}</span>}</button>
          </div>
        </div>
        {/* mega menu */}
        <div className={`hidden lg:block absolute left-0 right-0 top-[68px] bg-chalk text-ink border-t border-ink/10 transition-all duration-500 overflow-hidden ${shop ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"}`}>
          <div className="wrap py-8 grid grid-cols-5 gap-6">
            {CATS.map((c) => (
              <TLink key={c.id} href={`/collections/${c.id}`} className="group">
                <div className="ph aspect-[4/5] mb-3"><img loading="lazy" decoding="async" src={c.img} alt="" className="transition-transform duration-1000 group-hover:scale-105" /></div>
                <div className="eyebrow">{c.label}</div>
              </TLink>
            ))}
            <div className="flex flex-col justify-between">
              <div className="eyebrow opacity-60">All</div>
              <div className="flex flex-col gap-3 font-display text-3xl">
                <TLink href="/collections/all" className="link-u w-fit">Shop all</TLink>
                <TLink href="/collections/new" className="link-u w-fit">New in</TLink>
                <TLink href="/wishlist" className="link-u w-fit">Wishlist</TLink>
              </div>
            </div>
          </div>
        </div>
      </header>
      {/* mobile menu */}
      <div className={`fixed inset-0 z-40 bg-chalk text-ink pt-24 pb-10 wrap flex flex-col justify-between overflow-hidden transition-transform duration-700 ease-[cubic-bezier(.7,0,.2,1)] ${menu ? "translate-y-0" : "-translate-y-full"}`}>
        <div className="flex flex-col gap-1 mega text-[11vw] sm:text-7xl">
          {CATS.map((c) => <TLink key={c.id} href={`/collections/${c.id}`}>{c.label}</TLink>)}
        </div>
        <div className="grid grid-cols-2 gap-3 eyebrow">
          {[{ h: "/collections/all", l: "Shop all" }, ...NAV, { h: "/wishlist", l: "Wishlist" }].map((n) => <TLink key={n.h} href={n.h}>{n.l}</TLink>)}
        </div>
      </div>
    </>
  );
}
