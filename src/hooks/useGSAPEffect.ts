import { useLayoutEffect } from "react";
import { gsap } from "../lib";

/** useLayoutEffect wrapped in a gsap.context so animations are cleaned up. */
export function useGSAPEffect(
  fn: () => void | (() => void),
  scope: React.RefObject<Element | null>,
  deps: unknown[],
) {
  useLayoutEffect(() => {
    const ctx = gsap.context(() => fn(), scope.current ?? undefined);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
