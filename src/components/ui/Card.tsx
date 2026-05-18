import type { ReactNode } from "react";
import "./ui.css";

type CardProps = {
  children: ReactNode;
  featured?: boolean;
  className?: string;
};

export function Card({ children, featured = false, className = "" }: CardProps) {
  return (
    <article className={`card ${featured ? "card--featured" : ""} ${className}`.trim()}>
      {children}
    </article>
  );
}
