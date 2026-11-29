import TLink from "./TLink";
import Newsletter from "./Newsletter";
export default function Footer() {
  return (
    <footer className="bg-ink text-chalk dark mt-32 pt-20 overflow-hidden">
      <div className="wrap grid md:grid-cols-[1.3fr_1fr_1fr_1fr] gap-12 pb-16">
        <div>
          <div className="eyebrow mb-5">Join the list</div>
          <p className="font-display text-3xl md:text-4xl leading-tight mb-8 max-w-md">First access to every drop and the archive.</p>
          <Newsletter dark />
        </div>
        <div className="flex flex-col gap-3 text-sm">
          <div className="eyebrow opacity-50 mb-2">Shop</div>
          <TLink href="/collections/women" className="link-u w-fit">Women</TLink><TLink href="/collections/men" className="link-u w-fit">Men</TLink>
          <TLink href="/collections/streetwear" className="link-u w-fit">Street Culture</TLink><TLink href="/collections/essentials" className="link-u w-fit">Essentials</TLink>
        </div>
        <div className="flex flex-col gap-3 text-sm">
          <div className="eyebrow opacity-50 mb-2">Explore</div>
          <TLink href="/lookbook" className="link-u w-fit">Lookbook</TLink><TLink href="/style-builder" className="link-u w-fit">Style Builder</TLink>
          <TLink href="/archive" className="link-u w-fit">The Drop Archive</TLink><TLink href="/journal" className="link-u w-fit">Journal</TLink><TLink href="/about" className="link-u w-fit">About VANTA</TLink>
        </div>
        <div className="flex flex-col gap-3 text-sm">
          <div className="eyebrow opacity-50 mb-2">Help</div>
          <span>Free shipping over $300</span><span>30-day returns</span><span>Size guide on every product</span><span>care@vanta.studio</span>
        </div>
      </div>
      <div className="mega text-[27vw] leading-[.75] text-center tracking-[.02em] select-none opacity-95 translate-y-[6%]" aria-hidden>VANTA</div>
      <div className="wrap py-5 flex justify-between eyebrow opacity-50 border-t border-chalk/10 bg-ink relative"><span>© 2026 VANTA</span><span>Beyond the ordinary</span></div>
    </footer>
  );
}
