import { useRef } from "react";
import { useMagnetic } from "../hooks/motion";
import TLink from "./TLink";

type Props = { to?: string; href?: string; children: React.ReactNode; className?: string; download?: boolean };

/** Pill button that leans toward the mouse. */
export default function Magnetic({ to, href, children, className = "", download }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  useMagnetic(ref);
  const cls = `pill ${className}`;
  return (
    <span ref={ref} className="inline-block">
      {to ? <TLink to={to} className={cls}>{children}</TLink> : (
        <a className={cls} href={href} download={download}
          {...(href?.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>{children}</a>
      )}
    </span>
  );
}
