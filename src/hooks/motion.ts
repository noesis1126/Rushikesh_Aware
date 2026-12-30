import { useGSAPEffect } from "./useGSAPEffect";
import { gsap, ScrollTrigger, SplitText, reduced, finePointer } from "../lib";

/** Line-by-line heading reveals and simple parallax inside a page. */
export function usePageMotion(ref: React.RefObject<HTMLElement | null>, key: string) {
  useGSAPEffect(() => {
    if (reduced()) return;
    gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
      SplitText.create(el, {
        type: "lines", mask: "lines", autoSplit: true,
        onSplit: (s) => gsap.from(s.lines, {
          yPercent: 110, duration: 1, stagger: 0.08, ease: "power4.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        }),
      });
    });
    gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
      gsap.to(el, {
        yPercent: Number(el.dataset.parallax), ease: "none",
        scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
      });
    });
    ScrollTrigger.refresh();
  }, ref, [key]);
}

export function useMagnetic(ref: React.RefObject<HTMLElement | null>, strength = 0.35) {
  useGSAPEffect(() => {
    const el = ref.current;
    if (!el || reduced() || !finePointer()) return;
    const x = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1,0.4)" });
    const y = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1,0.4)" });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - r.left - r.width / 2) * strength);
      y((e.clientY - r.top - r.height / 2) * strength);
    };
    const leave = () => { x(0); y(0); };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
  }, ref, []);
}
