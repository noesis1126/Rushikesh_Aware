import { createContext, useCallback, useContext, useEffect, useRef } from "react";
import { useLocation, useNavigate, useNavigationType } from "react-router-dom";
import { gsap, reduced, scroll, ScrollTrigger } from "../lib";

const Ctx = createContext<(to: string) => void>(() => {});
export const useGo = () => useContext(Ctx);

/** Curved panel wipe between pages. */
export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const panel = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const navigate = useNavigate();
  const { pathname, key } = useLocation();
  const type = useNavigationType();
  const saved = useRef(new Map<string, number>());

  // Back and forward return to where the visitor was.
  useEffect(() => {
    const y = saved.current.get(key);
    if (type !== "POP" || y === undefined) return;
    const t = setTimeout(() => {
      scroll.lenis?.resize();
      scroll.lenis?.scrollTo(y, { immediate: true, force: true });
      window.scrollTo(0, y);
      ScrollTrigger.refresh();
    }, 80);
    return () => clearTimeout(t);
  }, [key, type]);

  const jump = (to: string) => {
    navigate(to);
    scroll.lenis?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
    requestAnimationFrame(() => ScrollTrigger.refresh());
  };

  const go = useCallback((to: string) => {
    if (to === pathname || busy.current) return;
    saved.current.set(key, window.scrollY);
    if (reduced()) return jump(to);
    busy.current = true;
    gsap.timeline({ onComplete: () => { busy.current = false; } })
      .set(panel.current, { display: "block", yPercent: 110 })
      .to(panel.current, { yPercent: 0, duration: 0.55, ease: "power3.inOut" })
      .add(() => jump(to))
      .to(panel.current, { yPercent: -125, duration: 0.65, ease: "power3.inOut" }, "+=0.1")
      .set(panel.current, { display: "none" });
  }, [pathname, key]);

  return (
    <Ctx.Provider value={go}>
      {children}
      <div ref={panel} aria-hidden className="wipe" />
    </Ctx.Provider>
  );
}
