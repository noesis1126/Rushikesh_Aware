import { useState } from "react";
import type { Project } from "../data/projects";

/** Screenshot, or a plain title card when there is no image or it fails to load. */
export default function ProjectImage({ project, className = "", eager = false }: { project: Project; className?: string; eager?: boolean }) {
  const [bad, setBad] = useState(false);
  const [ready, setReady] = useState(false);
  if (!project.image || bad) {
    return <div className={`title-card ${className}`} role="img" aria-label={project.title}><span>{project.title}</span></div>;
  }
  return <img ref={(el) => { if (el?.complete && el.naturalWidth) setReady(true); }} onLoad={() => setReady(true)} src={project.image} alt={`${project.title} screenshot`} loading={eager ? "eager" : "lazy"}
    onError={() => setBad(true)} className={`${ready ? "img-in" : "img-wait"} ${project.wide ? "bg-[#e9eaec] object-contain" : "object-cover object-top"} ${className}`} />;
}
