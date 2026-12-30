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
    <section ref={root} className="band overflow-hidden text-paper lg:flex lg:h-[100svh] lg:min-h-[600px] lg:flex-col lg:justify-center lg:py-3">
      <div className="wrap grid items-center gap-6 py-10 md:grid-cols-2 lg:grid-cols-[1fr_1.6fr] lg:py-0">
        <div>
          <h2 data-split className="display text-[clamp(2.25rem,min(5vw,9svh),4.5rem)]">Web, mobile<br />and cloud</h2>
          <p className="mt-4 max-w-[40ch] text-lg text-white/90">One developer for the interface, the API, the database and the deployment.</p>
        </div>
        <div className="stage-3d">
          <div ref={tilt}>
            <img src="/images/workspace-cut.webp" width={1320} height={880} loading="lazy"
              alt="3D illustration of a laptop with code, a phone and developer icons"
              className="float-3d mx-auto h-auto w-full lg:-my-[5svh] lg:h-[66svh] lg:object-contain" />
          </div>
        </div>
      </div>
      <div className="wrap relative pb-10 lg:pb-0">
        <h3 data-split className="display text-2xl md:text-3xl">What I do</h3>
        <ul className="mt-3 grid border-t border-white/30 sm:grid-cols-2 lg:grid-cols-4">
          {WORK.map((w) => (
            <li key={w.title} className="group relative flex flex-col gap-2 border-b border-white/30 py-3 sm:pr-8">
              <span aria-hidden className="absolute -top-px left-0 h-px w-0 bg-white transition-all duration-500 group-hover:w-full" />
              <h4 className="font-display text-xl">{w.title}</h4>
              <p className="text-[0.95rem] leading-snug text-white/90">{w.text}</p>
              <p className="mt-auto text-sm text-white/80">{w.tools}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
