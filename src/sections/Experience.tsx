import { EXPERIENCE } from "../data/profile";

export default function Experience() {
  return (
    <section className="wrap py-16 md:py-28">
      <h2 data-split className="display h2">Where I’ve worked</h2>
      <ol className="mt-10 border-t border-line">
        {EXPERIENCE.map((e) => (
          <li key={e.company} className="grid gap-4 border-b border-line py-10 md:grid-cols-[1fr_1.4fr] md:gap-12">
            <div>
              <h3 className="font-display text-3xl">{e.company}</h3>
              <p className="mt-2 text-muted">{e.role}<br />{e.period}</p>
            </div>
            <ul className="max-w-[65ch] space-y-3 text-lg">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
