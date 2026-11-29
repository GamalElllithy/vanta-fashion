import { useEffect } from "react";
import { Route, Routes, useParams, useLocation, Navigate } from "react-router-dom";
import Providers from "@/components/Providers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import SearchOverlay from "@/components/SearchOverlay";
import QuickView from "@/components/QuickView";
import Home from "@/components/Home";
import CollectionView from "@/components/CollectionView";
import ProductView from "@/components/ProductView";
import LookbookView from "@/components/LookbookView";
import ArchiveIndex from "@/components/ArchiveIndex";
import ArchiveStory from "@/components/ArchiveStory";
import StyleBuilder from "@/components/StyleBuilder";
import CartView from "@/components/CartView";
import CheckoutView from "@/components/CheckoutView";
import ConfirmationView from "@/components/ConfirmationView";
import WishlistView from "@/components/WishlistView";
import AboutView from "@/components/AboutView";
import { JournalIndex, JournalPost } from "@/pages/Journal";
import { COLLECTIONS, PRODUCTS, bySlug } from "@/lib/data";

const SLUGS = ["all", "new", "women", "men", "streetwear", "essentials"];

function Title({ t }: { t?: string }) {
  useEffect(() => { document.title = t ? `${t} | VANTA` : "VANTA | Beyond the Ordinary"; }, [t]);
  return null;
}
function NotFound() {
  return (<div className="wrap pt-48 pb-40"><Title t="Not found" /><div className="eyebrow opacity-60 mb-6">404</div><h1 className="mega text-[18vw] md:text-[11vw]">Lost</h1><a href="/" className="btn mt-10">Back to VANTA</a></div>);
}
function Product() { const { slug = "" } = useParams(); const p = bySlug(slug); if (!p) return <NotFound />; return <><Title t={p.name} /><ProductView key={slug} slug={slug} /></>; }
function Collection() { const { slug = "" } = useParams(); if (!SLUGS.includes(slug)) return <NotFound />; return <><Title t={slug === "all" ? "Shop all" : slug === "new" ? "New in" : slug[0].toUpperCase() + slug.slice(1)} /><CollectionView key={slug} slug={slug} /></>; }
function Archive() { const { no = "" } = useParams(); if (!COLLECTIONS.find((x) => x.no === no)) return <NotFound />; return <><Title t="The Drop Archive" /><ArchiveStory key={no} no={no} /></>; }
const T = ({ t, children }: { t: string; children: React.ReactNode }) => <><Title t={t} />{children}</>;

export default function App() {
  const { pathname } = useLocation();
  void pathname; void PRODUCTS;
  return (
    <Providers>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<><Title /><Home /></>} />
          <Route path="/collections" element={<Navigate to="/collections/all" replace />} />
          <Route path="/collections/:slug" element={<Collection />} />
          <Route path="/product/:slug" element={<Product />} />
          <Route path="/lookbook" element={<T t="The Lookbook"><LookbookView /></T>} />
          <Route path="/archive" element={<T t="The Drop Archive"><ArchiveIndex /></T>} />
          <Route path="/archive/:no" element={<Archive />} />
          <Route path="/style-builder" element={<T t="Style Builder"><StyleBuilder /></T>} />
          <Route path="/journal" element={<T t="Journal"><JournalIndex /></T>} />
          <Route path="/journal/:slug" element={<JournalPost />} />
          <Route path="/cart" element={<T t="Bag"><CartView /></T>} />
          <Route path="/checkout" element={<T t="Checkout"><CheckoutView /></T>} />
          <Route path="/order/confirmation" element={<T t="Order confirmed"><ConfirmationView /></T>} />
          <Route path="/wishlist" element={<T t="Wishlist"><WishlistView /></T>} />
          <Route path="/about" element={<T t="About VANTA"><AboutView /></T>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <CartDrawer />
      <SearchOverlay />
      <QuickView />
    </Providers>
  );
}
