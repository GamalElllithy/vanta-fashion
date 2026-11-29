
import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { useKey, useLockScroll } from "@/lib/motion";
export type Pic = { src: string; pos?: string; zoom?: number; label?: string };
export const picStyle = (p: Pic): React.CSSProperties => ({ objectPosition: p.pos ?? "50% 50%", transform: p.zoom ? `scale(${p.zoom})` : undefined, transformOrigin: p.pos ?? "50% 50%" });
export default function Viewer({ pics, start, onClose }: { pics: Pic[]; start: number | null; onClose: () => void }) {
  const [i, setI] = useState(0); const [z, setZ] = useState(false); const [o, setO] = useState("50% 50%");
  useEffect(() => { if (start !== null) { setI(start); setZ(false); } }, [start]);
  const open = start !== null;
  useKey("Escape", onClose, open); useKey("ArrowRight", () => setI((x) => (x + 1) % pics.length), open); useKey("ArrowLeft", () => setI((x) => (x - 1 + pics.length) % pics.length), open);
  useLockScroll(open);
  if (!open) return null;
  const p = pics[i];
  return (
    <div className="fixed inset-0 z-[85] bg-ink text-chalk dark flex flex-col fade-in" role="dialog" aria-label="Image viewer">
      <div className="h-[68px] wrap flex items-center justify-between shrink-0"><span className="eyebrow tabular-nums">{String(i + 1).padStart(2, "0")} / {String(pics.length).padStart(2, "0")} {p.label ? `· ${p.label}` : ""}</span>
        <div className="flex items-center gap-5"><button onClick={() => setZ(!z)} aria-label="Toggle zoom" className="flex items-center gap-2 eyebrow"><ZoomIn size={18} /> {z ? "Fit" : "Zoom"}</button><button onClick={onClose} aria-label="Close viewer"><X size={24} /></button></div></div>
      <div className="flex-1 relative overflow-hidden min-h-0" onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setO(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`); }}>
        <img loading="lazy" decoding="async" src={p.src} alt="" className={`absolute inset-0 w-full h-full ${z ? "object-cover cursor-zoom-out" : "object-contain cursor-zoom-in"} transition-transform duration-500`} style={z ? { transform: "scale(2.2)", transformOrigin: o } : p.zoom ? { objectFit: "cover", objectPosition: p.pos, transform: `scale(${p.zoom})`, transformOrigin: p.pos } : {}} onClick={() => setZ(!z)} />
        <button className="absolute left-3 top-1/2 -translate-y-1/2 w-12 h-12 grid place-items-center bg-chalk/10 hover:bg-chalk/25 rounded-full" onClick={() => setI((i - 1 + pics.length) % pics.length)} aria-label="Previous"><ChevronLeft /></button>
        <button className="absolute right-3 top-1/2 -translate-y-1/2 w-12 h-12 grid place-items-center bg-chalk/10 hover:bg-chalk/25 rounded-full" onClick={() => setI((i + 1) % pics.length)} aria-label="Next"><ChevronRight /></button>
      </div>
    </div>
  );
}
