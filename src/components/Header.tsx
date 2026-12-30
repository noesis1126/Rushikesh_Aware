import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import TLink from "./TLink";
import { NAV, PROFILE, SOCIALS } from "../data/profile";
import { scroll } from "../lib";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const { pathname } = useLocation();
  const btn = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 80);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => {
    if (menu.current) menu.current.inert = !open;
    if (!open) return;
    const rest = document.querySelectorAll<HTMLElement>("main, footer");
    rest.forEach((el) => (el.inert = true));
    const focus = setTimeout(() => menu.current?.querySelector("a")?.focus(), 200);
    scroll.lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } };
    window.addEventListener("keydown", esc);
    return () => {
      clearTimeout(focus);
      rest.forEach((el) => (el.inert = false));
      scroll.lenis?.start();
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", esc);
    };
  }, [open]);

  const light = pathname === "/" && !solid && !open;

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-4 md:px-10 md:py-6 ${light ? "text-paper" : "text-ink"}`}>
        <TLink to="/" className={`font-medium transition-opacity ${solid || open ? "md:invisible md:opacity-0" : ""}`}>{PROFILE.name}</TLink>
        <nav className={`hidden gap-8 transition-opacity md:flex ${solid || open ? "invisible opacity-0" : ""}`}>
          {NAV.slice(1).map((n) => <TLink key={n.to} to={n.to} className="nav-link" aria-current={pathname.startsWith(n.to) ? "page" : undefined}>{n.label}</TLink>)}
        </nav>
        <button ref={btn} onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu"
          className={`menu-btn ${solid || open ? "" : "md:pointer-events-none md:scale-0"}`}>
          {open ? "Close" : "Menu"}
        </button>
      </header>
      <div className={`menu-shade ${open ? "is-open" : ""}`} onClick={() => setOpen(false)} />
      <div id="menu" ref={menu} className={`menu ${open ? "is-open" : ""}`}>
        <nav className="flex flex-col">
          {NAV.map((n, i) => (
            <TLink key={n.to} to={n.to} className="menu-link" style={{ transitionDelay: open ? `${0.15 + i * 0.06}s` : "0s" }}
              aria-current={pathname === n.to ? "page" : undefined}>{n.label}</TLink>
          ))}
        </nav>
        <div className="flex flex-wrap gap-6 border-t border-white/20 pt-6">
          {SOCIALS.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="nav-link">{s.label}</a>)}
        </div>
      </div>
    </>
  );
}
