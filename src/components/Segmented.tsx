import { useLayoutEffect, useRef, useState } from "react";

/** Button group whose dark pill glides to the selected option. */
export default function Segmented<T extends string>({ label, options, value, onChange, className = "" }:
  { label: string; options: readonly T[]; value: T; onChange: (v: T) => void; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<React.CSSProperties>({ opacity: 0 });

  useLayoutEffect(() => {
    const measure = () => {
      const b = ref.current?.querySelector<HTMLElement>('[aria-pressed="true"]');
      if (b) setBox({ width: b.offsetWidth, height: b.offsetHeight, transform: `translate(${b.offsetLeft}px, ${b.offsetTop}px)` });
    };
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(ref.current!);
    return () => watch.disconnect();
  }, [value]);

  return (
    <div ref={ref} role="group" aria-label={label} className={`relative flex flex-wrap gap-2 ${className}`}>
      <span aria-hidden className="glide" style={box} />
      {options.map((o) => <button key={o} type="button" onClick={() => onChange(o)} aria-pressed={o === value} className="chip">{o}</button>)}
    </div>
  );
}
