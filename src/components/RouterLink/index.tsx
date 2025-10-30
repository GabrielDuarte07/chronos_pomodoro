import type { ComponentProps, ReactNode } from "react";
import { Link } from "react-router";

type RouterLinkProps = {
  children: ReactNode;
  href: string;
} & ComponentProps<"a">;

export function RouterLink({ children, href, ...rest }: RouterLinkProps) {
  return (
    <Link to={href} {...rest}>
      {children}
    </Link>
  );
}
