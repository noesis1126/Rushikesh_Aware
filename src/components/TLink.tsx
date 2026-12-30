import { Link, type LinkProps } from "react-router-dom";
import { useGo } from "./Transition";

export default function TLink({ to, onClick, ...rest }: LinkProps & { to: string }) {
  const go = useGo();
  return (
    <Link {...rest} to={to} onClick={(e) => {
      onClick?.(e);
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      go(to);
    }} />
  );
}
