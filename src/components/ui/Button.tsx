import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import "./ui.css";

type ButtonProps = {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  href?: string;
  icon?: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement> &
  AnchorHTMLAttributes<HTMLAnchorElement>;

export function Button({
  children,
  variant = "primary",
  href,
  icon,
  className = "",
  ...props
}: ButtonProps) {
  const classes = `button button--${variant} ${className}`.trim();
  const content = (
    <>
      {icon ? <span className="button__icon">{icon}</span> : null}
      <span>{children}</span>
    </>
  );

  if (href) {
    return (
      <a className={classes} href={href} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {content}
    </button>
  );
}
