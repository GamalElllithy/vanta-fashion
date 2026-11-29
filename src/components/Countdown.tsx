
import { useEffect, useState } from "react";
export default function Countdown({ to, className = "" }: { to: string; className?: string }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => { setNow(Date.now()); const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const diff = now === null ? 0 : Math.max(0, new Date(to).getTime() - now);
  const parts = [["Days", Math.floor(diff / 864e5)], ["Hours", Math.floor(diff / 36e5) % 24], ["Min", Math.floor(diff / 6e4) % 60], ["Sec", Math.floor(diff / 1e3) % 60]] as const;
  return (
    <div className={`flex gap-5 md:gap-9 ${className}`} aria-label="Drop countdown">
      {parts.map(([l, v]) => (
        <div key={l}><div className="mega text-5xl md:text-8xl tabular-nums">{String(now === null ? 0 : v).padStart(2, "0")}</div><div className="eyebrow mt-2 opacity-60">{l}</div></div>
      ))}
    </div>
  );
}
