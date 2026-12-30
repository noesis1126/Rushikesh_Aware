import { useLayoutEffect, useRef, useState } from "react";
import { gsap, reduced } from "../lib";
import { PROFILE } from "../data/profile";

const seen = () => { try { return !!sessionStorage.getItem("seen"); } catch { return false; } };

/** Counter that lifts like a curtain. Plays once per visit. */
export default function Preloader() {
  const [done, setDone] = useState(() => seen() || reduced());
  const root = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    if (done) return;
    const c = { v: 0 };
    const tl = gsap.timeline({
      onComplete: () => { try { sessionStorage.setItem("seen", "1"); } catch { /* private mode */ } setDone(true); },
    });
    tl.to(c, { v: 100, duration: 0.7, ease: "power2.inOut",
      onUpdate: () => { if (num.current) num.current.textContent = String(Math.round(c.v)); } })
      .to(root.current, { yPercent: -125, duration: 0.6, ease: "power4.inOut" }, "+=0.1");
    return () => { tl.kill(); };
  }, [done]);

  if (done) return null;
  return (
    <div ref={root} className="preloader">
      <p className="text-xl">{PROFILE.name}</p>
      <p className="font-display text-[28vw] leading-none md:text-[16vw]"><span ref={num}>0</span></p>
    </div>
  );
}
