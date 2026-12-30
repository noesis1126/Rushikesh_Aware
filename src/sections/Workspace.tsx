import { useRef } from "react";
import { useGSAPEffect } from "../hooks/useGSAPEffect";
import { gsap, reduced, finePointer } from "../lib";

const WORK = [
  { title: "Web apps", text: "Responsive React and TypeScript interfaces for platforms with several user roles.", tools: "React, TypeScript, Tailwind CSS" },
  { title: "APIs and backend", text: "REST APIs with login, role-based access and payments.", tools: "ASP.NET Core, Node.js, JWT, Razorpay" },
  { title: "Mobile apps", text: "Apps with GPS check-ins, offline sync and push notifications.", tools: "Flutter, Dart, Firebase" },
  { title: "Cloud and delivery", text: "Deployments and automated release pipelines.", tools: "Azure App Service, Azure DevOps, Docker" },
];

/** 3D render that floats and tilts toward the mouse, on the same grey as the main screen. */
export default function Workspace() {
  const root = useRef<HTMLElement>(null);
  const tilt = useRef<HTMLDivElement>(null);

  useGSAPEffect(() => {
    if (reduced()) return;
    gsap.to(".float-3d", { y: -18, duration: 2.8, ease: "sine.inOut", repeat: -1, yoyo: true });
    gsap.from(".stage-3d", { scale: 0.85, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "center center", scrub: true } });
    if (!finePointer()) return;
    gsap.set(tilt.current, { transformPerspective: 1000 });
    const rx = gsap.quickTo(tilt.current, "rotationX", { duration: 0.8, ease: "power3" });
    const ry = gsap.quickTo(tilt.current, "rotationY", { duration: 0.8, ease: "power3" });
    const el = root.current!;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      ry(((e.clientX - r.left) / r.width - 0.5) * 10);
      rx(-((e.clientY - r.top) / r.height - 0.5) * 8);
    };
    const leave = () => { rx(0); ry(0); };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
  }, root, []);

  return (
    <section ref={root} className="overflow-hidden bg-[#787c83] text-paper ">
      <div className="wrap grid gap-10 py-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:py-12">
        <div className="flex flex-col justify-center">
          <h2 data-split className="display text-[clamp(2.25rem,min(3.6vw,8svh),4rem)]">Web, mobile and cloud</h2>
          <p className="mt-3 max-w-[52ch] text-white lg:text-lg">One developer for the interface, the API, the database and the deployment.</p>
          <ul className="mt-6 border-t border-white/35">
            {WORK.map((w) => (
              <li key={w.title} className="group relative grid gap-1 border-b border-white/35 py-3 sm:grid-cols-[11rem_1fr] sm:gap-4 lg:py-[1.6svh]">
                <span aria-hidden className="absolute -bottom-px left-0 h-px w-0 bg-white transition-all duration-500 group-hover:w-full" />
                <h3 className="font-display text-xl">{w.title}</h3>
                <div>
                  <p className="text-[0.95rem] leading-snug">{w.text}</p>
                  <p className="mt-1 text-sm text-white/90">{w.tools}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="stage-3d relative order-first min-h-[240px] overflow-hidden sm:min-h-[380px] lg:order-none lg:min-h-0">
          <div ref={tilt} className="absolute inset-0">
            <img src="/images/workspace-cut.webp" width={1536} height={1024} loading="lazy"
              alt="3D illustration of a laptop with code, a phone and developer icons"
              className="float-3d h-full w-full object-contain lg:scale-110" />
          </div>
        </div>
      </div>
    </section>
  );
}
