import { CERTS, EDUCATION, PROFILE, SKILLS } from "../data/profile";
import Experience from "../sections/Experience";
import Magnetic from "../components/Magnetic";

export default function About() {
  return (
    <>
      <section className="wrap page">
        <h1 data-split className="display h1">From Pune, shipping to real users</h1>
        <div className="mt-14 grid items-start gap-10 md:grid-cols-[1.3fr_1fr] md:gap-20">
          <div className="max-w-[60ch] space-y-6 text-xl">
            <p>I’m {PROFILE.name}, a full stack developer with more than 1.5 years of professional experience.</p>
            <p>I’ve built commerce and delivery platforms, a civic-tech mobile app and real-time audio tools. I like owning a feature from the database query to the last pixel.</p>
            <Magnetic href={PROFILE.resume} download className="pill-solid">Download resume</Magnetic>
          </div>
          <div className="aspect-[3/4] overflow-hidden rounded-t-full">
            <img src="/images/about.png" alt={`${PROFILE.name} standing beside a white SUV`} className="h-[112%] w-full object-cover" data-parallax="-10" />
          </div>
        </div>
      </section>
      <section className="wrap py-16">
        <h2 data-split className="display h2 mb-10">What I work with</h2>
        <dl className="border-t border-line">
          {Object.entries(SKILLS).map(([k, v]) => (
            <div key={k} className="grid gap-2 border-b border-line py-6 md:grid-cols-[1fr_2fr]">
              <dt className="font-display text-2xl">{k}</dt><dd className="text-lg">{v.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>
      <Experience />
      <section className="wrap grid gap-16 pb-28 md:grid-cols-2">
        <div>
          <h2 className="display mb-6 text-4xl">Education</h2>
          {EDUCATION.map((e) => (
            <div key={e.title} className="border-t border-line py-5">
              <h3 className="text-xl">{e.title}</h3><p className="text-muted">{e.place}, {e.period}</p>
            </div>
          ))}
        </div>
        <div>
          <h2 className="display mb-6 text-4xl">Certifications</h2>
          <ul>{CERTS.map((c) => <li key={c} className="border-t border-line py-5 text-lg">{c}</li>)}</ul>
        </div>
      </section>
    </>
  );
}
