
import ProductCard from "./ProductCard";
import TLink from "./TLink";
import { useStore, useReady } from "@/lib/store";
import { PRODUCTS } from "@/lib/data";
export default function WishlistView() {
  const { wishlist } = useStore(); const ready = useReady();
  const items = (ready ? wishlist : []).map((id) => PRODUCTS.find((p) => p.id === id)!).filter(Boolean);
  return (
    <div className="pt-[68px] wrap min-h-[80vh]">
      <div className="pt-20 md:pt-28 pb-14"><div className="eyebrow opacity-60 mb-5">Saved pieces</div><h1 className="mega text-[20vw] md:text-[11vw]">Wishlist</h1></div>
      {ready && items.length === 0 ? (
        <div className="py-16"><p className="font-display text-3xl mb-8 max-w-md">Tap the heart on any piece to save it here.</p><TLink href="/collections/all" className="btn">Browse the collection</TLink></div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-10">{items.map((p, i) => <ProductCard key={p.id} p={p} i={i} />)}</div>
      )}
    </div>
  );
}
