import { tokens } from "./tokens";

const flatten = (source: Record<string, unknown>, prefix = ""): string[] =>
  Object.entries(source).flatMap(([key, value]) => {
    const name = prefix ? `${prefix}-${key}` : key;
    if (typeof value === "object" && value !== null) {
      return flatten(value as Record<string, unknown>, name);
    }

    return [`--${name}: ${String(value)};`];
  });

export const themeCss = `:root { ${flatten(tokens).join(" ")} }`;

export const theme = {
  section: {
    default: "section",
    muted: "section section--muted",
    hero: "section section--hero",
    compact: "section section--compact",
  },
  grid: {
    two: "grid grid--two",
    three: "grid grid--three",
    four: "grid grid--four",
    auto: "grid grid--auto",
  },
} as const;
