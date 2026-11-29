
import { useEffect } from "react";
export const introState = { done: false };
export function onIntro(cb: () => void) {
  if (introState.done) { cb(); return () => {}; }
  const h = () => cb();
  window.addEventListener("vanta-intro", h, { once: true });
  return () => window.removeEventListener("vanta-intro", h);
}
export function useLockScroll(lock: boolean) {
  useEffect(() => {
    const l = (window as any).__lenis;
    if (lock) l?.stop(); else l?.start();
    return () => { (window as any).__lenis?.start(); };
  }, [lock]);
}
export function useKey(key: string, fn: (e: KeyboardEvent) => void, on = true) {
  useEffect(() => {
    if (!on) return;
    const h = (e: KeyboardEvent) => { if (e.key === key) fn(e); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  });
}
