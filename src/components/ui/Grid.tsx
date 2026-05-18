import type { ReactNode } from "react";
import { theme } from "../../design-system/theme";

type GridProps = {
  children: ReactNode;
  columns?: keyof typeof theme.grid;
  className?: string;
};

export function Grid({ children, columns = "auto", className = "" }: GridProps) {
  return <div className={`${theme.grid[columns]} ${className}`.trim()}>{children}</div>;
}
