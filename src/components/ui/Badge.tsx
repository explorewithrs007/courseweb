import type { ReactNode } from "react";
import "./ui.css";

type BadgeProps = {
  children: ReactNode;
  tone?: "accent" | "warm" | "cool" | "neutral";
};

export function Badge({ children, tone = "accent" }: BadgeProps) {
  return <span className={`badge badge--${tone}`}>{children}</span>;
}
