import { useEffect, useRef } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Lenis from "lenis";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Preloader from "./components/Preloader";
import { usePageMotion } from "./hooks/motion";
import { gsap, ScrollTrigger, reduced, scroll } from "./lib";
import Home from "./pages/Home";
import Work from "./pages/Work";
import Project from "./pages/Project";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import { PROJECTS } from "./data/projects";

export default function App() {
  const main = useRef<HTMLElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    if (reduced()) return;
    const lenis = new Lenis({ lerp: 0.1 });
    scroll.lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(raf); lenis.destroy(); scroll.lenis = null; };
  }, []);

  useEffect(() => {
    const project = PROJECTS.find((p) => pathname === `/work/${p.id}`);
    const page = project?.title ?? { "/work": "Work", "/about": "About", "/contact": "Contact" }[pathname];
    document.title = page ? `${page} | Rushikesh Aware` : "Rushikesh Aware | Full Stack Developer";
  }, [pathname]);

  usePageMotion(main, pathname);

  // Move focus to the new page so keyboard and screen reader users follow along.
  const last = useRef(pathname);
  useEffect(() => {
    if (last.current === pathname) return;
    last.current = pathname;
    main.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Preloader />
      <Header />
      <main id="main" ref={main} key={pathname} tabIndex={-1} className="outline-none">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/:id" element={<Project />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
