
import { Check } from "lucide-react";
import TLink from "./TLink";
import { useStore, useReady } from "@/lib/store";
import { byId, fmt } from "@/lib/data";
export default function ConfirmationView() {
  const { order } = useStore(); const ready = useReady();
  if (!ready) return <div className="min-h-[60vh]" />;
  if (!order) return <div className="pt-[68px] wrap pb-20"><div className="pt-16 md:pt-24"><h1 className="mega text-[16vw] md:text-8xl mb-8">No recent order.</h1><TLink href="/collections/all" className="btn">Shop the collection</TLink></div></div>;
  return (
    <div className="pt-[68px] wrap">
      <div className="pt-20 md:pt-28 pb-14 max-w-4xl">
        <div className="w-14 h-14 rounded-full bg-accent grid place-items-center mb-8 fade-in"><Check /></div>
        <div className="eyebrow opacity-60 mb-5">Order {order.number}</div>
        <h1 className="mega text-[16vw] md:text-[9vw] mb-8">Thank you, {order.name.split(" ")[0]}.</h1>
        <p className="opacity-70 max-w-lg">We sent the confirmation to {order.email}. Your order ships within two working days to {order.city}. Payment: {order.method}.</p>
      </div>
      <div className="grid lg:grid-cols-[1.6fr_1fr] gap-14 pb-10">
        <div className="border-t border-ink/20">{order.items.map((i) => { const p = byId(i.id)!; const c = p.colors.find((x) => x.name === i.color) ?? p.colors[0]; return (
          <div key={i.key} className="flex gap-5 py-6 border-b border-ink/15"><div className="ph w-24 aspect-[3/4]"><img loading="lazy" decoding="async" src={c.images[0]} alt="" /></div><div className="flex-1"><div className="font-display text-2xl">{p.name}</div><div className="text-sm opacity-60 mt-1">{i.color} / {i.size} · Qty {i.qty}</div></div><div className="font-semibold">{fmt(p.price * i.qty)}</div></div>); })}</div>
        <div className="bg-ink text-chalk dark p-8 self-start"><div className="flex justify-between mb-2"><span className="opacity-70">Subtotal</span><span>{fmt(order.subtotal)}</span></div><div className="flex justify-between mb-6"><span className="opacity-70">Shipping</span><span>{order.shipping ? fmt(order.shipping) : "Free"}</span></div><div className="line mb-6" /><div className="flex justify-between items-baseline"><span className="eyebrow">Total</span><span className="mega text-5xl">{fmt(order.total)}</span></div><TLink href="/collections/all" className="btn mt-8 w-full !bg-accent !text-ink !border-accent">Keep shopping</TLink></div>
      </div>
    </div>
  );
}
