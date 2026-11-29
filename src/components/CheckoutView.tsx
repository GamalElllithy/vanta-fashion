
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import TLink from "./TLink";
import { useGo } from "./Providers";
import { useStore, totals, useReady } from "@/lib/store";
import { byId, fmt } from "@/lib/data";

const schema = z.object({
  name: z.string().min(2, "Enter your full name"),
  email: z.string().min(1, "Enter your email").email("That email does not look right"),
  phone: z.string().regex(/^[+\d][\d\s-]{6,}$/, "Enter a valid phone number"),
  address: z.string().min(5, "Enter your street address"),
  city: z.string().min(2, "Enter your city"),
  postcode: z.string().min(3, "Enter a postcode"),
  country: z.string().min(1),
  method: z.enum(["card", "cod"]),
  card: z.string().optional(), expiry: z.string().optional(), cvc: z.string().optional(),
}).superRefine((v, ctx) => {
  if (v.method === "card") {
    if (!/^\d{4}\s?\d{4}\s?\d{4}\s?\d{4}$/.test(v.card ?? "")) ctx.addIssue({ code: "custom", path: ["card"], message: "Enter a 16 digit card number" });
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(v.expiry ?? "")) ctx.addIssue({ code: "custom", path: ["expiry"], message: "Use MM/YY" });
    if (!/^\d{3,4}$/.test(v.cvc ?? "")) ctx.addIssue({ code: "custom", path: ["cvc"], message: "3 or 4 digits" });
  }
});
type F = z.infer<typeof schema>;

export default function CheckoutView() {
  const { cart, clear, setOrder } = useStore(); const ready = useReady(); const go = useGo(); const router = { push: useNavigate() };
  const t = totals(ready ? cart : []);
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm<F>({ resolver: zodResolver(schema), defaultValues: { country: "Egypt", method: "card" } });
  const method = watch("method");
  const submit = async (v: F) => {
    await new Promise((r) => setTimeout(r, 700));
    const number = "VNT-" + Math.floor(100000 + Math.random() * 900000);
    setOrder({ number, items: cart, subtotal: t.subtotal, shipping: t.shipping, total: t.total, name: v.name, email: v.email, city: v.city, method: v.method === "card" ? "Card" : "Cash on delivery", date: new Date().toISOString() });
    clear(); go("/order/confirmation");
    void router;
  };
  const F = ({ id, label, ph, type = "text", half }: { id: keyof F; label: string; ph?: string; type?: string; half?: boolean }) => (
    <label className={`block ${half ? "" : "md:col-span-2"}`}><span className="eyebrow opacity-60">{label}</span><input type={type} placeholder={ph} className="field" {...register(id as any)} aria-invalid={!!errors[id]} />{errors[id] && <p className="err">{errors[id]!.message as string}</p>}</label>
  );
  if (ready && cart.length === 0) return <div className="pt-[68px] wrap pb-20"><div className="pt-16 md:pt-24"><h1 className="mega text-[16vw] md:text-8xl mb-8">Nothing to check out.</h1><TLink href="/collections/all" className="btn">Shop the collection</TLink></div></div>;
  return (
    <div className="pt-[68px] wrap">
      <div className="pt-20 md:pt-28 pb-12"><div className="eyebrow opacity-60 mb-5">Secure checkout</div><h1 className="mega text-[18vw] md:text-[9vw]">Checkout</h1></div>
      <form onSubmit={handleSubmit(submit)} noValidate className="grid lg:grid-cols-[1.5fr_1fr] gap-14 pb-10">
        <div className="flex flex-col gap-12">
          <section><div className="font-display text-3xl mb-6">Contact</div><div className="grid md:grid-cols-2 gap-x-8 gap-y-5">{F({ id: "name", label: "Full name", ph: "Your name" })}{F({ id: "email", label: "Email", ph: "you@email.com", type: "email", half: true })}{F({ id: "phone", label: "Phone", ph: "+20 100 000 0000", half: true })}</div></section>
          <section><div className="font-display text-3xl mb-6">Delivery</div><div className="grid md:grid-cols-2 gap-x-8 gap-y-5">{F({ id: "address", label: "Street address" })}{F({ id: "city", label: "City", half: true })}{F({ id: "postcode", label: "Postcode", half: true })}
            <label className="block md:col-span-2"><span className="eyebrow opacity-60">Country</span><select className="field" {...register("country")}>{["Egypt", "United Arab Emirates", "Saudi Arabia", "United Kingdom", "United States", "France", "Germany"].map((c) => <option key={c}>{c}</option>)}</select></label></div></section>
          <section><div className="font-display text-3xl mb-6">Payment</div>
            <div className="flex gap-3 mb-6">{(["card", "cod"] as const).map((m) => <label key={m} className={`chip cursor-pointer ${method === m ? "on" : ""}`}><input type="radio" value={m} className="sr-only" {...register("method")} />{m === "card" ? "Card" : "Cash on delivery"}</label>)}</div>
            {method === "card" ? <div className="grid md:grid-cols-2 gap-x-8 gap-y-5">{F({ id: "card", label: "Card number", ph: "0000 0000 0000 0000" })}{F({ id: "expiry", label: "Expiry", ph: "MM/YY", half: true })}{F({ id: "cvc", label: "CVC", ph: "123", half: true })}</div> : <p className="text-sm opacity-70">Pay in cash when the order arrives. Available in Egypt only.</p>}
          </section>
        </div>
        <aside className="lg:sticky lg:top-24 self-start bg-ink text-chalk dark p-8 md:p-10">
          <div className="eyebrow mb-6">Your order</div>
          <div className="flex flex-col gap-5 mb-6 max-h-[360px] overflow-auto" data-lenis-prevent>{(ready ? cart : []).map((i) => { const p = byId(i.id)!; const c = p.colors.find((x) => x.name === i.color) ?? p.colors[0]; return (
            <div key={i.key} className="flex gap-4"><div className="ph w-16 aspect-[3/4] shrink-0"><img loading="lazy" decoding="async" src={c.images[0]} alt="" /></div><div className="flex-1 text-sm"><div className="font-semibold">{p.name}</div><div className="opacity-60 text-xs mt-1">{i.color} / {i.size} · Qty {i.qty}</div></div><div className="text-sm">{fmt(p.price * i.qty)}</div></div>); })}</div>
          <div className="line my-5" />
          <div className="flex justify-between mb-2 text-sm"><span className="opacity-70">Subtotal</span><span>{fmt(t.subtotal)}</span></div>
          <div className="flex justify-between mb-5 text-sm"><span className="opacity-70">Shipping</span><span>{t.shipping ? fmt(t.shipping) : "Free"}</span></div>
          <div className="flex justify-between items-baseline mb-8"><span className="eyebrow">Total</span><span className="mega text-5xl">{fmt(t.total)}</span></div>
          <button className="btn w-full !bg-accent !text-ink !border-accent hover:!bg-chalk" disabled={isSubmitting}>{isSubmitting ? "Placing order..." : "Place order"}</button>
        </aside>
      </form>
    </div>
  );
}
