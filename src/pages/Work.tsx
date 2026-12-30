import { useSearchParams } from "react-router-dom";
import Segmented from "../components/Segmented";
import { FILTERS, PROJECTS, matches, type Filter } from "../data/projects";
import WorkList from "../components/WorkList";
import ProjectImage from "../components/ProjectImage";
import TLink from "../components/TLink";

export default function Work() {
  // Kept in the address so Back and shared links restore the same view.
  const [params, setParams] = useSearchParams();
  const filter: Filter = FILTERS.find((f) => f === params.get("filter")) ?? "All";
  const grid = params.get("view") === "grid";
  const set = (name: string, v: string) => setParams((p) => { p.set(name, v); return p; }, { replace: true });
  const list = PROJECTS.filter((p) => matches(p, filter));
  return (
    <section className="wrap page">
      <h1 data-split className="display h1">Things I’ve built</h1>
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 pb-8">
        <Segmented label="Filter projects" options={FILTERS} value={filter} onChange={(f) => set("filter", f)} />
        <Segmented label="View" options={["List", "Grid"] as const} value={grid ? "Grid" : "List"}
          onChange={(v) => set("view", v.toLowerCase())} className="!hidden md:!flex" />
        <p role="status" className="sr-only">{list.length} projects shown</p>
      </div>
      {grid ? (
        <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2">
          {list.map((p) => (
            <li key={p.id}>
              <TLink to={`/work/${p.id}`} className="group block">
                <div className="aspect-[4/3] overflow-hidden rounded-xl bg-line">
                  <ProjectImage project={p} className="h-full w-full transition-transform duration-700 group-hover:scale-105" />
                </div>
                <h2 className="mt-4 font-display text-2xl">{p.title}</h2>
                <p className="text-muted">{p.subtitle}</p>
              </TLink>
            </li>
          ))}
        </ul>
      ) : <WorkList key={filter} projects={list} />}
    </section>
  );
}
