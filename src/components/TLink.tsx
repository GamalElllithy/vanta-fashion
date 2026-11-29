import { Link } from "react-router-dom";
import { useGo } from "./Providers";

type P = Omit<React.ComponentProps<typeof Link>, "to"> & { href: string };
export default function TLink({ href, children, className, onClick, ...rest }: P) {
  const go = useGo();
  return (
    <Link to={href} className={className} {...rest}
      onClick={(e) => {
        onClick?.(e);
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        if (!href || href.startsWith("http")) return;
        e.preventDefault();
        go(href);
      }}>{children}</Link>
  );
}
