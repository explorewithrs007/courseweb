import type { ReactNode } from "react";
import "./ui.css";

type IconBlockProps = {
  icon: ReactNode;
  title: string;
  text: string;
};

export function IconBlock({ icon, title, text }: IconBlockProps) {
  return (
    <CardlessIcon>
      <span className="icon-block__mark" aria-hidden="true">
        {icon}
      </span>
      <span className="icon-block__body">
        <strong>{title}</strong>
        <span>{text}</span>
      </span>
    </CardlessIcon>
  );
}

function CardlessIcon({ children }: { children: ReactNode }) {
  return <div className="icon-block">{children}</div>;
}
