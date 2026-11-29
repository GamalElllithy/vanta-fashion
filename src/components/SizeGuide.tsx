
import { useState } from "react";
import { X } from "lucide-react";
import { useKey, useLockScroll } from "@/lib/motion";
const ROWS = [["XS", "84-89", "68-72", "88-92", "160-168"], ["S", "90-95", "73-78", "93-98", "168-175"], ["M", "96-101", "79-84", "99-104", "175-182"], ["L", "102-108", "85-92", "105-111", "182-188"], ["XL", "109-116", "93-101", "112-119", "188-196"]];
export default function SizeGuide({ open, onClose, onPick }: { open: boolean; onClose: () => void; onPick?: (s: string) => void }) {
  const [h, setH] = useState(176); const [w, setW] = useState(72); const [fit, setFit] = useState<"slim" | "regular" | "relaxed">("regular");
  useKey("Escape", onClose, open); useLockScroll(open);
  if (!open) return null;
  const bmi = w / Math.pow(h / 100, 2);
  let idx = bmi < 19.5 ? 0 : bmi < 22 ? 1 : bmi < 25 ? 2 : bmi < 28 ? 3 : 4;
  if (h > 186) idx = Math.min(4, idx + 1); if (h < 166) idx = Math.max(0, idx - 1);
  idx = Math.max(0, Math.min(4, idx + (fit === "slim" ? 1 : fit === "relaxed" ? -1 : 0)));
  const rec = ROWS[idx][0];
  return (
    <div className="fixed inset-0 z-[75] flex items-center justify-center p-3 md:p-8" role="dialog" aria-label="Size guide">
      <div className="absolute inset-0 bg-ink/60 fade-in" onClick={onClose} />
      <div className="relative bg-chalk w-full max-w-3xl max-h-full overflow-auto p-7 md:p-10 fade-in" data-lenis-prevent>
        <button className="absolute right-5 top-5" onClick={onClose} aria-label="Close"><X /></button>
        <div className="eyebrow opacity-60 mb-3">Size guide</div>
        <h3 className="mega text-5xl mb-8">Find your size.</h3>
        <div className="grid md:grid-cols-2 gap-10">
          <div className="flex flex-col gap-7">
            <label className="block"><div className="eyebrow flex justify-between mb-3"><span>Height</span><span>{h} cm</span></div><input type="range" min={150} max={200} value={h} onChange={(e) => setH(+e.target.value)} /></label>
            <label className="block"><div className="eyebrow flex justify-between mb-3"><span>Weight</span><span>{w} kg</span></div><input type="range" min={45} max={130} value={w} onChange={(e) => setW(+e.target.value)} /></label>
            <div><div className="eyebrow mb-3">Preferred fit</div><div className="flex gap-2">{(["slim", "regular", "relaxed"] as const).map((f) => <button key={f} onClick={() => setFit(f)} className={`chip ${fit === f ? "on" : ""}`}>{f}</button>)}</div></div>
          </div>
          <div className="bg-ink text-chalk p-8 flex flex-col justify-between min-h-[200px]">
            <div className="eyebrow opacity-60">We suggest</div>
            <div className="mega text-8xl" key={rec}>{rec}</div>
            {onPick ? <button className="btn !bg-accent !text-ink !border-accent" onClick={() => { onPick(rec); onClose(); }}>Use size {rec}</button> : null}
          </div>
        </div>
        <div className="mt-10 overflow-x-auto"><table className="w-full text-sm text-left min-w-[480px]"><thead><tr className="eyebrow opacity-60 border-b border-ink/20">{["Size", "Chest (cm)", "Waist (cm)", "Hip (cm)", "Height (cm)"].map((c) => <th key={c} className="py-3 pr-4 font-semibold">{c}</th>)}</tr></thead>
          <tbody>{ROWS.map((r) => <tr key={r[0]} className={`border-b border-ink/10 transition-colors ${r[0] === rec ? "bg-accent/60 font-semibold" : ""}`}>{r.map((c, i) => <td key={i} className="py-3 pr-4">{c}</td>)}</tr>)}</tbody></table></div>
      </div>
    </div>
  );
}
