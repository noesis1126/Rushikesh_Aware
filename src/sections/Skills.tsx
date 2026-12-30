import Marquee from "../components/Marquee";
import { SKILLS } from "../data/profile";

const all = Object.values(SKILLS).flat();
const half = Math.ceil(all.length / 2);

export default function Skills() {
  return (
    <section className="overflow-hidden py-16 md:py-24" aria-label="Skills">
      <p className="sr-only">{all.join(", ")}</p>
      <div aria-hidden className="display select-none space-y-2 text-[clamp(2.5rem,7vw,6rem)]">
        {[all.slice(0, half), all.slice(half)].map((row, i) => (
          <Marquee key={i} speed={60} reverse={i === 1}>
            {row.map((s) => <span key={s} className="skill">{s}</span>)}
          </Marquee>
        ))}
      </div>
    </section>
  );
}
