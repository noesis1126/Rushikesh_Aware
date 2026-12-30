import { useRef } from "react";
import { useGSAPEffect } from "../hooks/useGSAPEffect";
import { gsap, ScrollTrigger, reduced } from "../lib";

/** Endless row that follows the scroll direction. */
export default function Marquee({ children, speed = 30, reverse = false, className = "" }:
  { children: React.ReactNode; speed?: number; reverse?: boolean; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAPEffect(() => {
    if (reduced()) return;
    const base = reverse ? -1 : 1;
    const tween = gsap.fromTo(".track", { xPercent: 0 }, { xPercent: -50, duration: speed, ease: "none", repeat: -1 });
    tween.totalTime(speed * 100).timeScale(base);
    ScrollTrigger.create({ onUpdate: (s) => gsap.to(tween, { timeScale: s.direction * base, duration: 0.4, overwrite: true }) });
  }, ref, []);
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div className="track flex w-max">
        <div className="flex shrink-0">{children}</div>
        <div className="flex shrink-0" aria-hidden>{children}</div>
      </div>
    </div>
  );
}
