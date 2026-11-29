
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
const schema = z.object({ email: z.string().min(1, "Enter your email").email("That email does not look right") });
export default function Newsletter({ dark }: { dark?: boolean }) {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<{ email: string }>({ resolver: zodResolver(schema) });
  const [done, setDone] = useState(false);
  return done ? (
    <p className="font-display text-2xl fade-in">You are on the list. Welcome to VANTA.</p>
  ) : (
    <form onSubmit={handleSubmit(() => { setDone(true); reset(); })} noValidate className={dark ? "dark" : ""}>
      <div className="flex items-end gap-3 max-w-md">
        <input {...register("email")} placeholder="Email address" className="field" aria-label="Email address" />
        <button className="pb-3" aria-label="Subscribe"><ArrowRight /></button>
      </div>
      {errors.email && <p className="err">{errors.email.message}</p>}
    </form>
  );
}
