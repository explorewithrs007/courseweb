import type { ReactNode } from "react";
import "./ui.css";

type HeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "left" | "center";
  level?: 1 | 2 | 3;
};

export function Heading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  level = 2,
}: HeadingProps) {
  const Tag = `h${level}` as const;

  return (
    <div className={`heading heading--${align}`}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <Tag className="heading__title">{title}</Tag>
      {subtitle ? <p className="heading__subtitle">{subtitle}</p> : null}
    </div>
  );
}
