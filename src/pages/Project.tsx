import { useParams } from "react-router-dom";
import { PROJECTS } from "../data/projects";
import ProjectImage from "../components/ProjectImage";
import Magnetic from "../components/Magnetic";
import TLink from "../components/TLink";
import NotFound from "./NotFound";

export default function Project() {
  const { id } = useParams();
  const i = PROJECTS.findIndex((p) => p.id === id);
  if (i < 0) return <NotFound />;
  const p = PROJECTS[i];
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  return (
    <article key={p.id} className="wrap page">
      <TLink to="/work" className="nav-link mb-6 text-muted">All projects</TLink>
      <h1 data-split className="display h1">{p.title}</h1>
      <p className="mt-4 text-xl text-muted">{p.subtitle}</p>
      <dl className="mt-10 grid gap-6 border-y border-line py-6 sm:grid-cols-3">
        <div><dt className="text-muted">My role</dt><dd>{p.role}</dd></div>
        <div><dt className="text-muted">Year</dt><dd>{p.year}</dd></div>
        <div><dt className="text-muted">Built with</dt><dd>{p.tags.join(", ")}</dd></div>
      </dl>
      <div className={`mt-10 overflow-hidden rounded-xl bg-line ${p.wide ? "" : "aspect-[4/3] md:aspect-[16/9]"}`}>
        <ProjectImage project={p} eager className={p.wide ? "h-auto w-full" : "h-full w-full"} />
      </div>
      <div className="mt-14 grid gap-10 md:grid-cols-2 md:gap-16">
        <p className="font-display text-2xl md:text-3xl">{p.description}</p>
        <ul className="space-y-4 text-lg">{p.highlights?.map((h) => <li key={h} className="border-b border-line pb-4">{h}</li>)}</ul>
      </div>
      {p.about && (
        <dl className="mt-16 border-t border-line">
          {p.about.map((a) => (
            <div key={a.title} className="grid gap-3 border-b border-line py-8 md:grid-cols-[1fr_2fr]">
              <dt className="font-display text-2xl">{a.title}</dt><dd className="max-w-[65ch] text-lg">{a.text}</dd>
            </div>
          ))}
        </dl>
      )}
      <div className="mt-12 flex flex-wrap gap-4">
        {p.liveUrl && <Magnetic href={p.liveUrl} className="pill-solid">{p.role === "UI/UX Design" ? "Open prototype" : "Visit live site"}</Magnetic>}
        {p.codeUrl && <Magnetic href={p.codeUrl} className="pill-line">View code</Magnetic>}
      </div>
      <TLink to={`/work/${next.id}`} className="mt-24 block border-t border-line pt-8">
        <span className="text-muted">Next project</span>
        <span className="display block text-[clamp(2.5rem,7vw,6rem)]">{next.title}</span>
      </TLink>
    </article>
  );
}
