import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { PROFILE, SOCIALS } from "../data/profile";
import Magnetic from "./Magnetic";
import { useGSAPEffect } from "../hooks/useGSAPEffect";
import { gsap, reduced } from "../lib";

const time = () => new Intl.DateTimeFormat("en-IN", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" }).format(new Date());

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [now, setNow] = useState(time);
  const { pathname } = useLocation();

  useEffect(() => { const t = setInterval(() => setNow(time()), 15000); return () => clearInterval(t); }, []);
  useGSAPEffect(() => {
    if (reduced()) return;
    gsap.fromTo(inner.current, { yPercent: -35 }, {
      yPercent: 0, ease: "none",
      scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom bottom", scrub: true },
    });
  }, ref, [pathname]);

  return (
    <footer ref={ref} className="overflow-hidden bg-ink text-paper">
      <div ref={inner} className="wrap pb-8 pt-24 md:pt-36">
        <h2 className="display text-[clamp(3rem,10vw,9rem)]">Let’s work<br />together</h2>
        <div className="mt-12 flex flex-wrap gap-4 border-t border-white/20 pt-10">
          <Magnetic href={`mailto:${PROFILE.email}`} className="pill-pale break-all">{PROFILE.email}</Magnetic>
          <Magnetic href={`https://wa.me/${PROFILE.whatsapp}`} className="pill-light">WhatsApp {PROFILE.phone}</Magnetic>
        </div>
        <div className="mt-24 flex flex-col gap-6 text-sm text-white/70 sm:flex-row sm:justify-between">
          <p>{now} in Pune</p>
          <div className="flex gap-6">
            {SOCIALS.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="nav-link">{s.label}</a>)}
          </div>
        </div>
      </div>
    </footer>
  );
}
