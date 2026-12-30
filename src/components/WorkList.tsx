import { useRef, useState } from "react";
import TLink from "./TLink";
import ProjectImage from "./ProjectImage";
import type { Project } from "../data/projects";
import { useGSAPEffect } from "../hooks/useGSAPEffect";
import { gsap, finePointer } from "../lib";

/** Rows with a preview that follows the mouse. Touch screens show images inline. */
export default function WorkList({ projects }: { projects: Project[] }) {
  const root = useRef<HTMLDivElement>(null);
  const float = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [show, setShow] = useState(false);
  const move = useRef<(x: number, y: number, jump?: boolean) => void>(() => {});

  useGSAPEffect(() => {
    if (!finePointer()) return;
    gsap.set([float.current, cursor.current], { xPercent: -50, yPercent: -50 });
    const fx = gsap.quickTo(float.current, "x", { duration: 0.7, ease: "power3" });
    const fy = gsap.quickTo(float.current, "y", { duration: 0.7, ease: "power3" });
    const cx = gsap.quickTo(cursor.current, "x", { duration: 0.25, ease: "power3" });
    const cy = gsap.quickTo(cursor.current, "y", { duration: 0.25, ease: "power3" });
    move.current = (x, y, jump) => {
  // jump: start at the pointer instead of gliding in from the old spot
  fx(x, jump ? x : undefined); fy(y, jump ? y : undefined);
  cx(x, jump ? x : undefined); cy(y, jump ? y : undefined);
};
  }, root, []);

  return (
    <div ref={root}>
      <ul className="border-t border-line" onPointerMove={(e) => move.current(e.clientX, e.clientY)}
        onPointerLeave={() => setShow(false)}>
        {projects.map((p, i) => (
          <li key={p.id} className="border-b border-line">
            <TLink to={`/work/${p.id}`} className="work-row"
              onPointerEnter={(e) => { if (e.pointerType === "mouse") { move.current(e.clientX, e.clientY, !show); setActive(i); setShow(true); } }}>
              <ProjectImage project={p} className="touch-img" />
              <span className="work-title">{p.title}</span>
              <span className="text-muted md:text-right">{p.role}<br className="hidden md:block" /><span className="md:hidden">, </span>{p.year}</span>
            </TLink>
          </li>
        ))}
      </ul>
      <div ref={float} aria-hidden className={`float ${show ? "is-on" : ""}`}>
        <div className="h-full transition-transform duration-500 ease-out" style={{ transform: `translateY(-${active * 100}%)` }}>
          {projects.map((p) => <ProjectImage key={p.id} project={p} className="h-full w-full" />)}
        </div>
      </div>
      <div ref={cursor} aria-hidden className={`cursor ${show ? "is-on" : ""}`}>View</div>
    </div>
  );
}
