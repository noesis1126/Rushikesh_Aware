import Marquee from "../components/Marquee";
import { PROFILE } from "../data/profile";

export default function Hero() {
  return (
    <section className="hero">
      <h1 className="sr-only">{PROFILE.name}, {PROFILE.role} in {PROFILE.city}</h1>
      <Marquee speed={26} className="hero-name">
        <span aria-hidden className="pr-[.35em]">{PROFILE.name}</span>
        <span aria-hidden className="pr-[.35em]">{PROFILE.name}</span>
      </Marquee>
      <div className="hero-photo-box" data-parallax="8">
        <img src="/images/hero.png" alt={PROFILE.name} className="hero-photo" fetchPriority="high" />
      </div>
      <p className="hero-role">{PROFILE.role}<br />based in {PROFILE.city}</p>
    </section>
  );
}
