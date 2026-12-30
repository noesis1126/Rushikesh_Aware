import Hero from "../sections/Hero";
import Workspace from "../sections/Workspace";
import Skills from "../sections/Skills";
import Experience from "../sections/Experience";
import WorkList from "../components/WorkList";
import Magnetic from "../components/Magnetic";
import { FEATURED, PROJECTS } from "../data/projects";

export default function Home() {
  return (
    <>
      <Hero />
      <section className="wrap grid gap-10 py-20 md:grid-cols-[2fr_1fr] md:gap-16 md:py-36">
        <p data-split className="font-display text-[clamp(1.8rem,3.6vw,3.25rem)] leading-[1.12]">
          I build web and mobile products from the database to the screen, then ship them to real users.
        </p>
        <div className="space-y-8">
          <p className="text-lg text-muted">React and TypeScript on the front, ASP.NET Core and Node.js behind, Flutter for mobile and Azure to run it.</p>
          <Magnetic to="/about" className="pill-dark">About me</Magnetic>
        </div>
      </section>
      <Workspace />
      <section className="wrap pb-10 pt-20 md:pt-32">
        <h2 data-split className="display h2 mb-10">Recent work</h2>
        <WorkList projects={FEATURED} />
        <div className="mt-12 text-center">
          <Magnetic to="/work" className="pill-line">All {PROJECTS.length} projects</Magnetic>
        </div>
      </section>
      <Skills />
      <Experience />
    </>
  );
}
